import { State } from "./state.js";

export async function commandInspect(state: State, pokemonName: string) {
  const pokemon = state.caughtPokemon[pokemonName];
  if (!pokemon) {
    console.log(`You haven't caught ${pokemonName}!`);
    return;
  }
  const { name, height, weight, stats, types } = pokemon;

  console.log(`Name: ${name}`);
  console.log(`Height: ${height}`);
  console.log(`Weight: ${weight}`);

  console.log("Stats:");
  for (const stat of stats) {
    console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
  }

  console.log("Types:");
  for (const typeInfo of types) {
    console.log(`  - ${typeInfo.type.name}`);
  }
}
