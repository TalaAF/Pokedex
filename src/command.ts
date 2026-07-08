import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapBack } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

import { State, CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Displays a list of locations",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Displays the previous list of locations",
      callback: commandMapBack,
    },
    explore: {
      name: "explore",
      description: "Displays a list of pokemon in a location",
      callback: commandExplore,
      // can add more commands here
    },
    catch: {
      name: "catch",
      description: "Catch a pokemon by name",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Inspect a caught pokemon",
      callback: commandInspect,
    },
    pokedex : {
      name: "pokedex",
      description: "Displays a list of caught pokemon",
        callback: commandPokedex,
    },
  };
}
