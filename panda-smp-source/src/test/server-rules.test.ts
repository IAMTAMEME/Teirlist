import { describe, expect, it } from 'vitest';
import { policy } from '../lib/server-rules';
describe('Uploaded server policies', () => {
 it('caps base players at 4', () => expect(policy.maxBasePlayers).toBe(4));
 it('caps each fight side at 5', () => expect(policy.maxFightPlayers).toBe(5));
 it('allows outnumbering by only one', () => expect(policy.maxOutnumber).toBe(1));
 it('bans loopholing for 3 days', () => expect(policy.loopholingBanDays).toBe(3));
 it('protects 100 blocks around spawn from traps', () => expect(policy.spawnTrapRadius).toBe(100));
 it('sets Density to 3', () => expect(policy.maceDensity).toBe(3));
 it('sets Breach to 2', () => expect(policy.maceBreach).toBe(2));
 it('sets Wind Burst to 1', () => expect(policy.maceWindBurst).toBe(1));
 const denied = ['nakedInterference', 'independentThirdParties', 'dangerLogging', 'combatLogging', 'combatWarping', 'fightTeleporting', 'tpaTraps', 'spawnPushing', 'spawnGriefing', 'f3A', 'netheriteArmor', 'punchBows', 'endCrystals', 'respawnAnchors', 'surfaceRaiding'] as const;
 for (const key of denied) it(`prohibits ${key}`, () => expect(policy[key]).toBe(false));
 const enabled = ['deadPlayersStillCount', 'netherLocatorBar', 'netheriteToolsOnly', 'carts', 'traps', 'spearMacing', 'lunge', 'surfaceStealing', 'undergroundDestruction'] as const;
 for (const key of enabled) it(`requires or permits ${key}`, () => expect(policy[key]).toBe(true));
});
