import { State } from "./state.js";

export async function commandCatch(
  state: State,
  ..._args: string[]
): Promise<void> {
    const name = _args[0];

    if(name === undefined) {
        console.log("Please provide a Pokemon name to catch.");
        return;
    }
    console.log(`Throwing a Pokeball at ${name}...`);
    const pokemon = await state.pokeAPI.fetchPokemon(name);
    const chance=pokemon.base_experience/100;
    if(Math.random() < chance){
        console.log(`${pokemon.name} was caught!`);
        state.pokemonRecords[pokemon.name] = pokemon;
    }
    else{
        console.log(`${pokemon.name} escaped!`);
    }
}