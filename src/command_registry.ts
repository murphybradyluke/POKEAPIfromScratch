import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap, commandMapb } from "./command_map.js";
import { commandPokedex } from "./command_pokedex.js";
import type { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    map: {
      name: "map",
      description: "List the next 20 locations",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "List the previous 20 locations",
      callback: commandMapb,
    },
    explore: {
      name: "explore",
      description:
        "Explore a given location. Usage = explore <location-area name>",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Try to catch a Pokemon! Usage = catch <Pokemon name>",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Gather information about your caught Pokemon",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "List all the Pokemon you have caught",
      callback: commandPokedex,
    },
  };
}
