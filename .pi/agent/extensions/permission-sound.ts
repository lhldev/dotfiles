import { spawn } from "node:child_process";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

function playPermissionChime(): void {
  try {
    const child = spawn(
      "play",
      [
        "-q",
        "-n",
        "synth",
        "0.07",
        "sine",
        "880",
        "fade",
        "q",
        "0.005",
        "0.07",
        "0.02",
        ":",
        "synth",
        "0.11",
        "sine",
        "1174.66",
        "fade",
        "q",
        "0.005",
        "0.11",
        "0.04",
        "vol",
        "0.25",
      ],
      {
        detached: true,
        stdio: "ignore",
      },
    );
    child.on("error", () => { });
    child.unref();
  } catch {
    // Ignore audio errors so permission prompts are never disrupted
  }
}

export default function(pi: ExtensionAPI) {
  // Any blocking UI prompt (question tool, permission prompt, plan_exit, etc.)
  pi.on("ui_prompt_start", (_event, ctx) => {
    if (ctx.hasUI) {
      playPermissionChime();
    }
  });

  // Agent finished all work and yielded back to the user
  pi.on("agent_settled", (event, ctx) => {
    if (ctx.hasUI && !event.aborted) {
      playPermissionChime();
    }
  });
}
