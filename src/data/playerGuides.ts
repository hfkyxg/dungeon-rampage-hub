import type { HeroId } from './heroes';

export type PlayerProfileId =
  | 'iniciante'
  | 'casual'
  | 'competitivo'
  | 'tryhard'
  | 'rush'
  | 'slow';

export type GuideTabTarget =
  | 'heroes'
  | 'weapons'
  | 'squad'
  | 'pets'
  | 'shop'
  | 'community';

export type ProfileAccent = 'emerald' | 'sky' | 'amber' | 'purple' | 'orange' | 'teal';

export interface GuideStep {
  title: string;
  detail: string;
}

export interface ProfileHeroPick {
  heroId: HeroId;
  why: string;
}

export interface PlayerProfileGuide {
  id: PlayerProfileId;
  label: string;
  tagline: string;
  description: string;
  accent: ProfileAccent;
  recommendedHeroes: ProfileHeroPick[];
  keyModes: string[];
  roadmap: GuideStep[];
  dos: string[];
  donts: string[];
  proTips: string[];
  nextTabs: { tab: GuideTabTarget; label: string; why: string }[];
}

export interface GlossaryTerm {
  term: string;
  category: 'Progressão' | 'Combate' | 'Economia' | 'Modos' | 'Mods & Rolagens';
  definition: string;
}

export interface GameModeInfo {
  id: string;
  name: string;
  description: string;
  whoFor: string;
  rewards: string;
}

export interface GameCurrencyInfo {
  name: string;
  howToEarn: string;
  howToSpend: string;
  iconHint: string;
}

export interface RoutineTask {
  id: string;
  label: string;
  detail: string;
  cadence: 'Diária' | 'Semanal' | 'Por run' | 'Contínuo';
}

export interface FaqItem {
  q: string;
  a: string;
}

