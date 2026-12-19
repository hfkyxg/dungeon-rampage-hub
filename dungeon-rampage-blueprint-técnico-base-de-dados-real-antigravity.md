# Dungeon Rampage — Blueprint Técnico & Base de Dados Real (Antigravity)

Este documento reúne **dados reais e verificados** de **Dungeon Rampage** (*Gamebreaking Studios Inc.* — Steam App ID `3053950`), estruturados para implementação direta de banco de dados, API, eventos e interfaces no **Antigravity**.

---

## 1. Identificadores Oficiais & Endpoints de Integração

| Recurso | Valor / Endpoint Real | Uso na Aplicação |
| :--- | :--- | :--- |
| **Steam App ID (Principal)** | `3053950` | Telemetria de jogadores online e links da loja |
| **Steam App ID (Demo)** | `3072340` | Referência de build experimental |
| **Página Oficial Steam** | `https://store.steampowered.com/app/3053950/Dungeon_Rampage/` | Botão direto de download/abertura |
| **Steam Web API (Jogadores Online)** | `https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=3053950` | Backend/Worker para polling a cada 60s |
| **Discord Oficial** | `https://discord.gg/dungeonrampage` | Webhooks LFG, compartilhamento de builds e comunidade |
| **Wiki Oficial da Comunidade** | `https://dungeonrampage.miraheze.org/` | Referência de patches e balanceamento |
| **Reset Diário da Loja (Shop)** | `09:00 UTC` (`06:00 BRT`) | Sincronização de rotação diária |

---

## 2. Regras Reais de Progressão & Atributos (Training System)

* **Nível Máximo por Herói:** `100` (Total de `800` níveis somando os 8 heróis).
* **Ganho de Pontos de Treinamento (Training Points):** `2 pontos` por nível ganho (Total de `200 pontos` no nível 100, podendo ser `200` ou `75` por atributo dependendo da árvore/era do cliente; o teto máximo por atributo individual é **75 pontos**).
* **Custo de Reset (Retrain):** `20 Gems`.
* **Limite Global de Redução de Dano (Defense Cap):** **75%** (no cliente Steam atual) / **50%** (em versões clássicas). Esse teto soma pontos de treinamento + modificadores lendários (*Barrier*, *Cover*, *Comprehend*) + poções/sopas de defesa.

---

## 3. Os 8 Heróis Reais, Dungeon Busters & Builds Meta

### 3.1. Berserker

* **Custos de Recrutamento:** Inicial / Gratuito (ou Moedas na Taverna).
* **Armas Equipáveis (3 tipos):** *Axes* (Machados), *Hammers* (Martelos), *Heavy Throwing Weapons* (Arremesso Pesado).
* **Dungeon Buster — `Berserk`:** Entra em fúria por **12 segundos**, aplicando o buff *Awesomer* a si mesmo e aliados próximos (aumenta dano e velocidade de ataque; durante o efeito, a vida não pode cair abaixo de **10% do HP máximo**).
* **Atributos Treináveis:**
  * `Melee Power`: `+3` de poder base por ponto (não afeta o impacto no chão de *Battle Hammers* ou *Monster Axes*).
  * `Fury`: Aumenta velocidade de ataque e concede até `+45 HP regen` no máximo (75/75).
  * `Max Health`: `+5 HP` por ponto.
  * `Ultimate Defense`: `+0.66%` redução de dano (Melee, Shooting e Magic) por ponto.
* **Builds Reais (Wiki Miraheze / Steam):**
  * **Ultimate Rampage (Zone Control — 2 Battle Hammers + Boomerang CC):** `Melee Power: 0/75` | `Fury: 75/75` | `Max Health: 75/75` | `Ultimate Defense: 50/75` (ou `Fury 50/75` e `Ultimate Defense 75/75`).
  * **Campanha / Speed Farm:** `Melee Power: 50/75` | `Fury: 75/75` | `Max Health: 75/75` | `Ultimate Defense: 0/75`.
