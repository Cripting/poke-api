import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PokeApiPokemon } from '../interfaces/pokemon.interface';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PokeApiService {
  private base = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) {}

  getPokemon(idOrName: number | string): Promise<PokeApiPokemon> {
    return firstValueFrom(
      this.http.get<PokeApiPokemon>(`${this.base}/pokemon/${idOrName}`)
    );
  }

  async getRandomPokemons(n = 3): Promise<PokeApiPokemon[]> {
    const ids = new Set<number>();
    while (ids.size < n) {
      const id = Math.floor(Math.random() * 898) + 1;
      ids.add(id);
    }
    const promises = Array.from(ids).map((id) => this.getPokemon(id));
    return Promise.all(promises);
  }
}