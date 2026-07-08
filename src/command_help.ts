import { State } from "./state.js";

export async function commandHelp(
  state: State,
  ..._args: string[]
): Promise<void> {
  console.log("Welcome to the Pokedex!\nUsage:\n");
  for (const key of Object.keys(state.commands)) {
    console.log(`${key}: ${state.commands[key].description}`);
  }
}
