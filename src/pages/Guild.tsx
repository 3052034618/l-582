import { Castle, TrendingUp, FlaskConical, Users, Crown, Shield, Star, CircleDot, Circle, Hammer, Award, Percent } from 'lucide-react'
import { useGameStore } from '@/store'
import type { GuildBuilding, Guild, GuildMember } from '@/types'

const BUILDING_NAMES: Record<string, string> = {
  time_tower: '时光之塔',
  research_hall: '研究大厅',
}

const BUILDING_ICONS: Record<string, typeof TrendingUp> = {
  time_tower: TrendingUp,
  research_hall: FlaskConical,
}

const ROLE_ICONS: Record<string, typeof Crown> = {
  '会长': Crown,
  '副会长': Shield,
  '精英': Star,
  '成员': CircleDot,
}

const ROLE_COLORS: Record<string, string> = {
  '会长': 'text-gold-400',
  '副会长': 'text-purple-400',
  '精英': 'text-rift-400',
  '成员': 'text-gray-400',
}

function BuildingCard({ building }: { building: GuildBuilding }) {
  const Icon = BUILDING_ICONS[building.type]
  const name = BUILDING_NAMES[building.type]
  const progressPercent = Math.min(building.upgradeProgress, 100)

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gold-500/10 flex items-center justify-center">
            <Icon size={16} className="text-gold-400" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-gold-400">{name}</h3>
            <p className="text-[10px] text-gray-500">等级 {building.level}</p>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <div className="flex items-center justify-between text-[10px] text-gray-500 mb-1">
          <span>升级进度</span>
          <span>{progressPercent}%</span>
        </div>
        <div className="w-full h-2 bg-abyss-700 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-gold-500 to-rift-500 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="flex items-center gap-4 mb-3 text-[10px] text-gray-500">
        <span>升级费用: <span className="text-gold-400">{building.upgradeCost.gold} 金</span></span>
        <span>材料: <span className="text-rift-400">{building.upgradeCost.materials}</span></span>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-[10px] text-rift-400">{building.bonus}</span>
        <button
          onClick={() => {}}
          className="px-3 py-1 text-[10px] rounded-lg bg-gold-500/15 text-gold-400 border border-gold-500/25 hover:bg-gold-500/25 transition-all flex items-center gap-1"
        >
          <Hammer size={10} />
          贡献升级
        </button>
      </div>
    </div>
  )
}

function MemberRow({ member }: { member: GuildMember }) {
  const RoleIcon = ROLE_ICONS[member.role] || CircleDot
  const roleColor = ROLE_COLORS[member.role] || 'text-gray-400'

  return (
    <tr className="border-b border-gold-500/5 hover:bg-gold-500/5 transition-colors">
      <td className="py-2.5 px-3">
        <span className="text-xs text-gray-300">{member.name}</span>
      </td>
      <td className="py-2.5 px-3">
        <span className={`text-[10px] flex items-center gap-1 ${roleColor}`}>
          <RoleIcon size={10} />
          {member.role}
        </span>
      </td>
      <td className="py-2.5 px-3">
        <span className="text-xs text-gold-400">{member.contribution.toLocaleString()}</span>
      </td>
      <td className="py-2.5 px-3">
        <span className="flex items-center gap-1">
          <Circle size={6} fill={member.online ? '#2ecc71' : '#666'} stroke="none" />
          <span className="text-[10px] text-gray-500">{member.online ? '在线' : '离线'}</span>
        </span>
      </td>
    </tr>
  )
}

function GuildView({ guild }: { guild: Guild }) {
  const buildings = useGameStore(s => s.guildBuildings)

  return (
    <div className="space-y-5">
      <div className="glass-card p-5">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-cinzel text-gold-400 glow-text tracking-wide">{guild.name}</h2>
            <p className="text-xs text-gray-500 mt-1 italic">"{guild.motto}"</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className="text-lg font-cinzel text-gold-400">{guild.level}</p>
              <p className="text-[10px] text-gray-500">等级</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-cinzel text-rift-400">{guild.memberCount}</p>
              <p className="text-[10px] text-gray-500">成员</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {buildings.map(b => (
          <BuildingCard key={b.id} building={b} />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-rift-500/10 flex items-center justify-center">
            <Award size={16} className="text-rift-400" />
          </div>
          <div>
            <p className="text-[10px] text-gray-500">合成加成</p>
            <p className="text-sm text-rift-400 flex items-center gap-1">
              <Percent size={12} />
              +{guild.bonusSynthRate}%
            </p>
          </div>
        </div>
        <div className="glass-card p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gold-500/10 flex items-center justify-center">
            <Castle size={16} className="text-gold-400" />
          </div>
          <div>
            <p className="text-[10px] text-gray-500">副本收益</p>
            <p className="text-sm text-gold-400 flex items-center gap-1">
              <Percent size={12} />
              +{guild.bonusDungeonReward}%
            </p>
          </div>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="px-4 py-3 border-b border-gold-500/10 flex items-center gap-2">
          <Users size={14} className="text-gold-500" />
          <h3 className="text-sm text-gold-400">公会成员</h3>
          <span className="text-[10px] text-gray-500 ml-auto">{guild.members.length} 人</span>
        </div>
        <table className="w-full">
          <thead>
            <tr className="text-[10px] text-gray-600 border-b border-gold-500/5">
              <th className="py-2 px-3 text-left font-normal">名称</th>
              <th className="py-2 px-3 text-left font-normal">职位</th>
              <th className="py-2 px-3 text-left font-normal">贡献</th>
              <th className="py-2 px-3 text-left font-normal">状态</th>
            </tr>
          </thead>
          <tbody>
            {guild.members.map(m => (
              <MemberRow key={m.playerId} member={m} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function JoinGuild({ guilds }: { guilds: Guild[] }) {
  return (
    <div className="space-y-4">
      <div className="glass-card-static p-6 text-center">
        <Castle size={36} className="mx-auto text-gray-600 mb-3" />
        <p className="text-sm text-gray-400 mb-1">你尚未加入任何公会</p>
        <p className="text-[10px] text-gray-600">选择一个公会加入，获得专属加成与社交体验</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {guilds.map(g => (
          <div key={g.id} className="glass-card p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-cinzel text-gold-400 text-sm">{g.name}</h3>
              <span className="text-[10px] text-gray-500">Lv.{g.level}</span>
            </div>
            <p className="text-[10px] text-gray-500 italic mb-2">"{g.motto}"</p>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-gray-500">{g.memberCount} 名成员</span>
              <button className="px-3 py-1 text-[10px] rounded-lg bg-gold-500/15 text-gold-400 border border-gold-500/25 hover:bg-gold-500/25 transition-all">
                加入公会
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Guild() {
  const player = useGameStore(s => s.currentPlayer)
  const guilds = useGameStore(s => s.guilds)
  const myGuild = guilds.find(g => g.id === player.guildId) ?? null

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-cinzel text-gold-400 glow-text tracking-wider">公会大厅</h1>
        <Castle size={22} className="text-gold-500/40" />
      </div>

      {myGuild ? <GuildView guild={myGuild} /> : <JoinGuild guilds={guilds} />}
    </div>
  )
}