* **Skins Reais:** *Highland Berserker*, *Bravescar Berserker*, *Iron Lion*, *Amazon Berserker*, *Chieftain Berserker*, *The Great Khan*.

### 3.2. Ranger

* **Armas Equipáveis (3 tipos):** *Bow Weapons* (Long Bow, Regular Bow, Short Bow), *Sword Weapons*, *Scroll Weapons* (Pergaminhos de cura/velocidade).
* **Dungeon Buster — `Arrowstorm`:** Dispara **3 ondas de flechas perfurantes** em cone amplo; cada onda pode ser mirada separadamente.
* **Atributos Treináveis:**
  * `Shooting Power`: `+3` dano base de disparo por ponto.
  * `Shooting Speed`: `+1%` velocidade de disparo por ponto.
  * `Movement Speed`: `+1%` velocidade de movimento por ponto.
  * `Max Mana`: `+1` mana por ponto (crucial para usar *Healing Scrolls* e *Speed Scrolls*).
* **Builds Reais:**
  * **Ultimate Rampage Support/DPS:** `Shooting Power: 75/75` | `Shooting Speed: 75/75` | `Movement Speed: 0/75` (ou `25/75`) | `Max Mana: 50/75` (ou `25/75`).
* **Skins Reais:** *Flying Arrow*, *Lil' Red*, *Sleigh-er*.

### 3.3. Sorcerer

* **Armas Equipáveis (3 tipos):** *Lightning Staves* (Blast Staff, Arc Staff, Nova Staff), *Lightning Magic Weapons*, *Scroll Weapons*.
* **Dungeon Buster — `Volt Shield`:** Invoca **4 esferas elétricas** ao redor do Sorcerer que eletrocutam e atordoam inimigos próximos, permitindo encostar nos aliados corpo a corpo para protegê-los.
* **Atributos Treináveis:**
  * `Magic Power`: `+3` dano mágico por ponto (também aumenta a cura de *Scrolls*).
  * `Mana Regen`: Regeneração acelerada de mana.
  * `Clockwork` (Steam) / `Magic Defense`: Redução de recarga / resistência mágica.
  * `Max Mana`: `+1` mana por ponto.
* **Builds Reais:**
  * **Ultimate Rampage Default:** `Magic Power: 75/75` | `Mana Regen: 50/75` | `Clockwork: 75/75` | `Max Mana: 0/75`.
  * **Full Support (2 Scrolls):** `Magic Power: 50/75` | `Mana Regen: 75/75` | `Clockwork: 75/75` | `Max Mana: 0/75`.
* **Skins Reais:** *Dark Mage* (DLC Steam App ID `4444110`).

### 3.4. Battle Chef

* **Armas Equipáveis (4 tipos):** *Meat Cleavers* (Light, Normal, Heavy), *Frying Pan Weapons* (Normal, Fast, Heavy), *Cooking Items* (Food Pot, Buff Pot, Poison Pot), *Light Throwing Weapons*.
* **Dungeon Buster — `Meateors`:** Faz chover vacas e meteoros de carne do céu que esmagam inimigos e geram **Hambúrgueres de cura** para todo o time.
* **Atributos Treináveis:** `Melee Power` (`+3`/pt), `Cooking` (melhora qualidade e frequência da comida/buffs), `Max Health` (`+5 HP`/pt), `Mana Regen`.
* **Skins Reais:** *Tetsujin Chef*, *Biker Chef*.

### 3.5. Vampire Hunter

* **Armas Equipáveis (4 tipos):** *Crossbows* (Dual, Repeating, Heavy, Seeker), *Hunter Traps* (Minas e Bombas de Alho), *Sword Weapons*, *Light Throwing Weapons*.
* **Dungeon Buster — `Garlic Nukes`:** Espalha **6 minas explosivas de alho** ao redor da heroína formando um anel defensivo que explode e atordoa chefes e hordas.
* **Atributos Treináveis:** `Shooting Power` (`+3`/pt), `Mana Regen`, `Shooting Defense`, `Max Health` (`+5 HP`/pt).
* **Build Real (Ultimate Rampage):** `Shooting Power: 50/75` | `Mana Regen: 75/75` | `Max Health: 75/75` | `Shooting Defense: 0/75` (defesa de projéteis é suprida pelo modificador *Cover* ou sopa de defesa do Chef).
* **Skins Reais:** *Leaping Tiger*.

