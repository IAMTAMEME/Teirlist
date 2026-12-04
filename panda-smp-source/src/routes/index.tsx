import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Axe, Check, Clock3, Copy, Globe2, Heart, Home, Leaf, Menu, MessageCircle, Pickaxe, Shield, ShieldCheck, Skull, Sparkles, Swords, Trophy, Users, X, Zap, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/panda-smp-logo.webp.asset.json';
import { ruleGroups } from '@/lib/server-rules';
import { ranks, serverInfo, teamCommands, teleportCommands } from '@/lib/server-info';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'PANDA SMP — Your Next Minecraft Adventure' },
    { name: 'description', content: 'Join PANDA SMP: Minecraft survival, Strength SMP, ranked PvP, custom teams, and a welcoming community. Play at panda.kixa.host.' },
    { property: 'og:title', content: 'PANDA SMP — Your Next Minecraft Adventure' },
    { property: 'og:description', content: 'Build your empire, climb the ranks, and find your people. Join the PANDA SMP Minecraft community.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});
const navigation = [['Home', 'home'], ['Features', 'features'], ['Commands', 'commands'], ['Ranks', 'ranks'], ['Teams', 'teams'], ['Rules', 'rules'], ['Join Us', 'join']];
const features: { title: string; description: string; icon: LucideIcon }[] = [
  { title: 'Strength + Ranked SMP', description: 'Survival with a competitive edge. Take on other players and make your way through the ranks.', icon: Swords },
  { title: 'Helpful Staff Team', description: 'Good people behind a great server. Our staff are here to keep your adventure running smoothly.', icon: ShieldCheck },
  { title: 'Active Community', description: 'A place to build, explore, and belong. Meet your next teammate and make memories together.', icon: Heart },
  { title: 'Custom Teams', description: 'Find your people. Create a team, form alliances, and take on the world together.', icon: Users },
  { title: 'No Lag', description: 'Less waiting, more playing. Enjoy a smooth survival experience from your first block to your next battle.', icon: Zap },
  { title: 'Daily Events', description: 'Something to look forward to. Join community events and bring a little competition to your day.', icon: Trophy },
];
function Brand() { return <span className="brand"><img className="brand-logo" src={logo.url} alt="" width={44} height={44} /><span>PANDA <span>SMP</span></span></span>; }
function DiscordButton({ compact = false }: { compact?: boolean }) { return <Button asChild className={compact ? 'nav-join' : 'join-button'}><a href={serverInfo.discord} target="_blank" rel="noopener noreferrer"><MessageCircle />{compact ? 'JOIN DISCORD' : 'JOIN OUR DISCORD'}<ArrowUpRight /></a></Button>; }
function Heading({ eyebrow, title, accent, description }: { eyebrow: string; title: string; accent: string; description: string }) { return <div className="section-heading"><span className="eyebrow"><Leaf size={13} />{eyebrow}</span><h2>{title} <span>{accent}</span></h2><p>{description}</p></div>; }
function Commands({ items }: { items: string[][] }) { return <div className="command-list">{items.map(([command, description]) => <div className="command-row" key={command}><code>{command}</code><span>{description}</span></div>)}</div>; }
function FeatureCard({ title, description, icon: Icon, children }: { title: string; description: string; icon: LucideIcon; children?: React.ReactNode }) { return <article className="feature-card reveal"><div className="feature-icon"><Icon size={22} /></div><h3>{title}</h3><p>{description}</p>{children}</article>; }
function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [notification, setNotification] = useState('');
  useEffect(() => {
    if (!notification) return;
    const timer = window.setTimeout(() => setNotification(''), 3000);
    return () => window.clearTimeout(timer);
  }, [notification]);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => { for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id); }, { rootMargin: '-20% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  async function copyIp() {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(serverInfo.ip);
      else { const input = document.createElement('textarea'); input.value = serverInfo.ip; document.body.appendChild(input); input.select(); const copied = document.execCommand('copy'); input.remove(); if (!copied) throw new Error('Copy unavailable'); }
      setNotification('IP Copied!');
    } catch { setNotification('Copy unavailable — panda.kixa.host'); }
  }
  const copyButton = <Button variant="outline" className="copy-button" onClick={copyIp}><Copy />COPY SERVER IP</Button>;
  return <>
    <header className="site-nav"><div className="nav-inner"><a href="#home" aria-label="PANDA SMP home"><Brand /></a><nav aria-label="Main navigation" className={`nav-links ${menuOpen ? 'menu-open' : ''}`}>{navigation.map(([label, id]) => <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} onClick={() => setMenuOpen(false)}>{label}</a>)}<span className="md:hidden"><DiscordButton compact /></span></nav><div className="hidden md:block"><DiscordButton compact /></div><Button variant="ghost" size="icon" className="mobile-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button></div></header>
    <main>
      <section className="hero" id="home"><div className="particles" aria-hidden="true"><i /><i /><i /><i /></div><div className="hero-content"><img className="hero-logo" src={logo.url} alt="PANDA SMP logo" width={256} height={256} fetchPriority="high" /><span className="eyebrow"><Sparkles size={13} />YOUR NEXT CHAPTER STARTS HERE</span><h1 className="sr-only">PANDA SMP</h1><p className="hero-tagline">Not Just Another SMP.<br className="sm:hidden" /> Your Next Adventure.</p><p className="hero-description">Experience a new generation of Minecraft survival with Strength SMP, Ranked progression, custom features, competitive PvP, and an amazing community.</p><div className="hero-actions"><DiscordButton />{copyButton}</div><p className="server-address">SERVER IP <code>{serverInfo.ip}</code></p></div><a className="hero-bottom" href="#features">EXPLORE THE WORLD<ArrowDown size={17} /></a></section>
      <section className="section" id="features"><div className="section-inner"><Heading eyebrow="A DIFFERENT KIND OF SURVIVAL" title="BUILT FOR" accent="YOUR ADVENTURE." description="More than a world of blocks. A world of possibilities, rivalries, and people worth playing with." /><div className="feature-grid">{features.map(({ icon: Icon, title, description }, index) => <article key={title} className="feature-card reveal"><span className="feature-number">0{index + 1}</span><div className="feature-icon"><Icon size={22} /></div><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
      <section className="section alt-section" id="commands"><div className="section-inner"><Heading eyebrow="LESS WALKING. MORE EXPLORING." title="MAKE YOURSELF" accent="AT HOME." description="From your first visit to spawn to your favorite hidden base. Keep these commands close." /><Commands items={teleportCommands} /><div className="info-strip"><span><Home /><strong>{serverInfo.maxHomes} homes</strong> maximum</span><span><Clock3 />Stand still for <strong>{serverInfo.teleportWaitSeconds} seconds</strong></span><span><Swords />No teleports for <strong>{serverInfo.combatTeleportCooldownSeconds}s after PvP</strong></span></div></div></section>
      <section className="section" id="custom-features"><div className="section-inner"><Heading eyebrow="SMALL DETAILS. BIG DIFFERENCE." title="SURVIVAL," accent="UPGRADED." description="Thoughtful custom features that keep the Minecraft you love, with a little more possibility." /><div className="custom-grid"><FeatureCard icon={Pickaxe} title="VEIN MINER" description="Sneak and mine an ore with a pickaxe to break the entire vein. Iron, gold, copper, and ancient debris drop already smelted." /><FeatureCard icon={Axe} title="TREE FELLER" description="Sneak and chop a log with an axe to break the entire tree." /><FeatureCard icon={Users} title="VILLAGER PICKUP" description="Sneak and right-click a villager with an empty hand to turn it into a head. Place the head to restore the same villager, including its job, level, and trades." /><FeatureCard icon={Shield} title="PROTECTED SPAWN" description="A safe place to start. No building, PvP, or hostile mobs at spawn." /><FeatureCard icon={Zap} title="CLEAR LAG" description={`Dropped items and hostile mobs are cleared every ${serverInfo.clearLagMinutes} minutes. Keep your valuables safe.`} /><FeatureCard icon={Globe2} title="WORLD SIZE" description={`Overworld: ${serverInfo.overworldSize.toLocaleString('en-US')} × ${serverInfo.overworldSize.toLocaleString('en-US')}. Nether: ${serverInfo.netherSize.toLocaleString('en-US')} × ${serverInfo.netherSize.toLocaleString('en-US')}. Nether and End open when staff announce them.`} /><FeatureCard icon={MessageCircle} title="CHAT MESSAGING" description="A conversation is just a click away. Click any player's name in chat to send them a private message." /></div></div></section>
      <section className="section rank-section" id="ranks"><div className="section-inner"><Heading eyebrow="EARN YOUR PLACE" title="CLIMB THE" accent="RANKS." description="Every 2 player kills ranks you up! The higher your rank, the more money you're worth to kill." /><div className="rank-track">{ranks.map((rank, i) => <div key={rank.letter} className="rank-item reveal"><div className={`rank-badge rank-${rank.tone}`}>{rank.letter}</div><h3>{rank.name.toUpperCase()}</h3><p>{i === 0 ? 'THE JOURNEY BEGINS' : i === 5 ? 'THE TOP OF THE FOOD CHAIN' : 'KEEP CLIMBING'}</p></div>)}</div><div className="rank-details"><span><Swords />{serverInfo.killsPerRank} player kills per rank upgrade</span><span><Trophy />Higher ranks. Higher kill rewards.</span><span><Users />Visible in tab, chat & above your character</span></div><div className="rank-command"><code>/rank [player]</code>View rank information</div></div></section>
      <section className="section alt-section" id="teams"><div className="section-inner team-layout"><div><Heading eyebrow="STRONGER TOGETHER" title="BUILD YOUR" accent="OWN TEAM." description="Create your own team, invite friends, form alliances, and dominate the server together." /><div className="team-limits"><div><strong>{serverInfo.maxTeamMembers}</strong><span>MEMBERS PER TEAM</span></div><div><strong>{serverInfo.maxTeamAllies}</strong><span>ALLIES PER TEAM</span></div></div><h3 className="font-display text-sm font-semibold">YOUR TEAM. YOUR WAY.</h3><div className="team-menu">{['View members', 'Kick members', 'Manage co-leaders', 'Transfer leadership', 'Manage allies', 'Team home', 'Team chat', 'View all teams', 'Leave or disband'].map(item => <span key={item}><Check />{item}</span>)}</div><p className="mt-4 text-xs text-muted-foreground">All available in the Team Menu.</p></div><Commands items={teamCommands} /></div></section>
      <section className="section" id="rules"><div className="section-inner"><Heading eyebrow="FAIR PLAY. GREAT ADVENTURES." title="PLAY FAIR." accent="STAY LEGENDARY." description="Know the rules before you jump in. Breaking or bypassing them can lead to punishment." /><div className="rule-groups">{ruleGroups.map(group => <div className="rule-group reveal" key={group.title}><h3><Shield />{group.title}</h3><div className="rules-grid">{group.rules.map(([title, text]) => <article className="rule" key={title}><Skull /><div><h4>{title}</h4><p>{text}</p></div></article>)}</div></div>)}</div></div></section>
      <section className="join-section" id="join"><img className="join-logo" src={logo.url} alt="PANDA SMP logo" width={160} height={160} loading="lazy" /><h2>READY TO JOIN <span>PANDA SMP?</span></h2><p>Your adventure starts here. Build your empire, climb the ranks, make alliances, and become a legend.</p><div className="join-ip">{serverInfo.ip}</div><div className="hero-actions"><DiscordButton />{copyButton}</div></section>
    </main><footer><a href="#home"><Brand /></a><p>© {new Date().getFullYear()} PANDA SMP. Crafted for the community.</p><p>Not affiliated with Mojang or Microsoft.</p></footer>{notification && <div role="status" className="toast"><Check />{notification}</div>}
  </>;
}
