export const serverInfo = {
  ip: 'panda.kixa.host',
  discord: 'https://discord.gg/bXgJXVYXCa',
  maxHomes: 3,
  teleportWaitSeconds: 3,
  combatTeleportCooldownSeconds: 15,
  killsPerRank: 2,
  maxTeamMembers: 4,
  maxTeamAllies: 2,
  clearLagMinutes: 15,
  overworldSize: 5000,
  netherSize: 2000,
} as const;
export const ranks = [
  { letter: 'F', name: 'Bronze', tone: 'bronze' },
  { letter: 'D', name: 'Copper', tone: 'copper' },
  { letter: 'B', name: 'Silver', tone: 'silver' },
  { letter: 'C', name: 'Gold', tone: 'gold' },
  { letter: 'A', name: 'Diamond', tone: 'diamond' },
  { letter: 'S', name: 'Ruby', tone: 'ruby' },
] as const;
export const teleportCommands = [
  ['/spawn', 'Teleport to spawn.'],
  ['/tpa <player>', 'Request to teleport to a player.'],
  ['/tpahere <player>', 'Request a player to teleport to you.'],
  ['/tpaccept', 'Accept a teleport request.'],
  ['/tpdeny', 'Deny a teleport request.'],
  ['/tpcancel', 'Cancel a teleport request.'],
  ['/tpatoggle', 'Toggle teleport requests.'],
  ['/sethome <name>', 'Set a home.'],
  ['/home <name>', 'Teleport to a home.'],
  ['/delhome <name>', 'Delete a home.'],
  ['/homes', 'View your homes.'],
];
export const teamCommands = [
  ['/team create <name>', 'Create a team (leader only).'],
  ['/team invite <player>', 'Invite a player (leader or co-leader).'],
  ['/team accept', 'Accept a team invitation.'],
  ['/team deny', 'Deny a team invitation.'],
  ['/team', 'Open the Team Menu.'],
  ['/tc', 'Toggle team chat.'],
  ['/tc <message>', 'Send a team message.'],
];