### 3.6. Ghost Samurai

* **Armas Equipáveis (3 tipos):** *Katana Blades* (Teleport Katana, AoE Katana, Ground Strike Katana), *Sword Weapons*, *Light Throwing Weapons*.
* **Dungeon Buster — `Iron Legion`:** Invoca **3 Clones de Armadura** que lutam ao seu lado por **30 segundos** (nota: em versões clássicas da wiki, *Iron Legion* pertencia ao Ghost Samurai e *Dragon Hatchlings* ao Dragon Knight).
* **Atributos Treináveis:** `Melee Power` (`+3`/pt), `Spirit Energy` (velocidade de ataque + regen de mana), `Movement Speed` (`+1%`/pt), `Max Health` (`+5 HP`/pt).
* **Build Real (Ultimate Rampage):** `Melee Power: 50/75` | `Spirit Energy: 75/75` | `Max Health: 75/75` | `Movement Speed: 0/75`.
* **Skins Reais:** *Inferno Samurai*, *Zombie Samurai*, *Ronin Samurai*.

### 3.7. Pyromancer

* **Armas Equipáveis (4 tipos):** *Flame Staves*, *Fire Gloves* (Giant Fire Blob Glove, Spread Shot Glove), *Fire Runes*, *Fire Orbs* (ex: *Meteor Orb*).
* **Dungeon Buster — `Flame Vortex`:** Consome o Pyromancer em uma forma demoníaca de fogo que **puxa inimigos para o centro**, explode e derruba meteoros sobre eles.
* **Atributos Treináveis:** `Burning Damage` (`+3` dano contínuo/pt), `Fire Burst Damage` (`+3` explosão/pt), `Mana Upgrade`, `Max Health` (`+2 HP`/pt).
* **Build Real:** `Burning Damage: 75/75` | `Fire Burst Damage: 0/75` | `Mana Upgrade: 50/75` | `Max Health: 75/75`.
* **Skins Reais:** *Hellspawn Pyro*.

### 3.8. Dragon Knight

* **Armas Equipáveis (4 tipos):** *Light Spears* (Dash Spear), *Heavy Spears* (Poleaxes / Snare Spear), *Throwing Spears*, *Dragon Charms* (Buffs de Ataque, Defesa e Velocidade em área para o time).
* **Dungeon Buster — `Dragon Hatchlings`:** Invoca **4 dragões elementais filhotes** que atacam inimigos ao seu lado por **30 segundos**.
* **Atributos Treináveis:** `Melee Power` (`+4`/pt), `Super Speed` (velocidade de movimento e ataque), `Max Health`, `Max Mana` (`+1`/pt).
* **Build Real:** `Melee Power: 75/75` | `Super Speed: 75/75` (ou `50/75`) | `Max Health: 50/75` (ou `75/75`) | `Max Mana: 0/75`.
* **Skins Reais:** *Fallen Valkyrie*.

---

## 4. Sistema Completo de Armas & Modificadores (Dados Reais)

O jogo possui **689 armas utilizáveis**, divididas em **23 tipos** e **65 subtipos**, distribuídas em **5 raridades**:

1. **Vintage (Vermelho):** Itens exclusivos do Beta, sem modificadores (ex: *Vintage Bacon Beater*, *Vintage Ground Pound Hammer*).
2. **Common (Sem aura — Baú Comum: 1.000 Coins):** `0` modificadores.
3. **Uncommon (Aura Azul — Baú Incomum: 4.000 Coins):** `1` modificador (1★ a 2★).
4. **Rare (Aura Dourada — Baú Raro: 20.000–25.000 Coins):** `2` modificadores (1★ a 4★).
5. **Legendary (Aura Roxa — Baú Lendário: 125.000 Coins):** `2` modificadores de arma (4★ a 5★) + **`1` Modificador Lendário de Personagem** (sem estrelas, efeito fixo).

