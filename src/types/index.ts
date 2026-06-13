export type Quality = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'

export type Era = '远古' | '中古' | '帝国' | '工业' | '信息' | '未来'

export type AffixType = '时间停滞' | '加速流逝' | '时光回溯' | '时间裂隙' | '岁月侵蚀' | '永恒守护'

export interface Fragment {
  id: string
  name: string
  era: Era
  quality: Quality
  power: number
  description: string
}

export interface Affix {
  id: string
  name: AffixType
  type: 'prefix' | 'suffix'
  value: number
  description: string
}

export interface Hourglass {
  id: string
  name: string
  quality: Quality
  timePower: number
  specialEffectRate: number
  affixes: Affix[]
  fragments: Fragment[]
  createdAt: string
}

export interface Player {
  id: string
  name: string
  level: number
  avatar: string
  artisanMastery: number
  leaguePoints: number
  guildContribution: number
  guildId: string | null
  hourglasses: Hourglass[]
  fragments: Fragment[]
  timeBalance: number
  leagueWins: number
  leagueLosses: number
}

export interface Dungeon {
  id: string
  era: Era
  name: string
  difficulty: '简单' | '普通' | '困难' | '地狱'
  timeFlowRate: number
  recommendedPower: number
  description: string
  rewards: string[]
}

export interface DungeonEvent {
  id: string
  type: 'time_storm' | 'historical_correction' | 'time_guardian'
  name: string
  description: string
  impactLevel: number
  icon: string
}

export interface DungeonRun {
  dungeonId: string
  timeRemaining: number
  fragmentProgress: number
  events: DungeonEvent[]
  teamPosition: { x: number; y: number }
  status: 'active' | 'completed' | 'failed'
}

export interface LeagueMatch {
  id: string
  player1: Player
  player2: Player
  player1Coverage: number
  player2Coverage: number
  player1Skills: SkillState[]
  player2Skills: SkillState[]
  timeRemaining: number
  status: 'matching' | 'active' | 'completed'
}

export interface SkillState {
  name: string
  cooldown: number
  maxCooldown: number
  active: boolean
  effect: string
}

export interface MarketListing {
  id: string
  sellerId: string
  sellerName: string
  itemType: 'hourglass' | 'fragment'
  item: Hourglass | Fragment
  price: number
  suggestedMin: number
  suggestedMax: number
  listedAt: string
  sold: boolean
}

export interface TradeRecord {
  id: string
  itemType: 'hourglass' | 'fragment'
  itemName: string
  quality: Quality
  price: number
  soldAt: string
}

export interface Guild {
  id: string
  name: string
  level: number
  memberCount: number
  motto: string
  towerLevel: number
  researchLevel: number
  members: GuildMember[]
  bonusSynthRate: number
  bonusDungeonReward: number
}

export interface GuildMember {
  playerId: string
  name: string
  contribution: number
  role: '会长' | '副会长' | '精英' | '成员'
  online: boolean
}

export interface GuildBuilding {
  id: string
  type: 'time_tower' | 'research_hall'
  level: number
  upgradeProgress: number
  upgradeCost: { materials: number; gold: number }
  bonus: string
}

export interface TimeRipple {
  id: string
  type: 'market_trade' | 'synthesis_success' | 'dungeon_discovery'
  description: string
  impact: string
  timestamp: string
}

export interface Announcement {
  id: string
  content: string
  type: 'event' | 'update' | 'trade' | 'league'
  timestamp: string
}

export const QUALITY_COLORS: Record<Quality, string> = {
  common: '#95a5a6',
  uncommon: '#2ecc71',
  rare: '#3498db',
  epic: '#9b59b6',
  legendary: '#ff6b35',
}

export const QUALITY_LABELS: Record<Quality, string> = {
  common: '普通',
  uncommon: '精良',
  rare: '稀有',
  epic: '史诗',
  legendary: '传奇',
}

export const ERA_COLORS: Record<Era, string> = {
  '远古': '#8B4513',
  '中古': '#6B3FA0',
  '帝国': '#C41E3A',
  '工业': '#708090',
  '信息': '#00BFFF',
  '未来': '#00FF7F',
}

export const QUALITY_MULTIPLIER: Record<Quality, number> = {
  common: 1.0,
  uncommon: 1.3,
  rare: 1.6,
  epic: 2.0,
  legendary: 2.8,
}
