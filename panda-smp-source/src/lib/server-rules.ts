import { serverInfo } from './server-info';
export const policy = {
 maxBasePlayers: 4, maxFightPlayers: 5, maxOutnumber: 1, loopholingBanDays: 3, spawnTrapRadius: 100,
 maceDensity: 3, maceBreach: 2, maceWindBurst: 1,
 nakedInterference: false, independentThirdParties: false, deadPlayersStillCount: true,
 dangerLogging: false, combatLogging: false, combatWarping: false, fightTeleporting: false,
 tpaTraps: false, spawnPushing: false, spawnGriefing: false, netherLocatorBar: true, f3A: false,
 netheriteToolsOnly: true, netheriteArmor: false, carts: true, traps: true, punchBows: false,
 endCrystals: false, respawnAnchors: false, spearMacing: true, lunge: true,
 surfaceRaiding: false, surfaceStealing: true, undergroundDestruction: true,
} as const;
export const ruleGroups = [
 { title: 'TEAM, FIGHT & GANKING', rules: [
  ['No naked interfering', 'Naked players are not allowed to interfere in fights.'],
  ['5v5 only', `Each side is limited to ${policy.maxFightPlayers} players, including all participating teammates and allies. Other players must not interfere; independent third-party fights are not allowed.`],
  ['Team & base limits', `Teams may have a maximum of ${serverInfo.maxTeamMembers} members. No more than ${policy.maxBasePlayers} players may be at your base.`],
  ['Alliances allowed', 'Allies count toward your fight-side limit. 2 teammates + 3 allies = 5 (allowed). 2 teammates + 4 allies = 6 (not allowed).'],
  ['No loopholing', `Attempting to bypass these rules results in a ${policy.loopholingBanDays}-day ban.`],
  ['Maximum outnumber: +1', `A side can only be outnumbered by ${policy.maxOutnumber} player. Allowed: 1v2, 2v3, 3v4. Not allowed: 1v3, 2v4, 3v5. Attacking or assisting a side in any way counts toward ganking.`],
  ["Deaths don't reset counts", 'Players who die still count toward their original side. A 2v3 stays a 2v3 after a death. Replacing the dead player makes it 2v4, which counts as ganking.'],
 ] },
 { title: 'COMBAT', rules: [
  ['No danger logging', 'Do not log out to avoid danger.'],
  ['No combat logging', 'Do not log out during combat.'],
  ['No warping', 'Do not warp to escape combat or avoid consequences.'],
  ['No teleport abuse', 'Do not teleport teammates into or out of fights.'],
 ] },
 { title: 'WORLD & SPAWN', rules: [
  ['World borders', `Overworld: ${serverInfo.overworldSize.toLocaleString('en-US')} × ${serverInfo.overworldSize.toLocaleString('en-US')}. Nether: ${serverInfo.netherSize.toLocaleString('en-US')} × ${serverInfo.netherSize.toLocaleString('en-US')}.`],
  ['No TPA traps', 'Using teleport requests to trap players is prohibited.'],
  ['Spawn protection', `No traps within a ${policy.spawnTrapRadius}-block radius of spawn.`],
  ['No spawn pushing', 'Do not push players out of spawn in any way.'],
  ['No spawn griefing', 'Do not grief or damage the spawn area.'],
  ['Nether locator bar', 'The Nether locator bar is enabled.'],
  ['No F3 + A', 'Using F3 + A is prohibited.'],
 ] },
 { title: 'TOOLS & EQUIPMENT', rules: [
  ['Tools & armor', 'Only netherite tools are allowed. Netherite armor is not allowed.'],
  ['Carts & traps', 'Carts and traps are allowed. Spawn-protection and no-TPA-trap rules still apply.'],
  ['Prohibited weapons', 'Punch bows, end crystals, and respawn anchors are not allowed.'],
  ['Mace enchantments', `Density ${policy.maceDensity}, Breach ${policy.maceBreach}, and Wind Burst ${policy.maceWindBurst}.`],
  ['Spear macing & Lunge', 'Spear macing and the Lunge enchantment are allowed.'],
 ] },
 { title: 'BASES', rules: [
  ['Surface bases', 'Raiding surface bases is not allowed. Stealing is allowed.'],
  ['Underground bases', 'Anything is allowed, including raiding and complete destruction.'],
 ] },
];