export const PLAYER_GUIDES: PlayerProfileGuide[] = [
  {
    id: 'iniciante',
    label: 'Iniciante',
    tagline: 'Primeiros passos nas masmorras',
    description:
      'Nunca jogou (ou voltou depois de anos)? Este roteiro leva do Nível 1 ao Nv.100 e explica cada sistema sem enrolação.',
    accent: 'emerald',
    recommendedHeroes: [
      {
        heroId: 'berserker',
        why: 'Maior HP base do jogo (200 + 5/nível) e Berserk que impede a morte por 12s — perdoa erros de posicionamento.',
      },
      {
        heroId: 'vampire_hunter',
        why: 'Considerada a melhor heroína solo para Ultimate Rampage: Crossbows + stun de Garlic limpam corredores sozinhas.',
      },
      {
        heroId: 'battle_chef',
        why: 'Cura a si mesmo e o time inteiro com Meateors e Food Pots — sempre bem-vindo em qualquer grupo.',
      },
    ],
    keyModes: [
      'Campanha (Rookie → Champion)',
      'The Grindhouse (farm leve)',
      'Ultimate Rampage até o Andar 10',
    ],
    roadmap: [
      {
        title: 'Escolha seu 1º herói',
        detail:
          'Berserker para aguentar pancada ou Vampire Hunter para limpar sozinho. Recrutamento custa Coins iniciais — dá para testar todos os 8 aos poucos.',
      },
      {
        title: 'Complete a Campanha Rookie',
        detail:
          'Aprenda os controles, as 3 classes de dano (Melee, Shooting, Magic) e colete Coins/XP nas primeiras masmorras. São 105 masmorras no total, 42 opcionais.',
      },
      {
        title: 'Suba até o Nível 100',
        detail:
          'Cada nível concede 2 Training Points (200 no Nv.100). Siga a "Ordem de Upar Skills" na aba Heróis — ela já vem com a sequência ideal.',
      },
      {
        title: 'Monte sua 1ª build oficial',
        detail:
          'Na aba Heróis, escolha uma das builds verificadas: ela preenche automaticamente atributos, armas, pet e poções.',
      },
      {
        title: 'Aprenda a rolar modificadores',
        detail:
          'Cada subtipo de arma aceita uma lista fixa de mods (aba Arsenal). Padrão: 2 mods normais + 1 lendário por arma. 5★ é o melhor tier.',
      },
      {
        title: 'Compre seu 1º pet',
        detail:
          'War Rhino (1.250 Gems) segura o aggro para você bater de longe; Night Wolf (750 Gems) coleta estrelas de Buster automaticamente.',
      },
      {
        title: 'Entre no Ultimate Rampage',
        detail:
          'Complete o Andar 20 (alcançando o 21) para ganhar 25 Gems por herói, toda semana. Baús no caminho: F3 Small, F7 Royal, F11 Rare, F15 Legendary.',
      },
      {
        title: 'Prepare a Ascensão',
        detail:
          'No Nv.100 com a build definida, use a Ascensão (máx 10x): cada tier reseta o nível, dá +10 Training Points iniciais e +1 slot de Storage — chega a 300 pts e Nv.150.',
      },
    ],
    dos: [
      'Guarde Gems para o War Rhino (1.250) antes de gastar com Retrain (20 Gems)',
      'Use 1 arma com Midas Touch (+25% ouro) e 1 com Brain Trust (+25% XP) — os bônus não acumulam entre armas',
      'Jogue em grupo quando possível — a Taverna LFG (aba Comunidade) encontra squad para qualquer andar',
      'Leia os Prós e Contras de cada herói antes de investir tempo nele',
    ],
    donts: [
      'Não gaste Gems em Retrain antes do Nv.100 — o total de pontos é fixo por nível, resetar não cria pontos novos',
      'Não equipem modificadores que a arma não aceita — a rolagem é perdida',
      'Não ignore os Kill Switches do Ultimate Rampage (a cada 4 andares eles mudam as regras)',
      'Não passe do Defense Cap: acima de 75% (Steam 1.0) os pontos de defesa são desperdiçados',
    ],
    proTips: [
      'Ganhe +5 Gems por nível até 500 Gems por herói só por jogar',
      'Os chefes de liga rendem 10–50 Gems cada (Rookie: Proving Grounds 10 → Twisted Jungle 30; Gladiator: até Frostgaard 50)',
      'Health Bomb restaura HP + Mana — salve para emergências, não use com HP cheio',
      'A aba Squad tem um simulador de Defense Cap: use antes de gastar pontos em Ultimate Defense',
    ],
    nextTabs: [
      { tab: 'heroes', label: 'Heróis & Builds', why: 'Comece pela build oficial do seu herói' },
      { tab: 'weapons', label: 'Arsenal & Forja', why: 'Veja os mods legais antes de rolar' },
      { tab: 'squad', label: 'Rampage & Squad', why: 'Composições de time e Kill Switches' },
      { tab: 'community', label: 'Comunidade', why: 'Taverna LFG e vídeos da comunidade' },
    ],
  },
  {
    id: 'casual',
    label: 'Casual',
    tagline: 'Farm tranquilo sem pressão',
    description:
      'Joga no seu tempo: quer progredir relaxado, farm moedas sem virar trabalho e curtir com amigos nos fins de semana.',
    accent: 'sky',
    recommendedHeroes: [
      {
        heroId: 'battle_chef',
        why: 'O herói mais requisitado na Taverna LFG: cura, buffs de ensopado e comida infinita para o time.',
      },
      {
        heroId: 'berserker',
        why: 'Tanque imortal com Berserk — dá para jogar sem stress de morrer a cada sala.',
      },
      {
        heroId: 'ranger',
        why: 'Flexível à distância com Scrolls de cura e velocidade: ajuda o time sem depender de posicionamento perfeito.',
      },
    ],
    keyModes: ['Campanha completa', 'The Grindhouse em grupo', 'Ultimate Rampage F10–F20 em squad'],
    roadmap: [
      {
        title: 'Monte um loadout confortável',
        detail:
          'Escolha uma build da aba Heróis e clique em "Aplicar no Loadout" — pet e poções vão junto. Fique à vontade para trocar de build a qualquer momento.',
      },
      {
        title: 'Cheque a Loja todo dia',
        detail:
          'A loja diária vira às 09:00 UTC. Poções e Power-Ups baratos resolvem 90% das runs casuais.',
      },
      {
        title: 'Faça sua rota semanal de Gems',
        detail:
          'Subir ao Andar 20 do UR (chegando ao 21) rende 25 Gems por herói por semana. Sem pressa: monte squad na Taverna LFG e avance juntos.',
      },
      {
        title: 'Farme no seu ritmo',
        detail:
          'The Grindhouse tem 16 masmorras de 2 andares — as primeiras 8 têm 20 tiles (2x maiores, ótimas para ouro e XP).',
      },
      {
        title: 'Invista em conforto',
        detail:
          'Night Wolf (750 Gems) coleta estrelas de Buster por você; Royal Item Box no grupo rende o dobro de Party Power-Ups.',
      },
      {
        title: 'Colete skins e complete masmorras',
        detail:
          '42 masmorras opcionais de 105 escondem baús e progressão de conta — explorar sem pressa é recompensa em si.',
      },
    ],
    dos: [
      'Jogue de Battle Chef ou Berserker para nunca depender de cura ou timing perfeito',
      'Use a Taverna LFG para achar grupo no seu horário — squad full (4) é o mais eficiente',
      'Leve Health Bombs e Defense-Up nas runs — economiza retrys',
      'Alterne builds de vez em quando (Retrain custa só 20 Gems quando você tiver certeza)',
    ],
    donts: [
      'Não se cobre por rankings ou andares altos — Gems semanais do F20 já garantem todo progresso',
      'Não fique com HP cheio pegando comida no chão (desperdiça drops do time)',
      'Não entre no UR sem 1 arma defensiva (Barrier ou Cover) mesmo jogando em grupo',
      'Não ignore a Loja — poções baratas economizam muito tempo depois',
    ],
    proTips: [
      'Duo/Trio/Squad: a Royal Item Box (Andar 7) rende o dobro do valor com Party Power-Ups',
      'Berserker + Battle Chef é a dupla mais segura do jogo: stuns na frente, cura atrás',
      'Cada personagem tem skin própria na aba Heróis — trocar de visual é de graça',
      'O Double Exp Booster foi desativado pós-Hotfix #3: spammar Icewater Caverns 2-2 (Champion League, 1 Floor) com Brain Trust (+25% XP) é o jeito mais rápido de upar',
    ],
    nextTabs: [
      { tab: 'shop', label: 'Loja & Poções', why: 'Ofertas diárias e configuração dos slots 1-3' },
      { tab: 'squad', label: 'Rampage & Squad', why: 'Composições para jogar em grupo sem stress' },
      { tab: 'pets', label: 'Pets', why: 'Night Wolf e War Rhino facilitam a vida' },
      { tab: 'community', label: 'Comunidade', why: 'LFG, notícias da Steam e vídeos' },
    ],
  },
  {
    id: 'competitivo',
    label: 'Competitivo',
    tagline: 'Meta, push e andares altos',
    description:
      'Quer seguir o meta oficial, empurrar o Ultimate Rampage até F25+ e otimizar cada semana de farm com squad fechado.',
    accent: 'amber',
    recommendedHeroes: [
      {
        heroId: 'vampire_hunter',
        why: 'Melhor solo do UR: Twin Executioners + Nasal Buster Garlic + Napalm Mines com Cover para não morrer.',
      },
      {
        heroId: 'sorcerer',
        why: 'Volt Shield protege o grupo inteiro e Uber-Chaining do The Bolt-onomicon anula resistências mágicas.',
      },
      {
        heroId: 'ranger',
        why: 'Arrowstorm + Scrolls de cura/velocidade: a composição meta de push usa Ranger no slot de DPS/scrolls.',
      },
      {
        heroId: 'battle_chef',
        why: 'Meateors + Brown Stew (+25% Defesa Steam) mantêm o squad vivo nos Kill Switches de sustain.',
      },
    ],
    keyModes: ['Ultimate Rampage F20–F25+', 'The Grindhouse otimizado', 'Boss DPS e Anti-Kill-Switch'],
    roadmap: [
      {
        title: 'Fixe a meta build do seu main',
        detail:
          'Na aba Heróis, selecione a variante "Ultimate Rampage" da sua classe. Ela já traz os 4 atributos corretos, as 3 armas com mods legais, pet e poções.',
      },
      {
        title: 'Mestre o Defense Cap',
        detail:
          '75% (Steam 1.0) é teto. Monte: Ultimate Defense na árvore + Barrier/Cover (+25%) + Brown Stew (+25%) + Defense-Up Potion (+25%) — use o simulador para não overcappar.',
      },
      {
        title: 'Monte squad anti-Kill-Switch',
        detail:
          'Cobertura das 3 classes de dano anula Iron Armor, Quick Reflexes e Arcane Resistance. Composição meta: Berserker + Battle Chef + Sorcerer + Ranger.',
      },
      {
        title: 'Execute a rotação de Busters',
        detail:
          '1º Volt Shield (Sorcerer) → 2º Berserk (Berserker) → 3º Meateors (Chef) → 4º Arrowstorm (Ranger). Nunca gastem os 2 Busters na mesma onda fraca.',
      },
      {
        title: 'Otimize a semana de Gems',
        detail:
          'Andar 20 por herói × 8 = 200 Gems/semana + boss gems (10–50) + 5/nível. Reinvista em pets, Storage e Retrain de novos mains.',
      },
      {
        title: 'Planeje a Ascensão',
        detail:
          'Nv.100 + Ascensão 10x = 300 pts (4×75) e Nv.150. Cada tier dá +10 pts iniciais — ascenda quando a build estiver definida.',
      },
      {
        title: 'Cubra os Andares de Troféu',
        detail:
          'F25 dá o Troféu (26 alcançável). Leve Royal Item Box + Health Bombs e nunca se separe do grupo: Volt Shield e Stews precisam de proximidade.',
      },
    ],
    dos: [
      'Siga sempre a matriz de mods legais por arma (aba Arsenal) — roll fora do pool é recurso perdido',
      'Mantenha 1 slot de sobrevivência (Health Bomb) por jogador no squad',
      'Use composições com cobertura Melee + Shooting + Magic nos andares com resistências',
      'Pratique a rotação de Busters até virar reflexo — ela decide F20+',
    ],
    donts: [
      'Não suba sem cobertura de dano para os Kill Switches de resistência (Iron Armor / Quick Reflexes / Arcane Resistance)',
      'Não gaste os 2 Dungeon Busters juntos em ondas fracas',
      'Não ignore o overcap de defesa — acima de 75% cada ponto é desperdiçado',
      'Não use builds de Speed Farm em push de andar (e vice-versa)',
    ],
    proTips: [
      'Meta push oficial: Berserker + Battle Chef + Sorcerer + Ranger com rotação de Busters exata (aba Squad)',
      'Miniboss Mayhem pede CC em área: Volt Shield, Garlic Nukes e stun de martelo antes do burst',
      'Beefy Bros (+50% dano inimigo) e Swift Attacks (+50% ataque) são neutralizados pelo Defense Cap completo',
      'O teto de coins é 7.500/andar a partir do F24 — push alto também é farm',
    ],
    nextTabs: [
      { tab: 'squad', label: 'Rampage & Squad', why: 'Composições meta e simulador de Kill Switches' },
      { tab: 'heroes', label: 'Heróis & Builds', why: 'Variantes oficiais + simulador de Defense Cap' },
      { tab: 'weapons', label: 'Arsenal & Forja', why: 'Matriz de mods legais para roll perfeito' },
      { tab: 'community', label: 'Comunidade', why: 'Coordene push com squad na Taverna LFG' },
    ],
  },
  {
    id: 'tryhard',
    label: 'Tryhard',
    tagline: 'Min-max absoluto',
    description:
      'Cada ponto importa: eficiência de farm por minuto, rolagem de mods no tier exato, Ascensão planejada e zero recurso desperdiçado.',
    accent: 'purple',
    recommendedHeroes: [
      {
        heroId: 'ghost_samurai',
        why: 'Kusanagi teleporta entre salas + Muramasa em área: o clear mais rápido do jogo para farm por minuto.',
      },
      {
        heroId: 'pyromancer',
        why: 'Altíssimo DPS mágico com Burning/Fire Burst — kita chefes e hordas com paredes de fogo contínuas.',
      },
      {
        heroId: 'dragon_knight',
        why: 'Glass Cannon com mobilidade (Dash Spear) e Dragon Charms que buffam o grupo inteiro — burst máximo em boss melt.',
      },
    ],
    keyModes: [
      'Speed Farm Grindhouse (coins/XP por minuto)',
      'Ultimate Rush F1 → F25 com counters prontos',
      'Boss Melt & Anti-Kill-Switch',
    ],
    roadmap: [
      {
        title: 'Defina a rota de farm ótima',
        detail:
          'XP máximo: spamme Icewater Caverns 2-2 (Champion League — 1 Floor) com Brain Trust (+25% XP). Para Ouro/itens, alterne com The Grindhouse (primeiras 8 masmorras com 20 tiles, 2x maiores).',
      },
      {
        title: 'Empilhe os bônus de farm',
        detail:
          '1 arma com Midas Touch (+25% ouro) + 1 com Brain Trust (+25% XP) — nunca acumulam entre si, então distribua nos slots secundários.',
      },
      {
        title: 'Feche o Defense Cap sem overcap',
        detail:
          'Calcule exatamente: árvore + Barrier/Cover + Brown Stew + Defense-Up. O simulador avisa quando você passa de 75% — cada ponto acima é desperdiçado.',
      },
      {
        title: 'Planeje a Ascensão como conta',
        detail:
          '200 pts no Nv.100 → 10 tiers de Ascensão → 300 pts no Nv.150 (4 stats × 75). Retrain (20 Gems) só para ajustes finos, nunca para recomeçar.',
      },
      {
        title: 'Domine os counters de Kill Switch',
        detail:
          '30 Kill Switches no jogo: cada um tem counterPlay exato (aba Squad). Resistências pedem troca de classe de dano; imunidades pedem CC alternativo.',
      },
      {
        title: 'Maximize a semana',
        detail:
          '25 Gems × 8 heróis (F20) + boss gems 10–50 + 5 Gems/nível. Gaste só em eficiência: pets de farm, Storage e Retrain de alt.',
      },
      {
        title: 'Benchmark de velocidade',
        detail:
          'Compare rotas pelo teto de 7.500 Coins/andar (F24+) e pelo tempo por sala — a composição speed (Samurai + Dragon Knight + Pyromancer + Ranger) é a referência.',
      },
    ],
    dos: [
      'Rolar mods apenas no pool legal do subtipo (aba Arsenal mostra a matriz completa)',
      'Manter sempre 1 arma com Buster Gen para nunca parar de gerar estrelas',
      'Alternar Busters por sala difícil — nunca gastar os 2 na mesma onda',
      'Usar o simulador de Defense Cap antes de cada redistribuição de pontos',
    ],
    donts: [
      'Não invista em stats além do cap (overcap = ponto perdido)',
      'Não use builds de Boss DPS para farm nem builds de farm para push',
      'Não deixe o Buster esvaziar em runs longas — Buster Gen + Night Wolf são obrigatórios',
      'Não ascenda com a build indefinida: cada Retrain no meio do caminho custa tempo e Gems',
    ],
    proTips: [
      'UR: 600 Coins no F1, +300 por andar, teto de 7.500 a partir do F24 — push alto = melhor farm de coins',
      'No Grindhouse, 2x maiores nas primeiras 8 masmorras significa 2x tiles para o mesmo tempo de transição',
      'Cobertura das 3 classes de dano neutraliza Iron Armor + Quick Reflexes + Arcane Resistance simultaneamente',
      'Account level máximo: 1200 — planeje quantos mains você quer levar ao Nv.150',
    ],
    nextTabs: [
      { tab: 'squad', label: 'Rampage & Squad', why: 'Kill Switches, comps e rotação de Busters' },
      { tab: 'weapons', label: 'Arsenal & Forja', why: 'Pool legal por arma para roll eficiente' },
      { tab: 'heroes', label: 'Heróis & Builds', why: 'Árvore de treino + simulador de cap' },
      { tab: 'shop', label: 'Loja & Poções', why: 'Power-Ups para maximizar cada run' },
    ],
  },
  {
    id: 'rush',
    label: 'Rush',
    tagline: 'Velocidade máxima: farm + push',
    description:
      'Nada de parar: coins e XP por minuto no Grindhouse e push agressivo do F1 ao F25 no Ultimate Rampage com counters na ponta da língua.',
    accent: 'orange',
    recommendedHeroes: [
      {
        heroId: 'ghost_samurai',
        why: 'Kusanagi (Teleport) cruza salas sem pisar no chão + Muramasa em área: o melhor rusher do jogo.',
      },
      {
        heroId: 'dragon_knight',
        why: 'Spear of the Heavens (Dash) acelera o grupo inteiro — Dragon Charms e Horn Charm 1.0 dão velocidade a todos.',
      },
      {
        heroId: 'ranger',
        why: 'Alta mobilidade à distância, Scrolls de Speed para o squad e Uber-Piercing para não parar em cada inimigo.',
      },
    ],
    keyModes: [
      'Speed Farm (Campanha / Grindhouse)',
      'Ultimate Rampage push F1 → F25',
      'Co-op speed com squad de 4',
    ],
    roadmap: [
      {
        title: 'Build de mobilidade',
        detail:
          'Escolha a variante Speed Farm na aba Heróis: Move Speed na árvore (50–75) + armas de dash/teleport. Até +33.35% Move Speed + 25% Attack Speed no build rápido.',
      },
      {
        title: 'Rota de farm no Grindhouse',
        detail:
          '16 masmorras de 2 andares: primeiras 8 com 20 tiles (2x maiores, mais ouro/XP por sala) e últimas 8 com 12 tiles (corredor rápido).',
      },
      {
        title: 'Bônus sempre ativos',
        detail:
          'Midas Touch (+25% ouro) + Brain Trust (+25% XP) em slots secundários — não acumulam, então 1 arma para cada.',
      },
      {
        title: 'Empurre o teto de coins',
        detail:
          'UR começa em 600 Coins, sobe +300/andar e encapa em 7.500 a partir do Andar 24 — o F24+ é o melhor farm de coins do jogo.',
      },
      {
        title: 'Kill Switches na ponta da língua',
        detail:
          'A cada 4 andares (F4, F8, F12, F16) entra 1 novo Kill Switch (máx 4 simultâneos). Tenha o counter pronto: resistências trocam a classe de dano, imunidades trocam o CC.',
      },
      {
        title: 'Buster sem parar',
        detail:
          'Buster Gen nas armas + Night Wolf coletando estrelas = Dungeon Buster recarregando em cada sala. Alterne Busters entre salas difíceis.',
      },
      {
        title: 'Checklist de push',
        detail:
          'F3 = Small Item Box, F7 = Royal, F11 = Rare, F15 = Legendary, F20 = 25 Gems (chegue ao F21), F25 = Troféu. Rode tudo em uma session semanal.',
      },
    ],
    dos: [
      'Manter 1 arma com Midas Touch no slot secundário em qualquer run de farm',
      'Levar 1 arma defensiva (Barrier ou Cover) mesmo no rush — morrer custa mais tempo que um mod',
      'Combinar com quem também corre: squad speed = Samurai + Dragon Knight + Pyromancer + Ranger',
      'Usar Speed Scroll e Move Speed-Up nos slots de poção para travar a velocidade',
    ],
    donts: [
      'Não pare para pegar loot comum — tempo é coins',
      'Não use builds de Boss DPS para farm (elas são para chefes de andar)',
      'Não entre no UR alto sem counter de Kill Switch — F16+ tem 4 ativos ao mesmo tempo',
      'Não gaste os 2 Busters juntos: reveze entre salas para cobrir sempre a próxima',
    ],
    proTips: [
      'Kusanagi teleporta — use para pular travessias, não apenas para dano',
      'Royal Item Box (F7) rende o dobro em grupo: abra no meio do squad para buffar todos',
      'Em push, o Andar 20 dá 25 Gems — chegue ao F21 antes de resetar a sessão',
      'Farm + push: subir alto rende coins de teto — a mesma run serve para os 2 objetivos',
    ],
    nextTabs: [
      { tab: 'heroes', label: 'Heróis & Builds', why: 'Variante Speed Farm com Move Speed' },
      { tab: 'squad', label: 'Rampage & Squad', why: 'Comps speed e simulador de recompensas por andar' },
      { tab: 'shop', label: 'Loja & Poções', why: 'Speed Scroll e Move Speed-Up para as runs' },
      { tab: 'weapons', label: 'Arsenal & Forja', why: 'Armas com dash/teleport e Buster Gen' },
    ],
  },
  {
    id: 'slow',
    label: 'Slow',
    tagline: 'Tudo completo, sem pressa e com segurança',
    description:
      'Curte explorar cada sala, pegar todos os baús e nunca morrer? Builds tanque, rotas calmas e progressão garantida no seu ritmo.',
    accent: 'teal',
    recommendedHeroes: [
      {
        heroId: 'berserker',
        why: '200 HP base + Ultimate Defense (49.5% no 75/75) + Dungeon Buster Berserk (12s sem cair abaixo de 10% HP) — o herói que menos morre.',
      },
      {
        heroId: 'battle_chef',
        why: 'Cura infinita para você e o time: Meateors, Food Pots e Brown Stew (+25% Defesa) — nunca mais sem HP.',
      },
      {
        heroId: 'sorcerer',
        why: 'Volt Shield protege o grupo inteiro e a cura explosiva com Heal Scroll resolve qualquer aperto com folga.',
      },
    ],
    keyModes: [
      'Campanha completa (inclui 42 masmorras opcionais)',
      'Ultimate Rampage estável em squad (F10–F20)',
      'Co-op relaxado com amigos',
    ],
    roadmap: [
      {
        title: 'Build de sobrevivência',
        detail:
          'Berserker com Max Health 75/75 + Ultimate Defense: o Dungeon Buster Berserk garante 12s sem cair abaixo de 10% do HP máximo — margem de erro enorme.',
      },
      {
        title: 'Explore tudo no seu ritmo',
        detail:
          '105 masmorras no total, 42 opcionais e 12 chefes. Cada sala esconde itens e progressão de conta — completismo é recompensa.',
      },
      {
        title: 'Monte um squad confiável',
        detail:
          'Berserker + Battle Chef é a dupla mais segura do jogo. Na Taverna LFG, procure grupos que também preferem andar calmo.',
      },
      {
        title: 'Rotina semanal leve',
        detail:
          'Andar 20 do UR = 25 Gems por herói por semana, sem correria: siga o caminho dos baús (F3, F7, F11, F15) e avance junto com o time.',
      },
      {
        title: 'Pet de segurança',
        detail:
          'War Rhino (1.250 Gems) segura o aggro dos inimigos enquanto você coleta e reposiciona com calma.',
      },
      {
        title: 'Invista com calma',
        detail:
          'Retrain (20 Gems) só quando tiver certeza da build. Guarde Gems primeiro para pets e Storage — nunca para recomeçar às pressas.',
      },
    ],
    dos: [
      'Levar sempre 1 arma com Barrier ou Cover (-25% dano) em qualquer build',
      'Limpar a sala inteira antes de avançar — pegue todos os itens e baús',
      'Jogar de Berserker ou Battle Chef para nunca depender da cura dos outros',
      'Salvar Health Bombs para emergências de verdade (não usar com HP cheio)',
    ],
    donts: [
      'Não avance deixando inimigos vivos atrás — Kill Switches de sustain punem pressa',
      'Não se separe do grupo em andares altos (Volt Shield e Stews exigem proximidade)',
      'Não desperdice comida no chão: quem tem HP cheio não deve comer',
      'Não ignore baús de progressão: o Andar 15 é Legendary Chest garantido',
    ],
    proTips: [
      'Defense Cap + Brown Stew = até 75% de redução tranquila no Steam 1.0',
      'Vampire Hunter quase não regenera HP — se usar, nunca pegue comida com vida cheia',
      'Completismo: 42 masmorras opcionais escondem a maioria dos baús fora do caminho principal',
      'O simulador de Defense Cap na aba Heróis mostra quanto falta para o cap sem gastar ponto',
    ],
    nextTabs: [
      { tab: 'heroes', label: 'Heróis & Builds', why: 'Builds seguras + simulador de defesa' },
      { tab: 'squad', label: 'Rampage & Squad', why: 'Comps para grupo calmo e recompensas por andar' },
      { tab: 'pets', label: 'Pets', why: 'War Rhino para segurar o aggro por você' },
      { tab: 'community', label: 'Comunidade', why: 'Taverna LFG com gente no mesmo ritmo' },
    ],
  },
];