### 4.1. Armas Lendárias Reais Confirmadas por Categoria

* **Katanas (Ghost Samurai):** `Kusanagi` (Teleport Katana), `Shichiseiken` (Ground Strike Katana), `Muramasa` (AoE Katana).
* **Cajados Elétricos (Sorcerer):** `Electromancer Staff` (Blast Staff), `Warlock Staff` (Arc Staff), `Polaris Staff` (Nova Staff).
* **Arcos (Ranger):** `Artemis' Bow` (Long Bow), `True Shot` (Regular Bow), `Onyx Bow` (Short Bow).
* **Bestas (Vampire Hunter):** `The Needler` (Dual Crossbows), `Blitz Crossbows` (Repeating Crossbows), `Apex Crossbows` (Seeker Crossbows), `Twin Executioners` (Heavy Crossbows).
* **Cutelos (Battle Chef):** `Porky's Revenge` (Normal Cleaver), `The Eviscerator` (Heavy Cleaver), `Dragon Dicer` (Light Cleaver).
* **Luvas de Fogo (Pyromancer):** `Drake Glove` (Giant Fire Blob Glove), `Dragon Glove` (Spread Shot Glove).
* **Machados (Berserker):** `Tabarzin` (Hand Axe), além das linhas *Monster Axe*, *Battle Axe* e *Fury Axe*.

### 4.2. Tabela dos 12 Modificadores Lendários Reais (Character Modifiers)

*Apenas 1 por arma lendária:*

| Nome Real | Efeito Exato no Jogo | Empilhamento (Stack) |
| :--- | :--- | :--- |
| **Buster Gen** | Ganha `+1 Buster Point` por inimigo abatido | Acumula |
| **Midas Touch** | Aumenta em `+25%` todo o ouro obtido (Steam) / `+5%` drop (Clássico) | Não acumula |
| **Brain Trust** | Aumenta em `+25%` toda a experiência (XP) obtida (Steam) / `+5%` drop (Clássico) | Não acumula |
| **Barrier** | Reduz dano **Melee** recebido em `25%` (Steam) / `+50%` Defesa Melee (Clássico) | Não acumula |
| **Cover** | Reduz dano **Ranged** recebido em `25%` (Steam) / `+50%` Defesa Ranged (Clássico) | Não acumula |
| **Comprehend** | Reduz dano **Magic** recebido em `25%` (Steam) / `+50%` Defesa Magic (Clássico) | Não acumula |
| **Stamina** | Aumenta HP do jogador em `10 + (Nível da Arma * 0.9)` | Acumula |
| **Aptitude** | Aumenta Mana do jogador em `10 + (Nível da Arma * 0.4)` | Acumula |
| **Acceleration** | Aumenta velocidade de movimento em `+10%` | Acumula |
| **Beast Master** | Aumenta HP do Pet em `10 + (Nível da Arma * 0.9)` | Acumula |
| **Animal Fury** | Aumenta dano do Pet em `20 + (Nível da Arma * 1.8)` | Acumula |
| **Admiral's Luck** | Reduz dano recebido de armadilhas em `25%` | Acumula |

