import * as vscode from "vscode";
import { NebiusChatModelProvider } from "./provider";

export function activate(context: vscode.ExtensionContext) {
	// Build a descriptive User-Agent to help quantify API usage
	const ext = vscode.extensions.getExtension("Nebius.nebius-vscode-chat");
	const extVersion = ext?.packageJSON?.version ?? "unknown";
	const vscodeVersion = vscode.version;
	// Keep UA minimal: only extension version and VS Code version
	const ua = `nebius-vscode-chat/${extVersion} VSCode/${vscodeVersion}`;

	const provider = new NebiusChatModelProvider(context.secrets, ua);
	// Register the Nebius provider under the vendor id used in package.json
	vscode.lm.registerLanguageModelChatProvider("nebius", provider);

	// Management command to configure API key
	context.subscriptions.push(
		vscode.commands.registerCommand("nebius.manage", async () => {
			const existing = await context.secrets.get("nebius.apiKey");
			const apiKey = await vscode.window.showInputBox({
				title: "Nebius Token Factory API Key",
				prompt: existing ? "Update your Nebius Token Factory API key" : "Enter your Nebius Token Factory API key",
				ignoreFocusOut: true,
				password: true,
				value: existing ?? "",
			});
			if (apiKey === undefined) {
				return; // user canceled
			}
			if (!apiKey.trim()) {
				await context.secrets.delete("nebius.apiKey");
				vscode.window.showInformationMessage("Nebius Token Factory API key cleared.");
				return;
			}
			await context.secrets.store("nebius.apiKey", apiKey.trim());
			vscode.window.showInformationMessage("Nebius Token Factory API key saved.");
		})
	);
}

export function deactivate() {}