export const GAME_GLOSSARY: GlossaryTerm[] = [
  { term: 'Ascensão', category: 'Progressão', definition: 'Resetar o herói no Nível 100 para ganhar +10 Training Points iniciais e +1 slot de Storage. Máximo de 10 ascensões: 300 pts e Nível 150.' },
  { term: 'Retrain', category: 'Progressão', definition: 'Resetar os pontos da árvore de treino por 20 Gems. O total disponível de pontos não muda — serve só para redistribuir.' },
  { term: 'Training Points', category: 'Progressão', definition: 'Pontos ganhos a cada nível (2 por nível). Base Nv.100 = 200 pts; com Ascensão 10x = 300 pts. Máximo de 75 pontos por stat.' },
  { term: 'Nível da Conta', category: 'Progressão', definition: 'Nível máximo da conta é 1200, acumulado pelos níveis de todos os heróis recrutados.' },
  { term: 'Defense Cap', category: 'Combate', definition: 'Teto de redução de dano: 75% na Steam 1.0 e 50% no Clássico. Pontos além do cap são desperdiçados (overcap).' },
  { term: 'Overcap', category: 'Combate', definition: 'Quando a redução de dano ultrapassa o cap (ex.: 90% / 75%). Use o simulador da aba Heróis para evitar pontuar além do limite.' },
  { term: 'Kill Switch', category: 'Combate', definition: 'Modificador negativo da masmorra que entra a cada 4 andares do Ultimate Rampage (F4, F8, F12, F16 — máx 4 simultâneos) e muda as regras do combate.' },
  { term: 'Berserk', category: 'Combate', definition: 'Dungeon Buster do Berserker: 12s de fúria (aplica o buff Awesomer em área e impede que o HP caia abaixo de 10% do máximo).' },
  { term: 'Dungeon Buster', category: 'Combate', definition: 'Ataque especial de área da equipe, carregado coletando estrelas de Buster deixadas pelos inimigos. Reveze o uso entre salas difíceis.' },
  { term: 'Stun', category: 'Combate', definition: 'Atordoamento: deixa o inimigo imóvel. O Kill Switch Stun Immunity anula — troque por Knockback, Slow ou Gelo.' },
  { term: 'Root', category: 'Combate', definition: 'Enraizar: prende o inimigo no lugar (mods Suspending/Stopping). Imunidade Slippery anula o efeito.' },
  { term: 'Pull', category: 'Combate', definition: 'Puxão: aproxima inimigos (mods Trapper/Pull). Imunidade Sticky Feet anula — use mobilidade para alcançar.' },
  { term: 'Knockback', category: 'Combate', definition: 'Empurrão: joga inimigos para longe (Hitback/Blastback). Imunidade Big Boned anula — troque por Stun ou Root.' },
  { term: 'Gelo (Chill/Freeze)', category: 'Combate', definition: 'Desacelera ou congela inimigos (mods Freezing/Chilling). Imunidade Chill Immunity anula — use Choque, Stun ou Dano Extra.' },
  { term: 'Troféu 26', category: 'Combate', definition: 'Conquista por vencer o Andar 25 do Ultimate Rampage (F25 concluído libera o F26).' },
  { term: 'Coins', category: 'Economia', definition: 'Moeda principal das masmorras. No UR: 600 no Andar 1, +300 por andar, teto de 7.500 a partir do Andar 24.' },
  { term: 'Gems', category: 'Economia', definition: 'Moeda premium gratuita: +5 por nível (até 500/herói), 25 ao chegar no Andar 20 do UR por semana, e 10–50 por chefe de liga.' },
  { term: 'Estrelas de Buster', category: 'Economia', definition: 'Dropam dos inimigos e enchem a barra do Dungeon Buster. O mod Buster Gen gera estrelas continuamente; o pet Night Wolf coleta sozinho.' },
  { term: 'Midas Touch', category: 'Economia', definition: 'Modificador lendário: +25% de todo o ouro obtido. Não acumula entre armas — use em 1 arma apenas.' },
  { term: 'Brain Trust', category: 'Economia', definition: 'Modificador lendário: +25% de toda a XP obtida. Não acumula entre armas — use em 1 arma e spamme Icewater Caverns 2-2 (Champion League, 1 Floor) para upar rápido.' },
  { term: 'Campanha', category: 'Modos', definition: 'Modo principal Rookie → Champion com 105 masmorras (42 opcionais) e 12 chefes — base para subir do Nível 1 ao 100.' },
  { term: 'The Grindhouse', category: 'Modos', definition: 'Sequência de 16 masmorras de 2 andares para farm: primeiras 8 com 20 tiles (2x maiores) e últimas 8 com 12 tiles (mais rápidas).' },
  { term: 'Ultimate Rampage', category: 'Modos', definition: 'Modo infinito com 10 biomas, kill switches a cada 4 andares, baús de progressão (F3/F7/F11/F15) e Gems semanais no Andar 20.' },
  { term: 'Leagues (Ligas)', category: 'Modos', definition: 'Rookie League e Gladiator League com chefes que rendem de 10 a 50 Gems cada (Proving Grounds 10 → Frostgaard 50).' },
  { term: 'Taverna LFG', category: 'Modos', definition: 'Seção de procura de grupo na aba Comunidade: publique seu andar/objetivo e encontre squad para push, farm ou co-op.' },
  { term: 'Modificador 5★', category: 'Mods & Rolagens', definition: 'Tier máximo dos modificadores padrão (ex.: Speedy +50% Vel, Unyielding +50% Dano). Aparece nos badges das builds oficiais.' },
  { term: 'Modificador Lendário', category: 'Mods & Rolagens', definition: 'Efeito único por arma (ex.: Barrier, Buster Gen, Midas Touch, Stamina). Só rola em armas lendárias — máximo de 1 por arma.' },
  { term: 'Pool legal', category: 'Mods & Rolagens', definition: 'Lista fixa de modificadores que cada subtipo de arma aceita. Rolar fora do pool desperdiça a rolagem — a matriz completa está na aba Arsenal.' },
  { term: 'Rolar (Roll)', category: 'Mods & Rolagens', definition: 'Gastar recursos para reescrever os modificadores de uma arma. Padrão das builds oficiais: 2 mods padrão + 1 lendário por arma.' },
  { term: 'Chest Tiers (Baús)', category: 'Mods & Rolagens', definition: 'Small Item Box, Royal Item Box, Rare Chest e Legendary Chest — do Andar 3 ao 15 do UR. A qualidade sobe com o andar.' },
];

