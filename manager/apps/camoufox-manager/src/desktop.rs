//! App window: the server runs in-process on 127.0.0.1 (`CM_PORT`, else the default port, else a random one),
//! the system webview (WKWebView) opens it. Closing the window stops profiles, then exits.

use crate::{build_manager, env_port};
use anyhow::Result;
use cm_service::Manager;
use std::{sync::Arc, time::Duration};
use tao::{
    dpi::LogicalSize,
    event::{Event, WindowEvent},
    event_loop::{ControlFlow, EventLoopBuilder},
    window::WindowBuilder,
};
use wry::WebViewBuilder;

pub fn run() -> Result<()> {
    let rt = tokio::runtime::Runtime::new()?;

    // Start the server first; on a config error show an error page instead of quitting silently.
    let started: Result<(Arc<Manager>, u16)> = rt.block_on(async {
        let app = build_manager()?;
        // A stable origin keeps the webview's localStorage (pins, column layout, guard choices) across launches:
        // CM_PORT, else the default port, else (busy) any free port.
        let listener = match env_port("CM_PORT")? {
            Some(p) => tokio::net::TcpListener::bind(("127.0.0.1", p)).await?,
            None => match tokio::net::TcpListener::bind(("127.0.0.1", crate::DEFAULT_PORT)).await {
                Ok(l) => l,
                Err(_) => tokio::net::TcpListener::bind(("127.0.0.1", 0)).await?,
            },
        };
        let port = listener.local_addr()?.port();
        app.clone().spawn_scheduler(); // phase 10: scheduled runs
        cm_api::sync::start(app.clone()).await; // phase 16: device sync listener
        let r = cm_api::router(app.clone());
        tokio::spawn(async move {
            let _ = axum::serve(listener, r).await;
        });
        Ok((app, port))
    });

    let event_loop = EventLoopBuilder::new().build();
    #[cfg(target_os = "macos")]
    let _menu = install_menu();
    let window = WindowBuilder::new()
        .with_title("Camoufox Manager")
        .with_inner_size(LogicalSize::new(1440.0, 860.0))
        .with_min_inner_size(LogicalSize::new(720.0, 480.0))
        .build(&event_loop)?;

    let builder = WebViewBuilder::new().with_devtools(cfg!(debug_assertions));
    let (app, builder) = match started {
        Ok((app, port)) => (Some(app), builder.with_url(format!("http://127.0.0.1:{port}/"))),
        Err(e) => (None, builder.with_html(error_page(&format!("{e:#}")))),
    };
    let _webview = builder.build(&window)?;

    let mut app = app;
    event_loop.run(move |event, _, flow| {
        *flow = ControlFlow::Wait;
        // Closing the window and Cmd+Q / app Quit (LoopDestroyed) both stop the browsers first, so a
        // normal quit is not reported as a crash on the next start. `take` runs it once.
        let quit = matches!(event, Event::WindowEvent { event: WindowEvent::CloseRequested, .. } | Event::LoopDestroyed);
        if quit {
            if let Some(app) = app.take() {
                rt.block_on(async {
                    let _ = tokio::time::timeout(Duration::from_secs(15), app.stop_all()).await;
                });
            }
            *flow = ControlFlow::Exit;
        }
    });
}

/// Standard macOS menu: without an Edit menu Cmd+C/V/A do nothing in the webview.
#[cfg(target_os = "macos")]
fn install_menu() -> muda::Menu {
    use muda::{Menu, PredefinedMenuItem as P, Submenu};
    let menu = Menu::new();
    let app_menu = Submenu::with_items(
        "Camoufox Manager",
        true,
        &[&P::about(None, None), &P::separator(), &P::hide(None), &P::hide_others(None), &P::separator(), &P::quit(None)],
    )
    .expect("menu");
    let edit = Submenu::with_items(
        "Edit",
        true,
        &[&P::undo(None), &P::redo(None), &P::separator(), &P::cut(None), &P::copy(None), &P::paste(None), &P::select_all(None)],
    )
    .expect("menu");
    let window = Submenu::with_items("Window", true, &[&P::minimize(None), &P::fullscreen(None), &P::close_window(None)]).expect("menu");
    menu.append_items(&[&app_menu, &edit, &window]).expect("menu");
    #[cfg(target_os = "macos")]
    menu.init_for_nsapp();
    menu
}

fn error_page(msg: &str) -> String {
    let esc = msg.replace('&', "&amp;").replace('<', "&lt;").replace('>', "&gt;");
    format!(
        r#"<!doctype html><meta charset="utf-8"><body style="font:15px -apple-system,sans-serif;padding:48px;color:#222;background:#fafafa">
<h2 style="margin:0 0 12px">Camoufox Manager could not start</h2>
<pre style="white-space:pre-wrap;background:#fff;border:1px solid #ddd;border-radius:8px;padding:16px">{esc}</pre>
<p>Fix it, then reopen the app.</p></body>"#
    )
}
