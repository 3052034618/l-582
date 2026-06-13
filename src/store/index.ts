import { create } from 'zustand'
import type {
  Player, Fragment, Hourglass, Dungeon, DungeonRun, Guild,
  MarketListing, TradeRecord, Announcement, TimeRipple, LeagueMatch,
  Affix, Quality, Era, GuildBuilding
} from '@/types'

const ERAS: Era[] = ['远古', '中古', '帝国', '工业', '信息', '未来']
const QUALITIES: Quality[] = ['common', 'uncommon', 'rare', 'epic', 'legendary']

const FRAGMENT_NAMES: Record<Era, string[]> = {
  '远古': ['恐龙纪琥珀', '始源之尘', '混沌核心', '创世碎片'],
  '中古': ['骑士誓约石', '龙息结晶', '十字军圣痕', '圣杯残片'],
  '帝国': ['帝王权杖碎片', '军团鹰徽', '元老院密令', '征服者印记'],
  '工业': ['蒸汽齿轮', '发条之心', '锻造炉渣', '铁轨道钉'],
  '信息': ['数据流晶体', '二进制光栅', '网络节点', '量子比特'],
  '未来': ['暗物质样本', '曲速引擎残片', '星际信标', '维度折叠器'],
}

const HOURGLASS_NAMES = [
  '时光守望者', '裂隙行者', '永恒沙漏', '岁月编织者', '命运齿轮',
  '时空锚点', '回溯之眼', '千年潮汐', '时光猎手', '历史守望',
  '碎片收集者', '时间领主', '岁月长河', '裂隙之心', '星河倒转',
  '命运沙漏', '时光守卫', '永恒回响', '历史碎片', '时间织匠'
]

const AFFIX_POOL: Affix[] = [
  { id: 'a1', name: '时间停滞', type: 'prefix', value: 15, description: '技能释放后35%概率冻结对手2秒' },
  { id: 'a2', name: '加速流逝', type: 'prefix', value: 20, description: '使对手时间流速加快25%' },
  { id: 'a3', name: '时光回溯', type: 'suffix', value: 10, description: '受到致命打击时10%概率回溯3秒' },
  { id: 'a4', name: '时间裂隙', type: 'suffix', value: 12, description: '攻击时15%概率撕裂时空造成额外伤害' },
  { id: 'a5', name: '岁月侵蚀', type: 'prefix', value: 8, description: '持续降低对手时间掌控力5%/秒' },
  { id: 'a6', name: '永恒守护', type: 'suffix', value: 18, description: '时间余额低于20%时获得护盾' },
]

const PLAYER_NAMES = [
  '暗影行者', '时光猎手', '裂隙守望', '星辰旅者', '命运编织',
  '永恒追寻', '虚空漫步', '龙脉传承', '月影法师', '风暴召唤',
  '冰霜先知', '烈焰审判', '雷霆之怒', '大地守护', '苍穹之翼',
  '深渊之眼', '光明使徒', '暗夜猎手', '时空行者', '岁月歌者',
  '晨曦守望', '暮光行者', '星河旅人', '碧落黄泉', '紫电青霜',
  '风雪归人', '落日长河', '浮生若梦', '云间漫步', '天涯剑客',
]

