import { State } from "./state.js";

export async function commandExit(state: State) {
  state.pokeAPI.closeCache();
  console.log("Closing the Pokedex... Goodbye!");
  process.exit(0);
}
