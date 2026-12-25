import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  const trimmed = input.trim();
  const split = trimmed.split(" ");
  const words = split.filter(Boolean);
  return words;
}

export function startREPL(state: State) {
  const rl = state.readline;
  rl.prompt();
  rl.on("line", (line) => {
    const input = cleanInput(line)[0];
    const cmd = state.registry[input];
    if (!input) {
    } else if (cmd) {
      cmd.callback(state);
    } else {
      console.log("Unknown command");
    }
    rl.prompt();
  });
}
