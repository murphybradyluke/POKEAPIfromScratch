import { State } from "./state.js";

export async function commandPokedex(state: State) {
  const pokemonNames = state.caughtPokemon;
  if (Object.keys(pokemonNames).length === 0) {
    console.log("You haven't caught any Pokemon!");
    return;
  }
  for (const name in pokemonNames) {
    console.log(`- ${name}`);
  }
}
