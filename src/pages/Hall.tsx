import { NavLink } from 'react-router-dom'
import {
  Wrench, Hourglass, Swords, Store, Castle, Trophy,
  Bell, Zap, Users, Timer, Sparkles, Clock,
} from 'lucide-react'
import { useGameStore } from '@/store'
import { QUALITY_COLORS, QUALITY_LABELS } from '@/types'
import type { Announcement } from '@/types'

const NAV_CARDS = [
  { to: '/workshop', icon: Wrench, label: '工坊', desc: '合成沙漏', color: 'from-gold-500/20 to-gold-600/5' },
  { to: '/dungeon', icon: Hourglass, label: '副本', desc: '时空探索', color: 'from-rift-500/20 to-rift-600/5' },
  { to: '/league', icon: Swords, label: '联赛', desc: '巅峰对决', color: 'from-red-500/20 to-red-600/5' },
  { to: '/market', icon: Store, label: '集市', desc: '自由交易', color: 'from-emerald-500/20 to-emerald-600/5' },
  { to: '/guild', icon: Castle, label: '公会', desc: '并肩作战', color: 'from-purple-500/20 to-purple-600/5' },
  { to: '/leaderboard', icon: Trophy, label: '排行榜', desc: '荣耀之巅', color: 'from-amber-500/20 to-amber-600/5' },
]

const ANNOUNCEMENT_COLORS: Record<Announcement['type'], string> = {
  event: 'text-gold-400',
  trade: 'text-rift-400',
  league: 'text-purple-400',
  update: 'text-blue-400',
}

const ANNOUNCEMENT_ICONS: Record<Announcement['type'], string> = {
  event: '🎉',
  trade: '💰',
  league: '⚔️',
  update: '📢',
}

function formatTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}分钟前`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}小时前`
  return `${Math.floor(hours / 24)}天前`
}

export default function Hall() {
  const currentPlayer = useGameStore(s => s.currentPlayer)
  const announcements = useGameStore(s => s.announcements)
  const timeRipples = useGameStore(s => s.timeRipples)
  const onlineCount = useGameStore(s => s.onlineCount)

  const equippedHourglass = currentPlayer.hourglasses[0] ?? null
  const dailyTaskProgress = Math.min(100, Math.round((currentPlayer.fragments.length / 5) * 100))

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      {/* Hero */}
      <section className="text-center py-10 relative">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-64 h-64 rounded-full bg-gold-500/5 animate-pulse-ring" />
        </div>
        <h1 className="font-cinzel text-5xl text-gold-400 glow-text tracking-widest relative animate-float">
          时光大厅
        </h1>
        <p className="text-gold-500/50 font-noto mt-3 text-sm tracking-wider relative">
          穿越时空的冒险者，欢迎回到时间的枢纽
        </p>
        <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-500 relative">
          <Users size={14} className="text-rift-500" />
          <span className="text-rift-400">{onlineCount}</span>
          <span>位冒险者在线</span>
        </div>
      </section>

      {/* Quick Nav Cards */}
      <section>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {NAV_CARDS.map(card => (
            <NavLink
              key={card.to}
              to={card.to}
              className="glass-card p-4 flex flex-col items-center gap-2 group hover:scale-105 transition-transform"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center group-hover:animate-glow-pulse`}>
                <card.icon size={22} className="text-gold-400 group-hover:text-gold-300 transition-colors" />
              </div>
              <span className="text-sm text-gold-400 font-noto">{card.label}</span>
              <span className="text-[10px] text-gray-500">{card.desc}</span>
            </NavLink>
          ))}
        </div>
      </section>

      {/* Player Overview */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Equipped Hourglass */}
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Timer size={16} className="text-gold-500" />
            <h3 className="text-sm text-gold-400 font-noto">当前沙漏</h3>
          </div>
          {equippedHourglass ? (
            <div className="space-y-2">
              <p className="text-lg font-cinzel" style={{ color: QUALITY_COLORS[equippedHourglass.quality] }}>
                {equippedHourglass.name}
              </p>
              <div className="flex items-center gap-2">
                <span
                  className="text-[10px] px-2 py-0.5 rounded-full border"
                  style={{ borderColor: QUALITY_COLORS[equippedHourglass.quality], color: QUALITY_COLORS[equippedHourglass.quality] }}
                >
                  {QUALITY_LABELS[equippedHourglass.quality]}
                </span>
                <span className="text-xs text-gray-400">时光之力 {equippedHourglass.timePower}</span>
              </div>
              {equippedHourglass.affixes.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-1">
                  {equippedHourglass.affixes.map(a => (
                    <span key={a.id} className="text-[10px] text-rift-400 bg-rift-500/10 px-1.5 py-0.5 rounded">
                      {a.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">尚未装备沙漏</p>
          )}
        </div>

        {/* Time Balance */}
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Clock size={16} className="text-rift-500" />
            <h3 className="text-sm text-rift-400 font-noto">时间余额</h3>
          </div>
          <p className="text-3xl font-cinzel text-rift-400 glow-text-rift">
            {currentPlayer.timeBalance.toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">⏳ 时间是冒险者的通行货币</p>
          <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
            <span>联赛 {currentPlayer.leagueWins}胜 {currentPlayer.leagueLosses}负</span>
            <span className="text-gold-500/40">|</span>
            <span>积分 {currentPlayer.leaguePoints}</span>
          </div>
        </div>

        {/* Daily Tasks */}
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={16} className="text-gold-500" />
            <h3 className="text-sm text-gold-400 font-noto">每日任务</h3>
          </div>
          <p className="text-sm text-gray-300 mb-2">收集碎片进度</p>
          <div className="w-full h-2 bg-abyss-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-gold-600 to-gold-400 rounded-full transition-all duration-500"
              style={{ width: `${dailyTaskProgress}%` }}
            />
          </div>
          <div className="flex justify-between mt-1 text-xs text-gray-500">
            <span>{currentPlayer.fragments.length} / 5</span>
            <span>{dailyTaskProgress}%</span>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            工匠精通 {currentPlayer.artisanMastery} · 公会贡献 {currentPlayer.guildContribution}
          </p>
        </div>
      </section>

      {/* Announcements + Time Ripples */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Announcements */}
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Bell size={16} className="text-gold-500" />
            <h3 className="text-sm text-gold-400 font-noto">服务器公告</h3>
          </div>
          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {announcements.map(ann => (
              <div key={ann.id} className="flex gap-2 items-start group">
                <span className="text-sm flex-shrink-0 mt-0.5">{ANNOUNCEMENT_ICONS[ann.type]}</span>
                <div className="min-w-0 flex-1">
                  <p className={`text-sm leading-relaxed ${ANNOUNCEMENT_COLORS[ann.type]}`}>
                    {ann.content}
                  </p>
                  <p className="text-[10px] text-gray-600 mt-0.5">{formatTime(ann.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Time Ripples */}
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Zap size={16} className="text-rift-500" />
            <h3 className="text-sm text-rift-400 font-noto">时间涟漪</h3>
          </div>
          <div className="space-y-3">
            {timeRipples.map(ripple => (
              <div key={ripple.id} className="relative pl-4 border-l-2 border-rift-500/30">
                <div className="absolute -left-1 top-1.5 w-2 h-2 rounded-full bg-rift-500 animate-glow-pulse" />
                <p className="text-sm text-gray-300">{ripple.description}</p>
                <p className="text-xs text-rift-400 mt-0.5">⚡ {ripple.impact}</p>
                <p className="text-[10px] text-gray-600 mt-0.5">{formatTime(ripple.timestamp)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
