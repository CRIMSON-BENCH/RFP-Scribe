// RFPScribe desktop (Tauri v2). Thin shell that loads the production web app
// (frontendDist in tauri.conf.json). Copy of the 3DBuildBot desktop pattern.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("error while running RFPScribe desktop");
}
