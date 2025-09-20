
export interface PokeApiPokemon {
  id: number;
  name: string;
  types: { slot: number; type: { name: string; url: string } }[];
  stats: { base_stat: number; stat: { name: string } }[];
  moves: { move: { name: string; url: string } }[];
  sprites: {
    front_default: string | null;
    other?: { 'official-artwork'?: { front_default: string | null } };
  };
}

export interface FusionPokemon {
  name: string;
  types: string[];
  stats: Record<string, number>;
  moves: string[];
  parents: { id: number; name: string; sprite: string | null }[];
  spriteHint?: string | null;
}