export const GAME_MODES: GameModeInfo[] = [
  {
    id: 'campaign',
    name: 'Campanha (Rookie → Champion)',
    description:
      'Modo história com 105 masmorras, sendo 42 opcionais e 12 lutas de chefe. Ensina as mecânicas e é a principal fonte de XP inicial.',
    whoFor: 'Iniciantes e quem quer completar tudo no seu ritmo',
    rewards: 'Coins, XP, itens de progressão de conta e Gems de chefe (10–50 por mapa)',
  },
  {
    id: 'grindhouse',
    name: 'The Grindhouse',
    description:
      '16 masmorras de 2 andares feitas para farm: as primeiras 8 têm 20 tiles (2x maiores, ótimas para ouro/XP) e as últimas 8 têm 12 tiles (mais rápidas).',
    whoFor: 'Speed farmers e squads que querem Coins/XP por minuto',
    rewards: 'Coins e XP com transições rápidas — rota ideal com Midas Touch + Brain Trust',
  },
  {
    id: 'ultimate-rampage',
    name: 'Ultimate Rampage',
    description:
      'Modo infinito com 10 biomas, andares gerados e Kill Switches a cada 4 andares (F4/F8/F12/F16, máx 4 simultâneos). Andares altos premiam squad coordenado.',
    whoFor: 'Todo mundo — do primeiro push ao F25+ competitivo',
    rewards: 'Baús F3/F7/F11/F15, 25 Gems ao chegar no F21 toda semana, teto de 7.500 Coins/andar no F24+ e Troféu no F25',
  },
  {
    id: 'leagues',
    name: 'Boss Fights & Leagues',
    description:
      'Chefes das ligas Rookie e Gladiator em mapas fixos — de Proving Grounds (Minotaur) a Frostgaard (Frost Troll) e Battleheim.',
    whoFor: 'Quer Gems extras rápidas e pratica de boss solo',
    rewards: '10 a 50 Gems por chefe vencido (Rookie: 10–30; Gladiator: 35–50)',
  },
  {
    id: 'group-modes',
    name: 'Duo / Trio / Squad',
    description:
      'Qualquer modo jogado em grupo de 2 a 4. O jogo escala a dificuldade e os drops: a Royal Item Box rende o dobro com o time junto.',
    whoFor: 'Amigos e squads da Taverna LFG',
    rewards: 'Party Power-Ups exclusivos, cobertura de todas as classes de dano e rotação de Busters em 4',
  },
];

