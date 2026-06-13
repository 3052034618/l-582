import { useState } from 'react'
import { Store, Search, Tag, Coins, ChevronRight, AlertTriangle, Hourglass, Gem, ArrowRightLeft, Plus } from 'lucide-react'
import { useGameStore } from '@/store'
import { QUALITY_COLORS, QUALITY_LABELS, ERA_COLORS } from '@/types'
import type { Quality, Fragment, Hourglass, MarketListing } from '@/types'

type TabKey = '全部' | '沙漏' | '碎片'

function QualityBadge({ quality }: { quality: Quality }) {
  return (
    <span
      className="text-[10px] px-1.5 py-0.5 rounded font-medium"
      style={{ backgroundColor: `${QUALITY_COLORS[quality]}20`, color: QUALITY_COLORS[quality], border: `1px solid ${QUALITY_COLORS[quality]}40` }}
    >
      {QUALITY_LABELS[quality]}
    </span>
  )
}

function ListingCard({ listing, onBuy }: { listing: MarketListing; onBuy: (l: MarketListing) => void }) {
  const isHourglass = listing.itemType === 'hourglass'
  const item = listing.item
  const quality = item.quality
  const priceInRange = listing.price >= listing.suggestedMin && listing.price <= listing.suggestedMax
  const priceColor = priceInRange ? 'text-gold-400' : listing.price > listing.suggestedMax ? 'text-red-400' : 'text-rift-400'

  return (
    <div className={`glass-card p-4 border-l-2 quality-${quality}`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-sm font-medium" style={{ color: QUALITY_COLORS[quality] }}>{item.name}</h3>
          <p className="text-[10px] text-gray-500 mt-0.5">{isHourglass ? '沙漏' : '碎片'}</p>
        </div>
        <QualityBadge quality={quality} />
      </div>

      {isHourglass ? (
        <div className="space-y-1.5 mb-3">
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <Hourglass size={12} className="text-rift-500" />
            <span>时间之力: <span className="text-rift-400">{(item as Hourglass).timePower}</span></span>
          </div>
          {(item as Hourglass).affixes.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {(item as Hourglass).affixes.map(a => (
                <span key={a.id} className="text-[10px] px-1.5 py-0.5 rounded bg-abyss-700/60 text-purple-300 border border-purple-500/20">
                  {a.name} +{a.value}
                </span>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-1.5 mb-3">
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <Gem size={12} style={{ color: ERA_COLORS[(item as Fragment).era] }} />
            <span>时代: <span style={{ color: ERA_COLORS[(item as Fragment).era] }}>{(item as Fragment).era}</span></span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <span>力量: <span className="text-gold-400">{(item as Fragment).power}</span></span>
          </div>
        </div>
      )}

      <div className="border-t border-gold-500/10 pt-3 space-y-2">
        <div className="flex items-center justify-between">
          <div className={`flex items-center gap-1 text-sm font-medium ${priceColor}`}>
            <Coins size={14} />
            <span>{listing.price}</span>
          </div>
          <span className="text-[10px] text-gray-500">
            建议价 {listing.suggestedMin}~{listing.suggestedMax}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-gray-500">卖家: {listing.sellerName}</span>
          <button
            onClick={() => onBuy(listing)}
            className="px-3 py-1 text-xs rounded-lg bg-gold-500/20 text-gold-400 border border-gold-500/30 hover:bg-gold-500/30 transition-all"
          >
            购买
          </button>
        </div>
      </div>
    </div>
  )
}

function ListItemForm() {
  const player = useGameStore(s => s.currentPlayer)
  const addListing = useGameStore(s => s.addMarketListing)
  const [selectedId, setSelectedId] = useState('')
  const [price, setPrice] = useState('')

  const allItems = [
    ...player.fragments.map(f => ({ ...f, _type: 'fragment' as const, _label: `碎片 · ${f.name}` })),
    ...player.hourglasses.map(h => ({ ...h, _type: 'hourglass' as const, _label: `沙漏 · ${h.name}` })),
  ]

  const selectedItem = allItems.find(i => i.id === selectedId)
  const suggestedMin = selectedItem ? Math.round((selectedItem.quality === 'legendary' ? 5000 : selectedItem.quality === 'epic' ? 2000 : selectedItem.quality === 'rare' ? 800 : selectedItem.quality === 'uncommon' ? 200 : 50) * 0.8) : 0
  const suggestedMax = selectedItem ? Math.round((selectedItem.quality === 'legendary' ? 5000 : selectedItem.quality === 'epic' ? 2000 : selectedItem.quality === 'rare' ? 800 : selectedItem.quality === 'uncommon' ? 200 : 50) * 1.2) : 0

  const handleList = () => {
    if (!selectedItem || !price) return
    const p = parseInt(price)
    if (isNaN(p) || p <= 0) return

    const listing: MarketListing = {
      id: `listing-custom-${Date.now()}`,
      sellerId: player.id,
      sellerName: player.name,
      itemType: selectedItem._type,
      item: selectedItem,
      price: p,
      suggestedMin,
      suggestedMax,
      listedAt: new Date().toISOString(),
      sold: false,
    }
    addListing(listing)
    setSelectedId('')
    setPrice('')
  }

  return (
    <div className="glass-card p-5">
      <h3 className="text-sm font-medium text-gold-400 mb-4 flex items-center gap-2">
        <Plus size={16} />
        上架物品
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="text-[10px] text-gray-500 mb-1 block">选择物品</label>
          <select
            value={selectedId}
            onChange={e => setSelectedId(e.target.value)}
            className="w-full bg-abyss-800/80 border border-gold-500/20 rounded-lg px-3 py-2 text-xs text-gray-300 focus:outline-none focus:border-gold-500/40"
          >
            <option value="">-- 请选择 --</option>
            {allItems.map(item => (
              <option key={item.id} value={item.id}>
                {item._label} ({QUALITY_LABELS[item.quality]})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-[10px] text-gray-500 mb-1 block">定价 (金)</label>
          <input
            type="number"
            value={price}
            onChange={e => setPrice(e.target.value)}
            placeholder={selectedItem ? `${suggestedMin} ~ ${suggestedMax}` : '输入价格'}
            className="w-full bg-abyss-800/80 border border-gold-500/20 rounded-lg px-3 py-2 text-xs text-gray-300 focus:outline-none focus:border-gold-500/40 placeholder:text-gray-600"
          />
          {selectedItem && (
            <p className="text-[10px] text-gray-500 mt-1">系统建议: {suggestedMin} ~ {suggestedMax} 金</p>
          )}
        </div>
        <div className="flex items-end">
          <button
            onClick={handleList}
            disabled={!selectedId || !price}
            className="w-full px-4 py-2 text-xs rounded-lg bg-gold-500/20 text-gold-400 border border-gold-500/30 hover:bg-gold-500/30 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            确认上架
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Market() {
  const listings = useGameStore(s => s.marketListings)
  const tradeRecords = useGameStore(s => s.tradeRecords)
  const timeRipples = useGameStore(s => s.timeRipples)
  const [tab, setTab] = useState<TabKey>('全部')

  const filtered = listings.filter(l => {
    if (tab === '沙漏') return l.itemType === 'hourglass'
    if (tab === '碎片') return l.itemType === 'fragment'
    return true
  })

  const handleBuy = (listing: MarketListing) => {
    alert(`确认购买 ${listing.item.name}，价格 ${listing.price} 金？`)
  }

  const tabs: TabKey[] = ['全部', '沙漏', '碎片']

  return (
    <div className="p-6 space-y-5">
      {timeRipples.length > 0 && (
        <div className="glass-card p-3 border-l-2 border-rift-500 flex items-center gap-3 animate-glow-pulse">
          <AlertTriangle size={16} className="text-rift-400 flex-shrink-0" />
          <div>
            <p className="text-xs text-rift-400 font-medium">时空涟漪</p>
            <p className="text-[10px] text-gray-400">{timeRipples[0].description} — {timeRipples[0].impact}</p>
          </div>
        </div>
      )}

      <div className="glass-card-static overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-2 bg-abyss-800/60 border-b border-gold-500/10">
          <ArrowRightLeft size={14} className="text-gold-500" />
          <span className="text-[10px] text-gray-500 flex-shrink-0">交易快讯</span>
        </div>
        <div className="overflow-hidden">
          <div className="flex animate-[scroll_30s_linear_infinite] whitespace-nowrap py-2 px-4">
            {[...tradeRecords, ...tradeRecords].map((r, i) => (
              <span key={`${r.id}-${i}`} className="text-[10px] text-gray-400 mr-8 flex-shrink-0">
                玩家 以 <span className="text-gold-400">{r.price}金</span> 购入了{' '}
                <span style={{ color: QUALITY_COLORS[r.quality] }}>[{QUALITY_LABELS[r.quality]}]</span>{' '}
                <span className="text-gray-300">{r.itemName}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-cinzel text-gold-400 glow-text tracking-wider">时空集市</h1>
        <div className="flex items-center gap-2 text-gray-400">
          <Store size={18} className="text-gold-500/60" />
          <span className="text-xs">{listings.length} 件在售</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {tabs.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 text-xs rounded-lg transition-all ${
              tab === t
                ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30 glow-border'
                : 'bg-abyss-800/40 text-gray-500 border border-transparent hover:text-gray-300'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(listing => (
          <ListingCard key={listing.id} listing={listing} onBuy={handleBuy} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="glass-card-static p-8 text-center">
          <Search size={32} className="mx-auto text-gray-600 mb-2" />
          <p className="text-sm text-gray-500">暂无在售物品</p>
        </div>
      )}

      <ListItemForm />
    </div>
  )
}
