import * as vscode from "vscode";
import * as path from "path";
import * as fs from "fs";

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand(
    "helloReactWebview.openScreen",
    () => {
      const panel = vscode.window.createWebviewPanel(
        "helloReactWebview.screen",
        "Hello React Screen",
        vscode.ViewColumn.One,
        {
          enableScripts: true,
          localResourceRoots: [
            vscode.Uri.joinPath(context.extensionUri, "dist", "webview-ui")
          ]
        }
      );

      panel.webview.html = getWebviewHtml(panel.webview, context.extensionUri);
    }
  );

  context.subscriptions.push(disposable);
}

export function deactivate() {}

function getWebviewHtml(webview: vscode.Webview, extensionUri: vscode.Uri) {
  // dist/webview-ui/index.html is produced by the React build.
  const indexPath = vscode.Uri.joinPath(extensionUri, "dist", "webview-ui", "index.html");
  let html = fs.readFileSync(indexPath.fsPath, "utf8");

  // Convert relative asset paths (e.g. /assets/index.js) into webview URIs.
  // We handle:
  //   src="/assets/..."  href="/assets/..."
  // and also src="assets/..." href="assets/..."
  const baseUri = vscode.Uri.joinPath(extensionUri, "dist", "webview-ui");
  const toWebviewUri = (assetPath: string) => {
    const clean = assetPath.replace(/^\/+/, ""); // remove leading /
    return webview.asWebviewUri(vscode.Uri.joinPath(baseUri, clean)).toString();
  };

  html = html.replace(
    /(src|href)=["'](\/?assets\/[^"']+)["']/g,
    (_m, attr, assetPath) => `${attr}="${toWebviewUri(assetPath)}"`
  );

  // Optional but recommended: add a CSP to reduce risk.
  const csp = [
    `default-src 'none';`,
    `img-src ${webview.cspSource} https: data:;`,
    `style-src ${webview.cspSource} 'unsafe-inline';`,
    `script-src ${webview.cspSource};`
  ].join(" ");

  html = html.replace(
    "</head>",
    `<meta http-equiv="Content-Security-Policy" content="${csp}"></head>`
  );

  return html;
}