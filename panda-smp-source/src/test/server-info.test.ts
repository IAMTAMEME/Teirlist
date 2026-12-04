import { describe, expect, it } from 'vitest';
import { ranks, serverInfo } from '../lib/server-info';
describe('Provided server rules', () => {
  it('limits homes to 3', () => expect(serverInfo.maxHomes).toBe(3));
  it('requires standing still for 3 seconds', () => expect(serverInfo.teleportWaitSeconds).toBe(3));
  it('blocks teleporting for 15 seconds after PvP', () => expect(serverInfo.combatTeleportCooldownSeconds).toBe(15));
  it('upgrades a rank every 2 player kills', () => expect(serverInfo.killsPerRank).toBe(2));
  it('preserves the supplied rank order', () => expect(ranks.map(r => [r.letter, r.name])).toEqual([['F', 'Bronze'], ['D', 'Copper'], ['B', 'Silver'], ['C', 'Gold'], ['A', 'Diamond'], ['S', 'Ruby']]));
  it('limits teams to 4 members', () => expect(serverInfo.maxTeamMembers).toBe(4));
  it('limits teams to 2 allies', () => expect(serverInfo.maxTeamAllies).toBe(2));
  it('clears dropped items and hostile mobs every 15 minutes', () => expect(serverInfo.clearLagMinutes).toBe(15));
  it('sets the overworld to 5000 square', () => expect(serverInfo.overworldSize).toBe(5000));
  it('sets the nether to 2000 square', () => expect(serverInfo.netherSize).toBe(2000));
  it('uses the supplied server address', () => expect(serverInfo.ip).toBe('panda.kixa.host'));
  it('uses the supplied Discord invite', () => expect(serverInfo.discord).toBe('https://discord.gg/bXgJXVYXCa'));
});
