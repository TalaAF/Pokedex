import { getCommands } from "./command.js";
import { startREPL } from "./repl.js";
import { createInterface, type Interface } from "readline";
import { PokeAPI, Pokemon } from "./pokeapi.js";

export type State = {
  r1: Interface;
  commands: Record<string, CLICommand>;
  pokeAPI: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
  pokemonRecords: PokemonRecord;
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type  PokemonRecord = Record<string, Pokemon>;

export function initState(): State {
  const commands = getCommands();
  const pokeAPI = new PokeAPI();
  const r1 = startREPL();
  return {
    r1,
    commands,
    pokeAPI,
    nextLocationsURL: null,
    prevLocationsURL: null,
    pokemonRecords: {},
  };
}
