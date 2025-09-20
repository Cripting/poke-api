import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FusionPokemon } from '../shared/interfaces/pokemon.interface';
import { PokeApiService } from '../shared/services/pokeapi.service';
import { FusionService } from '../shared/services/fusion.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pokemon',
  imports: [CommonModule],
  templateUrl: './pokemon.component.html',
  styleUrl: './pokemon.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PokemonComponent {
 fusion = signal<FusionPokemon | null>(null);
  loading = signal<boolean>(false);
  favorites = signal<FusionPokemon[]>(this.readFavorites());

  constructor(
    private poke: PokeApiService,
    private fusionSvc: FusionService
  ) {
    this.reroll();
  }

  async reroll(): Promise<void> {
    try {
      this.loading.set(true);
      const [a,b,c] = await this.poke.getRandomPokemons(3);
      const f = this.fusionSvc.fuse(a,b,c);
      this.fusion.set(f);
    } catch (e) {
      console.error(e);
      alert('Error al obtener datos de PokeAPI. Intenta de nuevo.');
    } finally {
      this.loading.set(false);
    }
  }

  statKeys(): string[] {
    const f = this.fusion();
    return f ? Object.keys(f.stats) : [];
  }

  percent(v: number): number {
    const capped = Math.min(255, Math.max(0, v));
    return Math.round((capped / 255) * 100);
  }

  saveFavorite(): void {
    const f = this.fusion();
    if (!f) return;
    const cur = this.readFavorites();
    cur.unshift(f);
    const trimmed = cur.slice(0, 20);
    localStorage.setItem('pfavorites', JSON.stringify(trimmed));
    this.favorites.set(trimmed);
  }

  loadFavorite(i: number): void {
    const list = this.readFavorites();
    const item = list[i];
    if (item) this.fusion.set(item);
  }

  clearFavorites(): void {
    localStorage.removeItem('pfavorites');
    this.favorites.set([]);
  }

  private readFavorites(): FusionPokemon[] {
    try {
      const raw = localStorage.getItem('pfavorites');
      return raw ? JSON.parse(raw) as FusionPokemon[] : [];
    } catch {
      return [];
    }
  }

 }