### 4.3. Tabela dos 21 Modificadores Padrão (1★ a 5★)

 1. **Dano Extra:** `Sturdy` (1★ +10%) / `Beefy` (2★ +20%) / `Hearty` (3★ +30%) / `Mighty` (4★ +40%) / `Unyielding` (5★ +50%).
 2. **Chance Crítica (+100% dano):** `Critical` (1★ 10%) / `Crucial` (2★ 12.5%) / `Decisive` (3★ 15%) / `Severe` (4★ 20%) / `Dire` (5★ 25%).
 3. **Multiplicador Crítico (+5% chance):** `Vicious` (1★ 200%) / `Barbaric` (2★ 250%) / `Brutal` (3★ 300%) / `Nefarious` (4★ 350%) / `Monstrous` (5★ 400%).
 4. **Velocidade de Ataque:** `Speedy` (1★ +10%) / `Fast` (2★ +20%) / `Sprightly` (3★ +30%) / `Swift` (4★ +40%) / `Speedy` (5★ +50%).
 5. **Redução de Recarga (Cooldown):** `Snappy` (1★ 10%) / `Hasty` (2★ 20%) / `Snappy` (3★ 30%) / `Sprightly` (4★ 45%) / `Ergonomic` (5★ 60%).
 6. **Redução de Custo de Mana:** `Clever` (1★ 10%) / `Studious` (2★ 20%) / `Brilliant` (3★ 30%) / `Studious` (4★ 45%) / `Brilliant` (5★ 60%).
 7. **Tamanho de Área (AoE):** `Brute's` (1★ +15%) / `Giant's` (2★ +20%) / `Orc's` (3★ +25%) / `Troll's` (4★ +30%) / `Mammoth's` (5★ +35%).
 8. **Perfuração (Ranged):** `Piercing` (1 alvo) / `Double` (2) / `Triple` (3) / `Quad` (4) / `Uber-Piercing` (5).
 9. **Corrente Elétrica (Sorcerer):** `Chaining` / `Double` / `Triple` / `Quad` / `Uber-Chaining`.
