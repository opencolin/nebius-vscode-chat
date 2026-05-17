# Nebius Token Factory Provider for GitHub Copilot Chat

Use frontier open LLMs hosted on [Nebius Token Factory](https://studio.nebius.com/) — including Llama, DeepSeek, Qwen, Mistral, and more — directly inside VS Code's GitHub Copilot Chat.

---

## Quick Start
1. Install the extension from the VS Code Marketplace (search for "Nebius Token Factory Provider for GitHub Copilot Chat").
2. Open VS Code's chat interface.
3. Click the model picker and choose **Manage Models…**.
4. Select the **Nebius Token Factory** provider.
5. Paste your Nebius API key. Create one in the [Nebius Studio dashboard](https://studio.nebius.com/) under API keys.
6. Pick the models you want to surface in the model picker.

That's it — the selected models now appear alongside your existing Copilot models.

## Why use Nebius Token Factory in Copilot
* Serverless inference for a curated catalog of open-weight LLMs, including reasoning-tuned and tool-calling models.
* OpenAI-compatible API — pay only for tokens you use, with transparent per-model pricing.
* Low-latency endpoints backed by Nebius infrastructure.
* No vendor lock-in: your code, your prompts, your choice of open model.

---

## Requirements
* VS Code 1.104.0 or higher.
* A Nebius account and an API key from [studio.nebius.com](https://studio.nebius.com/).

## Development
```bash
git clone https://github.com/opencolin/nebius-vscode-chat
cd nebius-vscode-chat
npm install
npm run compile
```
Press **F5** to launch an Extension Development Host.

Common scripts:
* Build: `npm run compile`
* Watch: `npm run watch`
* Lint: `npm run lint`
* Format: `npm run format`
* Test: `npm test`

---

## Learn more
* Nebius Token Factory (AI Studio): https://studio.nebius.com/
* Nebius API reference: https://docs.nebius.com/studio/inference/api
* VS Code Chat Provider API: https://code.visualstudio.com/api/extension-guides/ai/language-model-chat-provider

---

## Credits

This extension is a fork of the excellent [`huggingface/huggingface-vscode-chat`](https://github.com/huggingface/huggingface-vscode-chat) project by **Hugging Face**, adapted to talk to the Nebius Token Factory API. Huge thanks to the Hugging Face team for open-sourcing the original implementation under the MIT License — most of the streaming, tool-calling, and VS Code provider plumbing comes from their work. Please ⭐ [their repo](https://github.com/huggingface/huggingface-vscode-chat) if you find this useful.

## Support & License
* Open issues: https://github.com/opencolin/nebius-vscode-chat/issues
* License: MIT — see [LICENSE](LICENSE). Original copyright Hugging Face (2025); Nebius modifications (2026).
