import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  const trimmed = input.trim();
  const split = trimmed.split(" ");
  const words = split.filter(Boolean);
  return words;
}

export async function startREPL(state: State) {
  const rl = state.readline;
  rl.prompt();
  rl.on("line", async (line) => {
    const words = cleanInput(line);
    const [first, ...rest] = words;
    if (!first) {
      rl.prompt();
      return;
    }
    const cmd = state.registry[first];
    if (cmd) {
      try {
        await cmd.callback(state, ...rest);
      } catch (error) {
        console.error(error instanceof Error ? error.message : error);
      }
    } else {
      console.log("Unknown command");
    }
    rl.prompt();
  });
}
