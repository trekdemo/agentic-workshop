/**
 * rex-reader for pi: `/read` opens the agent's last reply in a floating Rex
 * window rendered with mdd. After a long reply, a widget above the editor
 * points at `/read`.
 *
 * Rendering is shared with the Claude mod through scripts/open-reader.sh.
 */

import { execFile } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";

const pluginRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const openReaderScript = join(pluginRoot, "scripts", "open-reader.sh");
const replyDir = join(tmpdir(), "pi-rex-reader");

/** Replies shorter than this many lines don't get the widget. */
const MIN_LINES = 15;

const WIDGET = "rex-reader";

type TextPart = { type: string; text?: string };

function textOf(content: string | TextPart[]): string {
	if (typeof content === "string") return content;
	return content
		.filter((part) => part.type === "text" && part.text)
		.map((part) => part.text)
		.join("\n\n");
}

/** The text of the newest assistant message on the current branch. */
function lastReply(ctx: ExtensionContext): string {
	const branch = ctx.sessionManager.getBranch();
	for (let i = branch.length - 1; i >= 0; i--) {
		const entry = branch[i];
		if (entry.type !== "message" || entry.message.role !== "assistant") continue;
		const text = textOf(entry.message.content as string | TextPart[]).trim();
		if (text) return text;
	}
	return "";
}

function openReader(text: string): Promise<void> {
	return new Promise((resolve, reject) => {
		const child = execFile(openReaderScript, [replyDir], (error, _stdout, stderr) => {
			if (error) reject(new Error(stderr.trim() || error.message));
			else resolve();
		});
		child.stdin?.end(text);
	});
}

export default function (pi: ExtensionAPI) {
	pi.registerCommand("read", {
		description: "Open the last reply in a floating Rex window (mdd)",
		handler: async (_args, ctx) => {
			const text = lastReply(ctx);
			if (!text) {
				ctx.ui.notify("No reply to open yet", "warning");
				return;
			}
			try {
				await openReader(text);
				ctx.ui.setWidget(WIDGET, undefined);
			} catch (error) {
				ctx.ui.notify(`Reader failed: ${(error as Error).message}`, "error");
			}
		},
	});

	pi.on("agent_start", async (_event, ctx) => {
		ctx.ui.setWidget(WIDGET, undefined);
	});

	pi.on("agent_settled", async (_event, ctx) => {
		if (!ctx.hasUI) return;
		const lines = lastReply(ctx).split("\n").length;
		if (lines >= MIN_LINES) {
			ctx.ui.setWidget(WIDGET, [`Long reply (${lines} lines): /read opens it in Rex`]);
		}
	});
}
