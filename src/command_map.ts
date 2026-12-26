import type { State } from "./state.js";

export async function commandMapb(state: State) {
  if (!state.prevLocationsURL) {
    console.log("You are at the start of the map");
    return;
  }
  await showLocations(state, state.prevLocationsURL);
}

export async function commandMap(state: State) {
  if (state.nextLocationsURL === null) {
    console.log("You have reached the end of the map");
    return;
  }
  await showLocations(state, state.nextLocationsURL);
}

async function showLocations(state: State, url?: string) {
  const locations = await state.pokeAPI.fetchLocations(url);
  for (const location of locations.results) {
    console.log(location.name);
  }
  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;
}