const GUILD_NAMES = ['时光之塔', '永恒议会', '裂隙守望者', '岁月骑士团', '星河联盟']

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randFloat(min: number, max: number, dec = 2) {
  return parseFloat((Math.random() * (max - min) + min).toFixed(dec))
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function generateFragment(id: string): Fragment {
  const era = pickRandom(ERAS)
  const quality = Math.random() < 0.05 ? 'legendary' : Math.random() < 0.15 ? 'epic' : Math.random() < 0.35 ? 'rare' : Math.random() < 0.6 ? 'uncommon' : 'common'
  const names = FRAGMENT_NAMES[era]
  return {
    id,
    name: pickRandom(names),
    era,
    quality,
    power: quality === 'legendary' ? rand(80, 100) : quality === 'epic' ? rand(60, 80) : quality === 'rare' ? rand(40, 60) : quality === 'uncommon' ? rand(20, 40) : rand(5, 20),
    description: `来自${era}的时间碎片，蕴含着那个时代的时光记忆`,
  }
}

function generateHourglass(id: string, fragments: Fragment[]): Hourglass {
  const quality = fragments.some(f => f.quality === 'legendary') ? 'legendary' : fragments.some(f => f.quality === 'epic') ? 'epic' : fragments.some(f => f.quality === 'rare') ? 'rare' : fragments.some(f => f.quality === 'uncommon') ? 'uncommon' : 'common'
  const hasAffix = Math.random() < (quality === 'legendary' ? 0.9 : quality === 'epic' ? 0.6 : quality === 'rare' ? 0.3 : quality === 'uncommon' ? 0.1 : 0.02)
  const affixCount = hasAffix ? (quality === 'legendary' ? rand(2, 3) : quality === 'epic' ? rand(1, 2) : 1) : 0
  const affixes: Affix[] = []
  const usedIds = new Set<string>()
  for (let i = 0; i < affixCount; i++) {
    const available = AFFIX_POOL.filter(a => !usedIds.has(a.id))
    if (available.length === 0) break
    const affix = pickRandom(available)
    usedIds.add(affix.id)
    affixes.push({ ...affix, value: affix.value + rand(-3, 8) })
  }
  const powerMult = quality === 'legendary' ? 2.8 : quality === 'epic' ? 2.0 : quality === 'rare' ? 1.6 : quality === 'uncommon' ? 1.3 : 1.0
  const timePower = Math.round(fragments.reduce((s, f) => s + f.power, 0) * powerMult * randFloat(0.8, 1.2))
  return {
    id,
    name: pickRandom(HOURGLASS_NAMES),
    quality,
    timePower,
    specialEffectRate: randFloat(5, 50),
    affixes,
    fragments,
    createdAt: new Date(Date.now() - rand(0, 30 * 86400000)).toISOString(),
  }
}

function generatePlayer(id: string, index: number): Player {
  const level = rand(5, 80)
  const fragmentCount = rand(3, 15)
  const fragments: Fragment[] = Array.from({ length: fragmentCount }, (_, i) => generateFragment(`${id}-f${i}`))
  const hourglassCount = rand(1, 6)
  const hourglasses: Hourglass[] = Array.from({ length: hourglassCount }, (_, i) => {
    const fragCount = rand(3, 6)
    const frags = fragments.slice(0, Math.min(fragCount, fragments.length))
    return generateHourglass(`${id}-h${i}`, frags.length > 0 ? frags : [generateFragment(`${id}-hf${i}`)])
  })
  return {
    id,
    name: PLAYER_NAMES[index % PLAYER_NAMES.length] + (index >= PLAYER_NAMES.length ? `·${rand(1, 99)}` : ''),
    level,
    avatar: `avatar_${rand(1, 12)}`,
    artisanMastery: rand(10, 100),
    leaguePoints: rand(200, 5000),
    guildContribution: rand(50, 10000),
    guildId: null,
    hourglasses,
    fragments,
    timeBalance: rand(100, 10000),
    leagueWins: rand(5, 200),
    leagueLosses: rand(2, 150),
  }
}

function generateDungeons(): Dungeon[] {
  const diffs: Dungeon['difficulty'][] = ['简单', '普通', '困难', '地狱']
  const dungeons: Dungeon[] = []
  ERAS.forEach((era, ei) => {
    for (let di = 0; di < 3; di++) {
      const diff = diffs[Math.min(di, 3)]
      dungeons.push({
        id: `dungeon-${ei}-${di}`,
        era,
        name: `${era}·${['裂缝深处', '时光走廊', '遗忘神殿'][di]}`,
        difficulty: diff,
        timeFlowRate: randFloat(0.5, 2.0),
        recommendedPower: (ei + 1) * 30 + di * 20,
        description: `在${era}的时空裂缝中探索，发现隐藏的时间碎片与历史秘密。时间流速${diff === '地狱' ? '极度不稳定' : diff === '困难' ? '异常波动' : '轻微偏移'}。`,
        rewards: [`${era}时间碎片`, `${diff}难度宝箱`, `${era}时代遗物`],
      })
    }
  })
  return dungeons
}

function generateGuilds(players: Player[]): Guild[] {
  return GUILD_NAMES.map((name, i) => {
    const memberCount = rand(8, 30)
    const memberStart = i * 6
    const members = players.slice(memberStart, memberStart + memberCount).map(p => ({
      playerId: p.id,
      name: p.name,
      contribution: rand(100, 5000),
      role: (['会长', '副会长', '精英', '成员'] as const)[i === 0 ? 0 : rand(0, 3)],
      online: Math.random() > 0.4,
    }))
    players.slice(memberStart, memberStart + memberCount).forEach(p => { p.guildId = `guild-${i}` })
    return {
      id: `guild-${i}`,
      name,
      level: rand(3, 15),
      memberCount,
      motto: pickRandom(['时光不灭，我们永恒', '守护历史，开拓未来', '裂隙之中，方见真我', '以时间为剑，以岁月为盾', '星辰大海，时光同行']),
      towerLevel: rand(1, 10),
      researchLevel: rand(1, 8),
      members,
      bonusSynthRate: randFloat(3, 15),
      bonusDungeonReward: randFloat(5, 20),
    }
  })
}

function generateMarketListings(players: Player[]): MarketListing[] {
  const listings: MarketListing[] = []
  for (let i = 0; i < 20; i++) {
    const seller = pickRandom(players)
    const isHourglass = Math.random() > 0.5
    const quality = pickRandom(QUALITIES)
    const basePrice = quality === 'legendary' ? rand(5000, 20000) : quality === 'epic' ? rand(2000, 8000) : quality === 'rare' ? rand(800, 3000) : quality === 'uncommon' ? rand(200, 800) : rand(50, 200)
    if (isHourglass && seller.hourglasses.length > 0) {
      const h = { ...pickRandom(seller.hourglasses), id: `listing-h-${i}` }
      listings.push({
        id: `listing-${i}`,
        sellerId: seller.id,
        sellerName: seller.name,
        itemType: 'hourglass',
        item: h,
        price: basePrice,
        suggestedMin: Math.round(basePrice * 0.8),
        suggestedMax: Math.round(basePrice * 1.2),
        listedAt: new Date(Date.now() - rand(0, 3 * 86400000)).toISOString(),
        sold: false,
      })
    } else {
      const f = generateFragment(`listing-f-${i}`)
      f.quality = quality
      listings.push({
        id: `listing-${i}`,
        sellerId: seller.id,
        sellerName: seller.name,
        itemType: 'fragment',
        item: f,
        price: Math.round(basePrice * 0.3),
        suggestedMin: Math.round(basePrice * 0.24),
        suggestedMax: Math.round(basePrice * 0.36),
        listedAt: new Date(Date.now() - rand(0, 3 * 86400000)).toISOString(),
        sold: false,
      })
    }
  }
  return listings
}

function generateTradeRecords(): TradeRecord[] {
  const records: TradeRecord[] = []
  for (let i = 0; i < 50; i++) {
    const quality = pickRandom(QUALITIES)
    const isHourglass = Math.random() > 0.5
    const basePrice = quality === 'legendary' ? rand(5000, 20000) : quality === 'epic' ? rand(2000, 8000) : quality === 'rare' ? rand(800, 3000) : quality === 'uncommon' ? rand(200, 800) : rand(50, 200)
    records.push({
      id: `trade-${i}`,
      itemType: isHourglass ? 'hourglass' : 'fragment',
      itemName: isHourglass ? pickRandom(HOURGLASS_NAMES) : pickRandom(FRAGMENT_NAMES[pickRandom(ERAS)]),
      quality,
      price: Math.round(basePrice * randFloat(0.7, 1.3)),
      soldAt: new Date(Date.now() - rand(0, 7 * 86400000)).toISOString(),
    })
  }
  return records.sort((a, b) => new Date(b.soldAt).getTime() - new Date(a.soldAt).getTime())
}

const players: Player[] = Array.from({ length: 30 }, (_, i) => generatePlayer(`player-${i}`, i))
const currentPlayer = { ...players[0], name: '时光旅者·你', id: 'current-player' }
const dungeons = generateDungeons()
const guilds = generateGuilds(players)
const marketListings = generateMarketListings(players)
const tradeRecords = generateTradeRecords()

const announcements: Announcement[] = [
  { id: 'ann-1', content: '时空裂隙在"未来"时代大量涌现，稀有碎片掉落率提升50%！', type: 'event', timestamp: new Date(Date.now() - 600000).toISOString() },
  { id: 'ann-2', content: '玩家 暗影行者 合成了传奇沙漏「裂隙之心」！全服时间涟漪已触发！', type: 'trade', timestamp: new Date(Date.now() - 1800000).toISOString() },
  { id: 'ann-3', content: '今日时光联赛即将开始，请各位冒险者做好准备！', type: 'league', timestamp: new Date(Date.now() - 3600000).toISOString() },
  { id: 'ann-4', content: '系统维护已完成，新增"工业"时代副本·锻造深渊', type: 'update', timestamp: new Date(Date.now() - 7200000).toISOString() },
  { id: 'ann-5', content: '公会"永恒议会"时光塔升级至7级，全体成员合成成功率+12%！', type: 'event', timestamp: new Date(Date.now() - 14400000).toISOString() },
]

const timeRipples: TimeRipple[] = [
  { id: 'tr-1', type: 'market_trade', description: '传奇沙漏成交引发时间涟漪', impact: '今日副本稀有事件概率+30%', timestamp: new Date(Date.now() - 600000).toISOString() },
  { id: 'tr-2', type: 'synthesis_success', description: '多人同时合成成功，时空震荡', impact: '全服碎片掉落率+15%', timestamp: new Date(Date.now() - 3600000).toISOString() },
  { id: 'tr-3', type: 'dungeon_discovery', description: '未知时代副本被发现', impact: '新副本刷新概率+25%', timestamp: new Date(Date.now() - 7200000).toISOString() },
]

const initialDungeonRun: DungeonRun = {
  dungeonId: '',
  timeRemaining: 0,
  fragmentProgress: 0,
  events: [],
  teamPosition: { x: 50, y: 50 },
  status: 'active',
}

const guildBuildings: GuildBuilding[] = [
  { id: 'gb-1', type: 'time_tower', level: 5, upgradeProgress: 65, upgradeCost: { materials: 500, gold: 2000 }, bonus: '沙漏合成成功率+8%' },
  { id: 'gb-2', type: 'research_hall', level: 3, upgradeProgress: 30, upgradeCost: { materials: 300, gold: 1500 }, bonus: '副本收益+12%' },
]

interface GameState {
  currentPlayer: Player
  players: Player[]
  dungeons: Dungeon[]
  guilds: Guild[]
  marketListings: MarketListing[]
  tradeRecords: TradeRecord[]
  announcements: Announcement[]
  timeRipples: TimeRipple[]
  dungeonRun: DungeonRun
  leagueMatch: LeagueMatch | null
  guildBuildings: GuildBuilding[]
  synthesisSlots: (Fragment | null)[]
  synthesisResult: Hourglass | null
  isSynthesizing: boolean
  onlineCount: number

  setSynthesisSlots: (slots: (Fragment | null)[]) => void
  setSynthesisResult: (result: Hourglass | null) => void
  setIsSynthesizing: (val: boolean) => void
  startDungeonRun: (dungeonId: string) => void
  updateDungeonRun: (update: Partial<DungeonRun>) => void
  setLeagueMatch: (match: LeagueMatch | null) => void
  addMarketListing: (listing: MarketListing) => void
  removeFragmentFromPlayer: (fragmentId: string) => void
  addHourglassToPlayer: (hourglass: Hourglass) => void
}

export const useGameStore = create<GameState>((set) => ({
  currentPlayer,
  players,
  dungeons,
  guilds,
  marketListings,
  tradeRecords,
  announcements,
  timeRipples,
  dungeonRun: initialDungeonRun,
  leagueMatch: null,
  guildBuildings,
  synthesisSlots: [null, null, null, null, null, null],
  synthesisResult: null,
  isSynthesizing: false,
  onlineCount: rand(1200, 3500),

  setSynthesisSlots: (slots) => set({ synthesisSlots: slots }),
  setSynthesisResult: (result) => set({ synthesisResult: result }),
  setIsSynthesizing: (val) => set({ isSynthesizing: val }),

  startDungeonRun: (dungeonId) => set({
    dungeonRun: {
      dungeonId,
      timeRemaining: 300,
      fragmentProgress: 0,
      events: [],
      teamPosition: { x: 50, y: 50 },
      status: 'active',
    }
  }),

  updateDungeonRun: (update) => set((state) => ({
    dungeonRun: { ...state.dungeonRun, ...update }
  })),

  setLeagueMatch: (match) => set({ leagueMatch: match }),

  addMarketListing: (listing) => set((state) => ({
    marketListings: [listing, ...state.marketListings]
  })),

  removeFragmentFromPlayer: (fragmentId) => set((state) => ({
    currentPlayer: {
      ...state.currentPlayer,
      fragments: state.currentPlayer.fragments.filter(f => f.id !== fragmentId),
    }
  })),

  addHourglassToPlayer: (hourglass) => set((state) => ({
    currentPlayer: {
      ...state.currentPlayer,
      hourglasses: [...state.currentPlayer.hourglasses, hourglass],
    }
  })),
}))