export const GAME_CURRENCIES: GameCurrencyInfo[] = [
  {
    name: 'Coins',
    howToEarn:
      'Derrotando inimigos nas masmorras. No Ultimate Rampage: 600 no Andar 1, +300 por andar, teto de 7.500 a partir do Andar 24.',
    howToSpend:
      'Armas e itens na loja, Royal Item Box (5.000 Coins — rende o dobro em grupo) e consumíveis de run.',
    iconHint: 'Moeda de ouro',
  },
  {
    name: 'Gems',
    howToEarn:
      '+5 por nível ganho (500 por herói até Nv.100), 25 ao alcançar o Andar 21 do UR toda semana (por herói), 10–50 por chefe de liga e recompensas de progressão.',
    howToSpend:
      'Retrain de atributos (20), pets (Night Wolf 750, War Rhino 1.250), slots de Storage e aceleração de progressão.',
    iconHint: 'Gema roxa',
  },
  {
    name: 'Estrelas de Buster',
    howToEarn:
      'Dropam de inimigos derrotados; o modificador Buster Gen gera estrelas continuamente e o pet Night Wolf coleta automaticamente.',
    howToSpend:
      'Enchem a barra do Dungeon Buster — o ataque especial de área que decide ondas difíceis e chefes.',
    iconHint: 'Estrela dourada',
  },
];

