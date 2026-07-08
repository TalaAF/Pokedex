import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private readonly cache: Cache;
  constructor() {
    this.cache = new Cache(5 * 60 * 1000);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;
    const cachedLocations = this.cache.get<ShallowLocations>(url);
    if (cachedLocations !== undefined) {
      return cachedLocations;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch locations: ${response.status}`);
    }

    const locations = (await response.json()) as ShallowLocations;
    this.cache.add(url, locations);
    return locations;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cachedLocation = this.cache.get<Location>(url);
    if (cachedLocation !== undefined) {
      return cachedLocation;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch location: ${response.status}`);
    }

    const location = (await response.json()) as Location;
    this.cache.add(url, location);
    return location;
  }
  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    const cachedPokemon = this.cache.get<Pokemon>(url);
    if (cachedPokemon !== undefined) {
      return cachedPokemon;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon: ${response.status}`);
    }

    const pokemon = (await response.json()) as Pokemon;
    this.cache.add(url, pokemon);
    return pokemon;
  }
}

export type Pokemon={
    id: number;
    name: string;
    "base_experience": number;
    height: number;
    weight: number;
    stats:  Array<{
        base_stat: number;
        effort: number;
        stat: {
            name: string;
            url: string;
        };
    }>;
    types: Array<{
        slot: number;
        type: {     
         name: string;
         url: string;
        };
    }>;
}
export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{
    name: string;
    url: string;
  }>;
};

export type Location = {
  id: number;
  name: string;
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
  }[];
};