10. **Tiros Extras:** `Multi` (+1 a +5 projéteis).
11. **Atordoamento (Stun):** `Stunning` (1s) / `Dazing` (1.5s) / `Muddling` (2s) / `Paralyzing` (3s) / `Devastating` (4s).
12. **Queimadura (Pyro/Chef/VH):** `Burning` (5% dmg) / `Sizzling` (7.5%) / `Flaming` (10%) / `Searing` (12.5%) / `Blazing` (15% por 5s).
13. **Veneno (8s acumulável):** `Noxious` (1%) / `Sickening` (2%) / `Infectious` (3%) / `Poisoning` (4%) / `Toxic` (5%).
14. **Choque Elétrico (Sorcerer):** `Zapping` (0.5s) / `Electrifying` (1s) / `Shocking` (1.5s) / `Energizing` (2s) / `Blasting` (2.5s).
15. **Gelo (Slow movimento + ataque):** `Cooling` (2s) / `Chilling` (3s) / `Numbing` (4s) / `Biting` (5s) / `Freezing` (6s).
16. **Lentidão de Movimento:** `Slowing` (2s) / `Stalling` (3s) / `Lagging` (4s) / `Abating` (5s) / `Impeding` (6s).
17. **Lentidão de Ataque:** `Binding` / `Hampering` / `Hindering` / `Restraining` / `Muzzling`.
18. **Enraizamento (Root):** `Sticky` / `Stopping` / `Rooting` / `Holding` / `Suspending`.
19. **Repulsão (Knockback):** `Hitback` (50") / `Knockback` (100") / `Smackback` (150") / `Blowback` (200") / `Blastback` (250").
20. **Puxão (Pull):** `Grabber` (100") / `Puller` (150") / `Yanker` (200") / `Snarer` (250") / `Trapper` (300").
21. **Culinária (Battle Chef):** `Saucier` a `Epicure` (chance de gerar comida ao acertar/abater inimigos).

---

## 5. Pets & Companheiros Reais

* **Mecânica Geral:** Compra única; pode ser equipado em qualquer herói (um por vez via *Storage*). Se morrer na masmorra, ressuscita automaticamente após **60 segundos**.

| Pet | Tipo | Poder | Defesa | Velocidade | Preço Loja | Habilidade & Mecânica Real |
| :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| **War Rhino** | Melee Tanker | ★★★☆☆ | ★★★★★ | ★☆☆☆☆ | `60 Gems` (ou `1.250` Steam) | `1.100 HP`, `50%` redução Melee. Investida (*Charge* 5 hits com *Slow*) e cabeçada com *Knockback*. |
| **Red Dragon** | Ranged DPS | ★★☆☆☆ | ★★★★★ | ★★★★★ | `75 Gems` | Dispara rajadas de fogo à distância enquanto voa livremente. |
| **Night Wolf** | Melee / Coleta | ★★★☆☆ | ★★☆☆☆ | ★★★★☆ | `68 Gems` | Lobo ágil que **coleta automaticamente Star Items** (pontos de Buster) no chão. |
| **Vorpal Bunny** | Melee Burst | ★★★★★ | ★★★★★ | ★☆☆☆☆ | `100 Gems` | Calmo até ser cercado; dano massivo de mordida crítica. |
| **Shadow Wolf** | Edição Limitada | ★★★★☆ | ★★★☆☆ | ★★★★★ | Evento / Limitado | Variante sombria do Night Wolf. |
| **Dark Dragon** | Edição Limitada | ★★★★★ | ★★★★☆ | ★★★★☆ | Evento / Limitado | Variante abissal rara do Red Dragon. |
| **Venom Dragon** | Edição Limitada | ★★★★★ | ★★★☆☆ | ★★★★☆ | Evento / Limitado | Variante venenosa do Red Dragon. |

---

## 6. Consumíveis, Poções & Power-Ups Reais (Potions & Royal Item Box)

Os jogadores podem equipar até **9 unidades** por slot nos atalhos rápidos (`1`, `2`, `3`) e estocar até `99` no inventário:

* **Health Bombs:** Ressuscita o herói com **100% de HP**, causa dano em área nos inimigos próximos e concede **5 segundos de invulnerabilidade** (5 por `10 Gems`, 10 por `18 Gems`, 20 por `30 Gems`).
* **Attack Power-Up:** Aumenta o dano causado em **+100% por 30 segundos**.
* **Attack Speed-Up:** Aumenta a velocidade de ataque por **30 segundos**.
* **Move Speed-Up:** Aumenta a velocidade de movimento em **+50% por 30 segundos** (não afeta velocidade de ataque).
* **Defense-Up:** Aumenta a redução de dano por **30 segundos**.
* **Buster Potion / Buster Keg:** Restaura energia de *Dungeon Buster* instantaneamente (individual ou para todo o grupo).
* **Party Power-Ups (Royal Item Box — 5.000 Coins):** *Party Attack Power-Up*, *Party Attack Speed-Up*, *Party Move Speed-Up*, *Party Defense-Up* (aplicam o buff a todos os 4 jogadores simultaneamente).
* **Double Experience Boosters (2x Exp):** Dobra toda a experiência ganha na masmorra e na tela de vitória.
* **Mana Boosters:** Aumenta a mana máxima em `+20%` durante toda a masmorra.
* **Buffs de Panelas do Chef (Cooking Pots):** *Red Stew* (concede estado *Berserk*), *Green Stew* (concede *Speed Up*), *Brown Stew* (concede *Defense Up* de 50%).

---

## 7. Ligas, Masmorras & Ultimate Rampage (Kill Switches)

* **Total de Masmorras:** `105 masmorras` (incluindo `12` lutas de Chefes e `42` opcionais).
* **Progressão de Ligas:** `Rookie League` → `Gladiator League` → `Champion League` → `The Grindhouse` → `Ultimate Rampage` (10 biomas infinitos; troféu desbloqueado ao vencer o **Andar 25** e alcançar o **Andar 26**).
* **Recompensas Ultimate Rampage (Era Steam):** Moedas escalam `+300` por andar até o teto de `7.500 Coins` por andar a partir do Andar 24; Baús bônus nos andares `3` (*Small Item Box*), `7` (*Royal Item Box*) e `11` (*Rare Chest*).
* **Kill Switches (Modificadores de Andar):** Aplicados cumulativamente a cada 2 ou 4 andares (até 4 simultâneos):
  * *No Regen* (sem regeneração de HP/Mana), *Busted Buster* (não dropa estrelas de Buster), *Health Scare* (não dropa comida), *Mana Migraine* (não dropa poções de mana), *Iron Armor* (resistência Melee), *Quick Reflexes* (resistência Shooting), *Arcane Resistance* (resistência Magic), *Flame Armor* (resistência a fogo), *No Crits* (desativa acertos críticos), *Big Boned* (imune a knockback), *Thick Skin* (projéteis não perfuram), *Miniboss Mayhem* (todos os inimigos viram mini-chefes), *Dangerous Deaths* / *Dangerous Props* (dropam bombas ao morrer/quebrar), *Poison Gas*, *Scary Speed* (inimigos 2x mais rápidos), *Swift Attacks* (+50% velocidade de ataque inimiga), *Nemesis*.

---

## 8. Arquitetura Sugerida para o Projeto no Antigravity

### 8.1. Estrutura de Pastas (Next.js / React + TypeScript + Backend Worker)

```text
dungeon-rampage-hub/
├── src/
│   ├── data/
│   │   ├── heroes.ts           # Os 8 heróis, Busters, Training caps e builds reais
│   │   ├── weapons.ts          # 689 armas, raridades, 21 mods + 12 legendary mods
│   │   ├── pets.ts             # Pets oficiais, HP, preços em Gems e habilidades
│   │   ├── consumables.ts      # Poções, Health Bombs, Party Scrolls e Royal Box
│   │   └── killSwitches.ts     # Regras do Ultimate Rampage
│   ├── services/
│   │   ├── steamTelemetry.ts   # Consulta AppID 3053950 + cache Redis/Memory (60s)
│   │   ├── shopRotation.ts     # Cálculo determinístico do reset diário 09:00 UTC
│   │   └── discordWebhook.ts   # Formatação de Embeds LFG, Builds e Alertas de Loja
│   ├── events/
│   │   └── eventBus.ts         # Barramento tipado (WISHLIST_ALERT, TEAM_UPDATE, BOSS_EVENT)
│   └── components/
│       ├── LiveTelemetryBar.tsx
│       ├── DailyShopTracker.tsx
│       ├── HeroBuildCalculator.tsx
│       ├── WeaponSynergyLab.tsx
│       ├── PetCompendium.tsx
│       └── SquadSynergyBuilder.tsx
```

### 8.2. Schema TypeScript Pronto para Uso

```typescript
export type HeroId =
  | 'berserker'
  | 'ranger'
  | 'sorcerer'
  | 'battle_chef'
  | 'vampire_hunter'
  | 'ghost_samurai'
  | 'pyromancer'
  | 'dragon_knight';

export type WeaponRarity = 'Vintage' | 'Common' | 'Uncommon' | 'Rare' | 'Legendary';

export interface HeroDefinition {
  id: HeroId;
  name: string;
  damageTypes: ('Melee' | 'Shooting' | 'Magic')[];
  weaponCategories: string[];
  dungeonBuster: {
    name: string;
    durationSeconds?: number;
    description: string;
  };
  trainableStats: {
    statName: string;
    maxPoints: 75;
    perPointEffect: string;
  }[];
  metaBuilds: {
    name: string;
    mode: 'Ultimate Rampage' | 'Campaign' | 'Support';
    allocation: Record<string, number>;
  }[];
  skins: string[];
}

export interface WeaponItem {
  id: string;
  name: string;
  heroId: HeroId;
  category: string;
  subType: string;
  rarity: WeaponRarity;
  minLevel: number;
  maxLevel: 100;
  modifiers: { name: string; stars: 1 | 2 | 3 | 4 | 5; effect: string }[];
  legendaryModifier?: {
    name:
      | 'Buster Gen'
      | 'Midas Touch'
      | 'Brain Trust'
      | 'Barrier'
      | 'Cover'
      | 'Comprehend'
      | 'Stamina'
      | 'Aptitude'
      | 'Acceleration'
      | 'Beast Master'
      | 'Animal Fury'
      | "Admiral's Luck";
    effect: string;
    stacks: boolean;
  };
}
```