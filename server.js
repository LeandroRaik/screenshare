"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

function loadPage() {
  try {
    const sea = require("node:sea");
    if (sea.isSea()) return sea.getAsset("index.html", "utf8");
  } catch (err) {
    // Running from source, before the page is packed into an executable.
  }
  return fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
}

const page = loadPage();

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(page);
});

server.listen(0, "127.0.0.1", () => {
  const { port } = server.address();
  const url = "http://127.0.0.1:" + port;
  console.log("");
  console.log("  Compartilhamento de tela em execução");
  console.log("  " + url);
  console.log("");
  console.log("  Deixe esta janela aberta. Feche quando terminar.");
  console.log("  A outra pessoa abre o mesmo programa e vocês trocam um código.");
  console.log("");
  if (process.env.NO_BROWSER === "1") return;
  openBrowser(url);
});

function openBrowser(url) {
  if (process.platform === "win32") {
    spawn("cmd", ["/c", "start", "", url], {
      detached: true,
      stdio: "ignore",
      windowsHide: true,
    }).unref();
    return;
  }
  const command = process.platform === "darwin" ? "open" : "xdg-open";
  spawn(command, [url], { detached: true, stdio: "ignore" }).unref();
}
