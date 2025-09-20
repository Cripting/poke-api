# FusionService – Servicio de Fusión de Pokémon

Este servicio recibe **3 Pokémon de la PokeAPI** y genera un nuevo Pokémon “fusionado” con nombre, tipos, stats, movimientos y sprites de referencia.

---

## 🔹 Método principal

### `fuse(p1: PokeApiPokemon, p2: PokeApiPokemon, p3: PokeApiPokemon): FusionPokemon`

**Entrada:**  
- 3 Pokémon de la PokeAPI (`PokeApiPokemon`).

**Salida:**  
- 1 Pokémon fusionado (`FusionPokemon`).

**Lógica:**  
1. Calcula un **nombre combinado** con sílabas de los padres.  
2. Elige los **tipos más frecuentes** entre los padres.  
3. Genera **pesos aleatorios** para influir en stats.  
4. Calcula **stats ponderados** de los padres.  
5. Selecciona **1–2 movimientos** al azar.  
6. Escoge como **sprite principal** el del padre con mayor total de stats (BST).  
7. Devuelve un objeto con la información fusionada.  

---

## 🔹 Métodos internos

### `totalStats(p: PokeApiPokemon): number`
- Suma todos los `base_stat` de un Pokémon.  
- Sirve para calcular el **BST (Base Stat Total)** y decidir qué sprite usar.  

---

### `syllables(s: string): string[]`
- Divide el nombre en “sílabas” aproximadas usando regex (`consonantes + vocales`).  
- Si no encuentra, devuelve el nombre en minúscula completo.  
- **Ejemplo:** `"pikachu"` → `["pi", "ka", "chu"]`.  

---

### `buildName(n1: string, n2: string, n3: string): string`
- Genera el **nombre fusionado** tomando:  
  - La primera sílaba de `n1`.  
  - La sílaba central de `n2`.  
  - La última sílaba de `n3`.  
- Limpia caracteres inválidos y capitaliza la primera letra.  
- **Ejemplo:** `"pika" + "saur" + "izard"` → `"Pisaard"`.  

---

### `pickTopTypes(parents: PokeApiPokemon[]): string[]`
- Cuenta la frecuencia de cada tipo (`fire`, `water`, etc.) en los padres.  
- Devuelve los **dos más frecuentes** (o uno si solo hay uno).  

---

### `randomWeights(): number[]`
- Genera un vector de pesos `[0.40, 0.35, 0.25]` y lo mezcla al azar.  
- Esto hace que los stats finales tengan proporciones distintas cada vez.  

---

### `weightedStats(parents: PokeApiPokemon[], weights: number[]): Record<string, number>`
- Calcula los stats del fusionado de forma **ponderada**:  
  - Toma el valor de cada stat (HP, Attack, Defense, etc.) de cada padre.  
  - Lo multiplica por el peso aleatorio.  
  - Hace la suma redondeada.  
- **Ejemplo:**  
