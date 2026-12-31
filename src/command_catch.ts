import { HttpError } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandCatch(state: State, name: string) {
  console.log(`Throwing a Pokeball at ${name}...`);
  try {
    const pokemon = await state.pokeAPI.fetchPokemon(name);
    const chance = Math.random() * pokemon.base_experience;
    const threshold = 50;
    if (chance < threshold) {
      state.caughtPokemon[pokemon.name] = pokemon;
      console.log(`${pokemon.name} was caught!`);
    }
    if (chance > threshold) {
      console.log(`${pokemon.name} escaped!`);
    }
  } catch (err) {
    if (err instanceof HttpError && err.status === 404) {
      console.log("That Pokemon doesn't exist!");
      return;
    }
  }
}
