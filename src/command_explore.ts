import type { State } from "./state.js";
import { HttpError } from "./pokeapi.js";

export async function commandExplore(state: State, ...args: string[]) {
  const name = args[0];
  if (args.length !== 1 || name === undefined) {
    console.log("Please enter exactly one location name");
    return;
  }
  try {
    const location = await state.pokeAPI.fetchLocation(name);
    console.log(`Exploring ${name}...`);
    if (!location.pokemon_encounters) {
      console.log("No Pokemon found!");
    } else {
      console.log("Found Pokemon:");
      for (const pokemon of location.pokemon_encounters) {
        console.log(`- ${pokemon.pokemon.name}`);
      }
    }
  } catch (err) {
    if (err instanceof HttpError && err.status === 404) {
      console.log("Unable to find entered location");
      return;
    }
    throw err;
  }
}
