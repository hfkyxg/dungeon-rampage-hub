'use client';

import { useEffect, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { HEROES, type HeroId } from '@/data/heroes';
import { HERO_META_COMBOS } from '@/data/metaGuides';
import { PETS, PET_MECHANICS } from '@/data/pets';
import { GameAssetImage } from '@/components/GameAssetImage';

function renderStars(count: number) {
  return '★'.repeat(count) + '☆'.repeat(5 - count);
}

interface PetCompendiumProps {
  equippedPetId: string;
  onEquipPet: (id: string) => void;
  activeLevel: number;
  activeHeroId: HeroId;
}

export function PetCompendium({ equippedPetId, onEquipPet, activeLevel, activeHeroId }: PetCompendiumProps) {
  const [weaponLevel, setWeaponLevel] = useState(activeLevel);
  useEffect(() => {
    setWeaponLevel(activeLevel);
  }, [activeLevel]);
  const beastMasterBonus = Math.round(10 + weaponLevel * 0.9);
  const animalFuryBonus = Math.round(20 + weaponLevel * 1.8);
  const equippedPet = PETS.find((p) => p.id === equippedPetId) ?? PETS[0];
  const activeHero = HEROES.find((h) => h.id === activeHeroId) ?? HEROES[0];
  const recommendedPetId = HERO_META_COMBOS[activeHeroId]?.bestPetId;

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
        <div>
          <h2 className="text-lg font-bold text-white">Compêndio de Pets & Companheiros</h2>
          <p className="text-xs text-zinc-400">
            {PET_MECHANICS.equipRule} • Ressuscita automaticamente após{' '}
            <strong className="text-emerald-300">{PET_MECHANICS.reviveSeconds}s</strong>.
          </p>
        </div>

        <div className="flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2 text-xs">
          <div className="flex items-center gap-2.5 border-r border-zinc-800 pr-3">
            <GameAssetImage
              src={equippedPet.imageUrl}
              alt={equippedPet.name}
              fallbackLabel={equippedPet.name}
              className="h-10 w-10 rounded-lg border border-purple-500/40 bg-zinc-900 object-contain p-0.5"
            />
            <div>
              <div className="text-[10px] uppercase text-purple-300">Equipado</div>
              <div className="font-bold text-white">{equippedPet.name}</div>
            </div>
          </div>
          <div>
            <div className="text-zinc-400">Simular Arma Nível {weaponLevel}</div>
            <input
              type="range"
              min={1}
              max={150}
              value={weaponLevel}
              onChange={(e) => setWeaponLevel(Number(e.target.value))}
              className="w-32 accent-purple-500"
            />
          </div>
          <div className="border-l border-zinc-800 pl-3">
            <div className="text-purple-300">Beast Master: +{beastMasterBonus} HP</div>
            <div className="text-amber-300">Animal Fury: +{animalFuryBonus} Dano</div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PETS.map((pet) => {
          const isEquipped = pet.id === equippedPetId;
          const isBestForActive = pet.id === recommendedPetId;
          return (
          <div
            key={pet.id}
            onClick={() => onEquipPet(pet.id)}
            className={`cursor-pointer rounded-2xl border bg-zinc-900/70 p-4 transition hover:-translate-y-0.5 hover:border-purple-500/60 ${
              isEquipped
                ? 'border-purple-500 ring-1 ring-purple-500/40'
                : isBestForActive
                  ? 'border-emerald-500/60 ring-1 ring-emerald-500/30'
                  : pet.isLimited
                    ? 'border-amber-500/40'
                    : 'border-zinc-800'
            }`}
          >
            {isBestForActive && (
              <div className="mb-2 inline-block rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                ★ Melhor Pet para {activeHero.name}
              </div>
            )}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <GameAssetImage
                  src={pet.imageUrl}
                  alt={pet.name}
                  fallbackLabel={pet.name}
                  className="h-12 w-12 rounded-xl border border-zinc-700 bg-zinc-950 object-contain p-1"
                />
                <div>
                  <h3 className="text-base font-bold text-white">{pet.name}</h3>
                  <span className="text-xs text-zinc-400">{pet.type}</span>
                </div>
              </div>
              <span className="rounded-lg border border-zinc-700 bg-zinc-950 px-2 py-1 text-[11px] font-semibold text-amber-300">
                {pet.shopPrice}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl border border-zinc-800 bg-zinc-950/70 p-2 text-[11px]">
              <div>
                <div className="text-zinc-500">Poder</div>
                <div className="text-amber-400">{renderStars(pet.powerStars)}</div>
              </div>
              <div>
                <div className="text-zinc-500">Defesa</div>
                <div className="text-sky-400">{renderStars(pet.defenseStars)}</div>
              </div>
              <div>
                <div className="text-zinc-500">Velocidade</div>
                <div className="text-emerald-400">{renderStars(pet.speedStars)}</div>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-zinc-300">{pet.ability}</p>

            <div className="mt-2.5 flex flex-wrap gap-1">
              {pet.bestForHeroes.map((heroName) => (
                <span
                  key={heroName}
                  className={`rounded-md border px-1.5 py-0.5 text-[10px] font-medium ${
                    heroName === activeHero.name
                      ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400'
                  }`}
                >
                  {heroName}
                </span>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-400">
              <span className="inline-flex items-center gap-1">
                <RotateCw className="h-3 w-3 text-emerald-400" /> Revive 60s
              </span>
              <span className={`font-semibold ${isEquipped ? 'text-purple-300' : 'text-zinc-400'}`}>
                {isEquipped ? '✓ Equipado' : 'Clique para equipar'}
              </span>
            </div>
          </div>
          );
        })}
      </div>
    </section>
  );
}
