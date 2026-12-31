import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  cache = new Cache(300_000);

  closeCache() {
    this.cache.stopReapLoop();
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area/`;
    const options = { method: "GET" };
    const cacheEntry = this.cache.get<ShallowLocations>(url);
    if (cacheEntry === undefined) {
      const response = await fetch(url, options);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      } else {
        const data: ShallowLocations = await response.json();
        this.cache.add(url, data);
        return data;
      }
    } else {
      return cacheEntry;
    }
  }

  async fetchLocation(name: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${name}`;
    const options = { method: "GET" };
    const cacheEntry = this.cache.get<Location>(url);
    if (cacheEntry !== undefined) {
      return cacheEntry;
    }
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new HttpError(
        response.status,
        `Response status: ${response.status}`,
      );
    }
    const data: Location = await response.json();
    this.cache.add(url, data);
    return data;
  }

  async fetchPokemon(name: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${name}/`;
    const options = { method: "GET" };
    const cacheEntry = this.cache.get<Pokemon>(url);
    if (cacheEntry !== undefined) {
      return cacheEntry;
    }
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new HttpError(
        response.status,
        `Response status: ${response.status}`,
      );
    }
    const data: Pokemon = await response.json();
    this.cache.add(url, data);
    return data;
  }
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
};

export type Location = {
  pokemon_encounters: {
    pokemon: {
      name: string;
    };
  }[];
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
  types: {
    type: {
      name: string;
    };
  }[];
};

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "HttpError";
  }
}
