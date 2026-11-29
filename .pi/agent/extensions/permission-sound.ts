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
  pi.events.on("permissions:ui_prompt", () => {
    playPermissionChime();
  });
}
