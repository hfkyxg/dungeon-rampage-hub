import { STANDARD_MODIFIERS, type StandardModifier } from './weapons';

/**
 * Matriz oficial de modificadores padrão por arma/subtipo (Wiki Miraheze).
 * Cada entrada lista os TIPOS de modificador que a arma pode roletar,
 * representados pelo rótulo do tier 5★ correspondente ao tipo.
 *
 * Fontes: páginas "Modifiers" de cada subtipo em dungeonrampage.miraheze.org.
 * Modificadores unreleased (Charge-Reduc, Buff-Grant-Duration) não entram.
 */
export const LEGAL_MODS_BY_WEAPON: Record<string, string[]> = {
  Wrath: ['Devastating', 'Speedy', 'Ergonomic', "Mammoth's", 'Blastback', 'Unyielding', 'Brilliant'],
  Stardestroyer: ['Devastating', 'Speedy', 'Ergonomic', "Mammoth's", 'Blastback', 'Unyielding', 'Brilliant'],
  "Robert's Hammer": ['Devastating', 'Ergonomic', "Mammoth's", 'Blastback', 'Unyielding', 'Brilliant'],
  "Odin's Fist": ['Devastating', 'Ergonomic', "Mammoth's", 'Blastback', 'Unyielding', 'Brilliant'],
  'Champions Boomerang Legendary': ['Freezing', 'Trapper', "Mammoth's", 'Speedy', 'Ergonomic', 'Unyielding', 'Dire', 'Toxic', 'Blazing'],
  'Rogue Planet': ['Devastating', 'Blastback', 'Ergonomic', "Mammoth's", 'Unyielding', 'Impeding'],
  Tabarzin: ['Unyielding', 'Speedy', 'Dire', 'Monstrous', 'Brilliant'],
  "Olaf's Justice": ['Unyielding', 'Speedy', 'Dire', 'Monstrous', 'Brilliant'],
  'War Scythe': ['Unyielding', 'Speedy', 'Dire', 'Monstrous', 'Blastback', 'Brilliant'],
  "Artemis' Bow": ['Uber-Piercing', 'Unyielding', 'Dire', 'Monstrous', 'Speedy', 'Toxic', 'Brilliant'],
  'True Shot': ['Unyielding', 'Dire', 'Monstrous', 'Speedy', 'Toxic', 'Brilliant'],
  'Onyx Bow': ['Plethora', 'Unyielding', 'Dire', 'Monstrous', 'Speedy', 'Swift', 'Toxic', 'Brilliant'],
  'Claidheamh Mor': ['Speedy', 'Unyielding', 'Dire', 'Monstrous', 'Brilliant', 'Muzzling', 'Toxic'],
  'Forbidden Healing Scroll Legendary': ['Ergonomic', 'Brilliant', "Mammoth's", 'Unyielding', 'Dire', 'Monstrous'],
  'Forbidden Speed Boost Scroll Legendary': ['Ergonomic', 'Brilliant', "Mammoth's"],
  'Forbidden Magic Snare Scroll legendary': ['Ergonomic', 'Suspending', 'Impeding', 'Muzzling', 'Blastback', 'Toxic'],
  'Electromancer Staff': ['Uber-Piercing', 'Plethora', 'Speedy', 'Unyielding', 'Dire', 'Monstrous', 'Brilliant'],
  'Warlock Staff': ['Uber-Piercing', 'Speedy', 'Unyielding', 'Dire', 'Monstrous', 'Brilliant'],
  'Polaris Staff': ['Uber-Piercing', 'Speedy', 'Unyielding', 'Dire', 'Monstrous', 'Brilliant'],
  'The Bolt-onomicon': ['Uber-Chaining', 'Blasting', 'Ergonomic', 'Unyielding', 'Dire', 'Monstrous', 'Brilliant'],
  "'Thunderstorms & You' by Nikola Tesla": ['Blasting', 'Ergonomic', 'Unyielding', 'Dire', 'Monstrous', 'Brilliant'],
  'The Eviscerator': ['Sous', "Epicure's", 'Speedy', 'Unyielding', 'Dire', 'Monstrous', 'Blazing', 'Toxic', 'Brilliant'],
  'Dragon Dicer': ['Sous', "Epicure's", 'Speedy', 'Unyielding', 'Dire', 'Monstrous', 'Blazing', 'Toxic', 'Brilliant'],
  "Porky's Revenge": ['Sous', "Epicure's", 'Speedy', 'Unyielding', 'Dire', 'Monstrous', 'Blazing', 'Toxic', 'Brilliant'],
  'Hot Rod Fryer Legendary': ['Devastating', 'Ergonomic', "Mammoth's", 'Blastback', 'Freezing', 'Blasting', 'Sous', "Epicure's", 'Brilliant'],
  'Frying Pan Legendary': ['Unyielding', 'Dire', 'Monstrous', 'Speedy', 'Blazing', 'Toxic', 'Brilliant'],
  "Gordo's Pan": ['Ergonomic', 'Blastback', "Mammoth's", 'Impeding', 'Suspending', 'Sous', "Epicure's", 'Brilliant'],
  'Power-Up Master Chef Pot Legendary': ['Ergonomic', 'Brilliant', 'Speedy'],
  'Master Chef Pot Legendary': ['Ergonomic', 'Brilliant', 'Speedy'],
  'Iron Rain': ['Uber-Piercing', 'Unyielding', 'Dire', 'Monstrous', 'Toxic', 'Brilliant'],
  'Twin Executioners': ['Unyielding', 'Uber-Piercing', 'Speedy', 'Dire', 'Monstrous', 'Blazing', 'Toxic', 'Brilliant'],
  'Blitz Crossbows': ['Unyielding', 'Uber-Piercing', 'Speedy', 'Dire', 'Monstrous', 'Blazing', 'Toxic', 'Brilliant'],
  'The Needler': ['Unyielding', 'Uber-Piercing', 'Speedy', 'Dire', 'Monstrous', 'Blazing', 'Toxic', 'Brilliant'],
  'Apex Crossbows': ['Unyielding', 'Blazing', 'Toxic', 'Dire', 'Monstrous', 'Speedy', 'Brilliant'],
  'Nasal Buster Garlic Legendary': ['Ergonomic', "Mammoth's", 'Brilliant', 'Blasting', 'Freezing', 'Blastback', 'Suspending', 'Impeding'],
  'Napalm Mines Legendary': ['Unyielding', 'Ergonomic', "Mammoth's", 'Brilliant', 'Blazing', 'Blasting', 'Trapper', 'Blastback', 'Dire', 'Monstrous'],
  'Monster Hotel Legendary': ['Ergonomic', 'Suspending', 'Unyielding', "Mammoth's", 'Brilliant', 'Trapper', 'Impeding', 'Toxic'],
  Muramasa: ['Unyielding', "Mammoth's", 'Speedy', 'Dire', 'Monstrous', 'Blastback', 'Blazing', 'Toxic', 'Brilliant'],
  Kusanagi: ['Speedy', 'Dire', 'Monstrous', 'Unyielding', 'Toxic', 'Impeding', 'Brilliant'],
  Shichiseiken: ['Unyielding', 'Monstrous', 'Dire', 'Speedy', 'Suspending', 'Toxic', 'Brilliant'],
  "Death's Stars": ['Speedy', 'Toxic', 'Unyielding', 'Dire', 'Monstrous', 'Brilliant'],
  'Drake Glove': ['Uber-Piercing', 'Unyielding', 'Blazing', 'Speedy', 'Dire', 'Monstrous', 'Blastback', 'Brilliant'],
  'Dragon Glove': ['Plethora', 'Blazing', 'Uber-Piercing', 'Unyielding', 'Speedy', 'Dire', 'Monstrous', 'Blastback', 'Brilliant'],
  'Inferno Staff': ['Unyielding', 'Speedy', 'Blazing', 'Dire', 'Monstrous', 'Brilliant'],
  Apophis: ['Devastating', 'Ergonomic', 'Blazing', 'Unyielding', 'Blastback', 'Brilliant', 'Impeding'],
  'Ignis Impulsio Rune': ['Ergonomic', "Mammoth's", 'Devastating', 'Unyielding', 'Blazing', 'Dire', 'Brilliant'],
  'Ignis Ictus Rune': ['Ergonomic', 'Blazing', 'Devastating', 'Unyielding', 'Dire', 'Brilliant'],
  'Ignis Moirus Rune': ['Blazing', 'Brilliant', 'Unyielding', 'Dire', 'Monstrous'],
  'Spear of the Heavens': ['Speedy', 'Unyielding', 'Dire', 'Monstrous'],
  Gungnir: ['Speedy', 'Unyielding', 'Dire', 'Monstrous'],
  'Legendary Snare Spear': ['Uber-Piercing', 'Brilliant', 'Unyielding', 'Plethora'],
  'Legendary Strike Spear': ['Uber-Piercing', 'Unyielding', 'Dire', 'Monstrous', 'Blastback', 'Brilliant'],
  "Gunnar's Atgeir": ['Unyielding', 'Speedy', 'Dire', 'Monstrous', 'Blastback'],
  'Moon Blade': ['Unyielding', 'Speedy', 'Dire', 'Monstrous', 'Blastback'],
  "Tch'lok'vuu Lorx'nar's Scale": ['Ergonomic', 'Brilliant', "Mammoth's", 'Unyielding', 'Dire', 'Monstrous'],
  "S'nar'ga'bleth Fler'darg's Claw": ['Ergonomic', 'Brilliant', "Mammoth's", 'Unyielding', 'Dire', 'Monstrous'],
};

/** Rótulos de tipo legais para a arma (vazio se a arma não está na matriz). */
export function getLegalModifierLabels(weaponName: string): string[] {
  return LEGAL_MODS_BY_WEAPON[weaponName] ?? [];
}

/**
 * Modificadores padrão que a arma pode roletar, resolvendo os rótulos da matriz
 * contra os tiers de STANDARD_MODIFIERS. Fallback para todos quando a arma
 * não possui entrada ou nenhum rótulo resolve (mantém o simulador funcional).
 */
export function getLegalStandardModifiers(weaponName: string): StandardModifier[] {
  const labels = getLegalModifierLabels(weaponName);
  if (labels.length === 0) return STANDARD_MODIFIERS;
  const labelSet = new Set(labels);
  const legal = STANDARD_MODIFIERS.filter((mod) => mod.tiers.some((t) => labelSet.has(t.label)));
  return legal.length > 0 ? legal : STANDARD_MODIFIERS;
}

/** True se o modificador padrão (por id) é roletável na arma. */
export function isStandardModLegalForWeapon(weaponName: string, modifierId: number): boolean {
  return getLegalStandardModifiers(weaponName).some((mod) => mod.id === modifierId);
}
