import { Injectable } from '@angular/core';
import { FusionPokemon, PokeApiPokemon } from '../interfaces/pokemon.interface';

@Injectable({ providedIn: 'root' })
export class FusionService {
  fuse(p1: PokeApiPokemon, p2: PokeApiPokemon, p3: PokeApiPokemon): FusionPokemon {
    const parents = [p1, p2, p3];
    const name = this.buildName(p1.name, p2.name, p3.name);
    const types = this.pickTopTypes(parents);
    const weights = this.randomWeights();
    const stats = this.weightedStats(parents, weights);
    const moves = this.pickMoves(parents);
    const parentWithMaxBST = parents
      .map(p => ({ p, bst: this.totalStats(p) }))
      .sort((a,b) => b.bst - a.bst)[0].p;
    const sprite = parentWithMaxBST.sprites.other?.['official-artwork']?.front_default 
                ?? parentWithMaxBST.sprites.front_default 
                ?? null;
    return {
      name,
      types,
      stats,
      moves,
      parents: parents.map(x => ({
        id: x.id,
        name: x.name,
        sprite: x.sprites.other?.['official-artwork']?.front_default ?? x.sprites.front_default ?? null
      })),
      spriteHint: sprite
    };
  }

  private totalStats(p: PokeApiPokemon): number {
    return p.stats.reduce((acc, s) => acc + s.base_stat, 0);
  }

  private syllables(s: string): string[] {
    const parts = s.toLowerCase().match(/[bcdfghjklmnpqrstvwxyz]*[aeiou]+/g);
    return parts ?? [s.toLowerCase()];
  }

  private buildName(n1: string, n2: string, n3: string): string {
    const s1 = this.syllables(n1);
    const s2 = this.syllables(n2);
    const s3 = this.syllables(n3);
    const a = s1[0] ?? n1.slice(0, Math.max(2, Math.floor(n1.length/3)));
    const b = s2[Math.floor(s2.length/2)] ?? n2.slice(1, Math.max(2, Math.floor(n2.length/3)));
    const c = s3[s3.length - 1] ?? n3.slice(-2);
    const raw = (a + b + c).replace(/[^a-z]/g, '');
    return raw.charAt(0).toUpperCase() + raw.slice(1);
  }

  private pickTopTypes(parents: PokeApiPokemon[]): string[] {
    const counts = new Map<string, number>();
    for (const p of parents) {
      for (const t of p.types.map(tt => tt.type.name)) {
        counts.set(t, (counts.get(t) ?? 0) + 1);
      }
    }
    const ranked = Array.from(counts.entries()).sort((a,b) => b[1]-a[1]);
    return ranked.slice(0,2).map(x => x[0]);
  }

  private randomWeights(): number[] {
    const w = [0.40, 0.35, 0.25];
    for (let i = w.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [w[i], w[j]] = [w[j], w[i]];
    }
    return w;
  }

  private weightedStats(parents: PokeApiPokemon[], weights: number[]): Record<string, number> {
    const statNames = parents[0].stats.map(s => s.stat.name);
    const result: Record<string, number> = {};
    for (const name of statNames) {
      const values = parents.map(p => p.stats.find(s => s.stat.name === name)?.base_stat ?? 0);
      const v = Math.round(values[0]*weights[0] + values[1]*weights[1] + values[2]*weights[2]);
      result[name] = v;
    }
    return result;
  }

  private pickMoves(parents: PokeApiPokemon[]): string[] {
    const set = new Set<string>();
    parents.forEach(p => p.moves.forEach(m => set.add(m.move.name)));
    const all = Array.from(set);
    if (all.length === 0) return [];
    const first = all[Math.floor(Math.random()*all.length)];
    let second: string | undefined;
    if (all.length > 1 && Math.random() > 0.5) {
      do { second = all[Math.floor(Math.random()*all.length)]; }
      while (second === first);
    }
    return second ? [first, second] : [first];
  }
}