export const WEEKLY_ROUTINE: RoutineTask[] = [
  {
    id: 'shop-daily',
    label: 'Checar a Loja Diária',
    detail: 'A loja vira às 09:00 UTC — aproveite poções e Power-Ups baratos antes do reset.',
    cadence: 'Diária',
  },
  {
    id: 'ur-floor-20',
    label: 'UR: alcançar o Andar 20 (chegar ao 21)',
    detail: 'Rende 25 Gems por herói por semana — a fonte de Gems mais importante do jogo.',
    cadence: 'Semanal',
  },
  {
    id: 'ur-bonus-chests',
    label: 'UR: coletar os baús de progressão',
    detail: 'Andar 3 = Small Item Box • 7 = Royal Item Box • 11 = Rare Chest • 15 = Legendary Chest.',
    cadence: 'Por run',
  },
  {
    id: 'boss-gems',
    label: 'Derrotar chefes de liga',
    detail: 'Rookie: 10–30 Gems (Proving Grounds → Twisted Jungle) • Gladiator: 35–50 (Prisoner\'s Keep → Frostgaard).',
    cadence: 'Por run',
  },
  {
    id: 'group-push',
    label: 'Agendar push em squad',
    detail: 'Marque andares altos na Taverna LFG (aba Comunidade) — squad full é o mais eficiente para F20+.',
    cadence: 'Semanal',
  },
  {
    id: 'midas-brain-trust',
    label: 'Manter Midas Touch + Brain Trust equipados',
    detail: '+25% ouro e +25% XP em armas secundárias — não acumulam, então 1 arma para cada bônus.',
    cadence: 'Contínuo',
  },
  {
    id: 'defense-cap-check',
    label: 'Revisar o Defense Cap',
    detail: 'Nunca passe de 75% (Steam 1.0) — use o simulador da aba Heróis antes de pontuar em Ultimate Defense.',
    cadence: 'Contínuo',
  },
  {
    id: 'legal-mods-roll',
    label: 'Rolar mods só no pool legal',
    detail: '2 mods padrão + 1 lendário por arma, sempre na lista que o subtipo aceita (aba Arsenal).',
    cadence: 'Contínuo',
  },
  {
    id: 'retrain-plan',
    label: 'Planejar Retrain com calma',
    detail: '20 Gems por reset — faça só quando a build estiver definitiva, nunca no meio do rush de nível.',
    cadence: 'Contínuo',
  },
  {
    id: 'ascension-check',
    label: 'Avaliar Ascensão no Nível 100',
    detail: 'Cada tier dá +10 Training Points e +1 Storage (máx 10x = 300 pts, Nv.150). Ascenda com a build fechada.',
    cadence: 'Contínuo',
  },
];

