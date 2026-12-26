import { startREPL } from "./repl.js";
import { initState } from "./state.js";

const state = initState();

async function main() {
  try {
    await startREPL(state);
  } catch {
    throw new Error("Something failed!");
  }
}

main();
