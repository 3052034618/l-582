import { useState, useMemo } from 'react'
import { Trophy, Medal, Crown, X, Hourglass } from 'lucide-react'
import { useGameStore } from '@/store'
import type { Player } from '@/types'
import { QUALITY_COLORS, QUALITY_LABELS } from '@/types'
import type { Quality } from '@/types'

type TabKey = 'hourglass' | 'league' | 'guild'

const TABS: { key: TabKey; label: string }[] = [
  { key: 'hourglass', label: '沙漏收藏' },
  { key: 'league', label: '联赛积分' },
  { key: 'guild', label: '公会贡献' },
]

const RANK_STYLES: Record<number, { bg: string; border: string; text: string; icon: typeof Crown; glow: string }> = {
  1: {
    bg: 'bg-gradient-to-br from-yellow-500/20 to-amber-600/10',
    border: 'border-yellow-500/40',
    text: 'text-yellow-400',
    icon: Crown,
    glow: 'shadow-[0_0_25px_rgba(234,179,8,0.3)]',
  },
  2: {
    bg: 'bg-gradient-to-br from-gray-300/15 to-gray-400/10',
    border: 'border-gray-400/40',
    text: 'text-gray-300',
    icon: Medal,
    glow: 'shadow-[0_0_20px_rgba(156,163,175,0.25)]',
  },
  3: {
    bg: 'bg-gradient-to-br from-amber-700/15 to-orange-800/10',
    border: 'border-amber-700/40',
    text: 'text-amber-600',
    icon: Medal,
    glow: 'shadow-[0_0_18px_rgba(180,83,9,0.25)]',
  },
}

function getQualityColor(q: Quality) {
  return QUALITY_COLORS[q]
}

function PlayerDetailPopup({ player, onClose }: { player: Player; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div
        className="glass-card-static p-6 w-[420px] max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-noto text-gold-400 glow-text">{player.name}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-300 transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="flex items-center gap-3 mb-4 text-sm text-gray-400">
          <span>Lv.{player.level}</span>
          <span className="text-gold-500/40">|</span>
          <span>{player.hourglasses.length} 个沙漏</span>
          <span className="text-gold-500/40">|</span>
          <span>{player.fragments.length} 个碎片</span>
        </div>

        <div className="space-y-2.5">
          {player.hourglasses.length === 0 && (
            <p className="text-sm text-gray-500 text-center py-4">暂无沙漏</p>
          )}
          {player.hourglasses.map((h) => (
            <div
              key={h.id}
              className="glass-card-static p-3 flex items-center justify-between"
              style={{ borderLeftColor: getQualityColor(h.quality), borderLeftWidth: 3 }}
            >
              <div className="min-w-0">
                <p className="text-sm text-gray-200 truncate">{h.name}</p>
                <p className="text-xs text-gray-500">
                  <span style={{ color: getQualityColor(h.quality) }}>{QUALITY_LABELS[h.quality]}</span>
                  {h.affixes.length > 0 && (
                    <span className="ml-2 text-rift-400">
                      {h.affixes.map((a) => a.name).join(', ')}
                    </span>
                  )}
                </p>
              </div>
              <div className="text-right flex-shrink-0 ml-3">
                <p className="text-sm text-gold-400">{h.timePower}</p>
                <p className="text-[10px] text-gray-500">时间之力</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-gold-500/10 flex justify-around text-center text-xs text-gray-400">
          <div>
            <p className="text-gold-400 text-sm">{player.leaguePoints}</p>
            <p>联赛积分</p>
          </div>
          <div>
            <p className="text-gold-400 text-sm">{player.guildContribution}</p>
            <p>公会贡献</p>
          </div>
          <div>
            <p className="text-gold-400 text-sm">{player.timeBalance}</p>
            <p>时间余额</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Leaderboard() {
  const [activeTab, setActiveTab] = useState<TabKey>('hourglass')
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null)

  const players = useGameStore((s) => s.players)
  const guilds = useGameStore((s) => s.guilds)

  const hourglassRanking = useMemo(() =>
    [...players]
      .map((p) => ({
        id: p.id,
        name: p.name,
        level: p.level,
        value: p.hourglasses.reduce((s, h) => s + h.timePower, 0),
        player: p,
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 20),
    [players]
  )

  const leagueRanking = useMemo(() =>
    [...players]
      .map((p) => ({
        id: p.id,
        name: p.name,
        level: p.level,
        value: p.leaguePoints,
        player: p,
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 20),
    [players]
  )

  const guildRanking = useMemo(() =>
    [...guilds]
      .map((g) => ({
        id: g.id,
        name: g.name,
        level: g.level,
        value: g.members.reduce((s, m) => s + m.contribution, 0),
        guild: g,
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 20),
    [guilds]
  )

  const currentRanking = activeTab === 'hourglass'
    ? hourglassRanking
    : activeTab === 'league'
    ? leagueRanking
    : guildRanking

  const valueLabel = activeTab === 'hourglass'
    ? '时间之力'
    : activeTab === 'league'
    ? '联赛积分'
    : '总贡献'

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-cinzel text-gold-400 glow-text tracking-wider">排行榜</h1>

      <div className="flex gap-1 p-1 glass-card-static rounded-xl w-fit">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-5 py-2 rounded-lg text-sm font-noto transition-all duration-200 ${
              activeTab === tab.key
                ? 'bg-gold-500/15 text-gold-400 glow-border'
                : 'text-gray-400 hover:text-gold-400/70'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {currentRanking.length === 0 && (
        <div className="glass-card-static p-8 text-center text-gray-500">暂无数据</div>
      )}

      {currentRanking.length > 0 && (
        <div className="space-y-2">
          {currentRanking.map((item, idx) => {
            const rank = idx + 1
            const style = RANK_STYLES[rank]
            const isTop3 = rank <= 3
            const isPlayerTab = activeTab !== 'guild'

            const row = (
              <div
                key={item.id}
                className={`glass-card ${isTop3 ? `${style.bg} ${style.glow}` : ''} ${
                  isTop3 ? style.border : 'border-transparent'
                } flex items-center gap-4 p-4 ${isPlayerTab ? 'cursor-pointer' : ''}`}
                onClick={() => {
                  if (isPlayerTab) {
                    const p = (item as { player: Player }).player
                    setSelectedPlayer(p)
                  }
                }}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  isTop3 ? style.bg : 'bg-abyss-700/50'
                }`}>
                  {isTop3 ? (
                    <style.icon size={rank === 1 ? 22 : 18} className={style.text} />
                  ) : (
                    <span className="text-sm text-gray-500 font-cinzel">{rank}</span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-noto truncate ${isTop3 ? style.text : 'text-gray-200'}`}>
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-500">Lv.{item.level}</p>
                </div>

                <div className="text-right flex-shrink-0">
                  <p className={`text-sm font-cinzel ${isTop3 ? 'text-gold-400' : 'text-gray-300'}`}>
                    {item.value.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-gray-500">{valueLabel}</p>
                </div>
              </div>
            )

            return row
          })}
        </div>
      )}

      {selectedPlayer && (
        <PlayerDetailPopup player={selectedPlayer} onClose={() => setSelectedPlayer(null)} />
      )}
    </div>
  )
}