export const STARTER_FAQ: FaqItem[] = [
  {
    q: 'Qual é o melhor herói para começar?',
    a: 'Berserker (maior HP do jogo + Berserk que impede a morte) para aprender com folga, ou Vampire Hunter se quiser limpar Ultimate Rampage solo desde cedo.',
  },
  {
    q: 'Como ganho Gems rápido?',
    a: 'Alcançar o Andar 21 do Ultimate Rampage toda semana dá 25 Gems por herói; +5 por nível (500 por herói até Nv.100) e 10–50 por chefe de liga completam a conta.',
  },
  {
    q: 'Por que meus pontos de treino pararam de subir?',
    a: 'O total é fixo: 200 pts no Nível 100 base e 300 com Ascensão 10x, com teto de 75 por stat. Resetar com Retrain não cria pontos novos — só redistribui.',
  },
  {
    q: 'O que é overcap e por que devo evitar?',
    a: 'É pontuar além do Defense Cap (75% Steam / 50% Clássico). Cada ponto acima do cap é desperdiçado — use o simulador da aba Heróis para encaixar exatamente no limite.',
  },
  {
    q: 'Meu dano caiu nos andares altos. O que houve?',
    a: 'Provavelmente um Kill Switch de resistência (Iron Armor, Quick Reflexes ou Arcane Resistance). Troque a classe de dano ou use a composição que cobre Melee + Shooting + Magic (aba Squad).',
  },
  {
    q: 'Os modificadores que estou rolando estão certos?',
    a: 'Cada subtipo de arma aceita uma lista fixa. Rolar fora do pool é recurso perdido — confira a matriz completa na aba Arsenal antes de gastar.',
  },
  {
    q: 'Quando devo fazer a Ascensão?',
    a: 'No Nível 100 com a build definitiva. Cada ascensão reseta o nível, dá +10 Training Points iniciais e +1 slot de Storage — máximo de 10 vezes (300 pts, Nv.150).',
  },
  {
    q: 'Como entro em grupo para jogar?',
    a: 'Na aba Comunidade, a Taverna LFG permite publicar seu andar e objetivo, e há links para os canais oficiais da comunidade.',
  },
  {
    q: 'Preciso pagar para progredir?',
    a: 'Não. Tudo que importa — Gems, pets, Ascensão e builds meta — é obtido jogando: +5 Gems por nível, 25/semana no F20 e Gems de chefes.',
  },
  {
    q: 'Qual a diferença entre Speed Farm, Boss DPS e Ultimate Rampage?',
    a: 'Speed Farm otimiza coins/XP por minuto (Grindhouse), Boss DPS foca dano em chefe com cobertura de resistências, e Ultimate Rampage é o modo infinito de push com Gems semanais.',
  },
];
