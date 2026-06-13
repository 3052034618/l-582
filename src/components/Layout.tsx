import { NavLink, Outlet } from 'react-router-dom'
import { Hourglass, Swords, Store, Castle, Trophy, FileBarChart, Home, Wrench, Users } from 'lucide-react'
import { useGameStore } from '@/store'

const NAV_ITEMS = [
  { to: '/', icon: Home, label: '时光大厅' },
  { to: '/workshop', icon: Wrench, label: '时光工坊' },
  { to: '/dungeon', icon: Hourglass, label: '时光副本' },
  { to: '/league', icon: Swords, label: '时光联赛' },
  { to: '/market', icon: Store, label: '时空集市' },
  { to: '/guild', icon: Castle, label: '公会大厅' },
  { to: '/leaderboard', icon: Trophy, label: '排行榜' },
  { to: '/report', icon: FileBarChart, label: '时光报告' },
]

export default function Layout() {
  const player = useGameStore(s => s.currentPlayer)
  const onlineCount = useGameStore(s => s.onlineCount)

  return (
    <div className="flex h-screen overflow-hidden bg-abyss-900">
      <nav className="w-56 flex-shrink-0 border-r border-gold-500/10 bg-abyss-800/80 backdrop-blur-lg flex flex-col">
        <div className="p-4 border-b border-gold-500/10">
          <h1 className="font-cinzel text-gold-500 text-lg glow-text tracking-wider">Chronos</h1>
          <p className="text-xs text-gold-500/40 font-noto mt-0.5">时光沙漏冒险系统</p>
        </div>

        <div className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 group ${
                  isActive
                    ? 'bg-gold-500/10 text-gold-400 glow-border'
                    : 'text-gray-400 hover:text-gold-400/80 hover:bg-gold-500/5'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon size={18} className={isActive ? 'text-gold-400' : 'text-gray-500 group-hover:text-gold-400/60'} />
                  <span className="font-noto">{item.label}</span>
                  {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-gold-400 animate-glow-pulse" />}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="p-3 border-t border-gold-500/10">
          <div className="glass-card-static p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-500/30 to-rift-500/30 flex items-center justify-center text-xs font-cinzel text-gold-400">
                {player.level}
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gold-400 truncate">{player.name}</p>
                <p className="text-[10px] text-gray-500">Lv.{player.level} 冒险者</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-gray-500">
              <span className="flex items-center gap-1"><Users size={10} className="text-rift-500" /> {onlineCount} 在线</span>
              <span className="text-gold-500/60">{player.timeBalance} ⏳</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 overflow-y-auto relative">
        <div className="absolute inset-0 hexagram-bg opacity-30 pointer-events-none" />
        <div className="relative z-10 min-h-full">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
