import { createInterface, type Interface } from "readline";
import { stdin, stdout } from "node:process";
import { getCommands } from "./command_registry.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  readline: Interface;
  registry: Record<string, CLICommand>;
  pokeAPI: PokeAPI;
  caughtPokemon: Record<string, Pokemon>;
  nextLocationsURL?: string | null;
  prevLocationsURL?: string | null;
};

export function initState() {
  const rl = createInterface({
    input: stdin,
    output: stdout,
    prompt: "Pokedex > ",
  });
  const commands = getCommands();
  const state: State = {
    readline: rl,
    registry: commands,
    pokeAPI: new PokeAPI(),
    caughtPokemon: {},
  };
  return state;
}
