import { useState, useCallback } from 'react'
import { Sparkles, X, Hourglass, RotateCcw } from 'lucide-react'
import { useGameStore } from '@/store'
import { QUALITY_COLORS, QUALITY_LABELS, ERA_COLORS, QUALITY_MULTIPLIER } from '@/types'
import type { Fragment, Hourglass as HourglassType, Quality, Affix, Era } from '@/types'

const AFFIX_POOL: Affix[] = [
  { id: 'a1', name: '时间停滞', type: 'prefix', value: 15, description: '技能释放后35%概率冻结对手2秒' },
  { id: 'a2', name: '加速流逝', type: 'prefix', value: 20, description: '使对手时间流速加快25%' },
  { id: 'a3', name: '时光回溯', type: 'suffix', value: 10, description: '受到致命打击时10%概率回溯3秒' },
  { id: 'a4', name: '时间裂隙', type: 'suffix', value: 12, description: '攻击时15%概率撕裂时空造成额外伤害' },
  { id: 'a5', name: '岁月侵蚀', type: 'prefix', value: 8, description: '持续降低对手时间掌控力5%/秒' },
  { id: 'a6', name: '永恒守护', type: 'suffix', value: 18, description: '时间余额低于20%时获得护盾' },
]

const HOURGLASS_NAMES = [
  '时光守望者', '裂隙行者', '永恒沙漏', '岁月编织者', '命运齿轮',
  '时空锚点', '回溯之眼', '千年潮汐', '时光猎手', '历史守望',
]

const ERAS: Era[] = ['远古', '中古', '帝国', '工业', '信息', '未来']
const QUALITIES: Quality[] = ['common', 'uncommon', 'rare', 'epic', 'legendary']

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function generateResultHourglass(fragments: Fragment[]): HourglassType | null {
  if (Math.random() > 0.6) return null

  const qualityWeights: Record<Quality, number> = { common: 0, uncommon: 0, rare: 0, epic: 0, legendary: 0 }
  fragments.forEach(f => { qualityWeights[f.quality] += 1 })
  let resultQuality: Quality = 'common'
  if (qualityWeights.legendary >= 1 && Math.random() < 0.3) resultQuality = 'legendary'
  else if (qualityWeights.epic >= 1 && Math.random() < 0.4) resultQuality = 'epic'
  else if (qualityWeights.rare >= 1 && Math.random() < 0.5) resultQuality = 'rare'
  else if (qualityWeights.uncommon >= 1 && Math.random() < 0.5) resultQuality = 'uncommon'

  const timePower = Math.round(
    fragments.reduce((sum, f) => sum + f.power * QUALITY_MULTIPLIER[f.quality], 0)
    * (0.8 + Math.random() * 0.4)
  )

  const rareCount = fragments.filter(f => f.quality === 'rare').length
  const epicCount = fragments.filter(f => f.quality === 'epic').length
  const legendaryCount = fragments.filter(f => f.quality === 'legendary').length
  const effectRate = parseFloat((5 + rareCount * 15 + epicCount * 20 + legendaryCount * 30).toFixed(1))

  const affixChance = resultQuality === 'legendary' ? 0.9 : resultQuality === 'epic' ? 0.6 : resultQuality === 'rare' ? 0.3 : resultQuality === 'uncommon' ? 0.1 : 0.02
  const affixCount = Math.random() < affixChance
    ? (resultQuality === 'legendary' ? rand(2, 3) : resultQuality === 'epic' ? rand(1, 2) : 1)
    : 0
  const affixes: Affix[] = []
  const usedIds = new Set<string>()
  for (let i = 0; i < affixCount; i++) {
    const available = AFFIX_POOL.filter(a => !usedIds.has(a.id))
    if (available.length === 0) break
    const affix = pickRandom(available)
    usedIds.add(affix.id)
    affixes.push({ ...affix, value: affix.value + rand(-3, 8) })
  }

  return {
    id: `hg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: pickRandom(HOURGLASS_NAMES),
    quality: resultQuality,
    timePower,
    specialEffectRate: effectRate,
    affixes,
    fragments,
    createdAt: new Date().toISOString(),
  }
}

function calcPreview(slots: (Fragment | null)[]) {
  const placed = slots.filter((f): f is Fragment => f !== null)
  const timePower = placed.reduce((sum, f) => sum + f.power * QUALITY_MULTIPLIER[f.quality], 0)
  const rareCount = placed.filter(f => f.quality === 'rare').length
  const epicCount = placed.filter(f => f.quality === 'epic').length
  const legendaryCount = placed.filter(f => f.quality === 'legendary').length
  const effectRate = 5 + rareCount * 15 + epicCount * 20 + legendaryCount * 30
  return { timePower: Math.round(timePower), effectRate, count: placed.length }
}

export default function Workshop() {
  const currentPlayer = useGameStore(s => s.currentPlayer)
  const synthesisSlots = useGameStore(s => s.synthesisSlots)
  const setSynthesisSlots = useGameStore(s => s.setSynthesisSlots)
  const isSynthesizing = useGameStore(s => s.isSynthesizing)
  const setIsSynthesizing = useGameStore(s => s.setIsSynthesizing)
  const addHourglassToPlayer = useGameStore(s => s.addHourglassToPlayer)
  const removeFragmentFromPlayer = useGameStore(s => s.removeFragmentFromPlayer)

  const [result, setResult] = useState<HourglassType | null>(null)
  const [showResult, setShowResult] = useState(false)

  const placedFragmentIds = new Set(synthesisSlots.filter((f): f is Fragment => f !== null).map(f => f.id))
  const preview = calcPreview(synthesisSlots)

  const handleFragmentClick = useCallback((fragment: Fragment) => {
    if (placedFragmentIds.has(fragment.id)) return
    const nextSlot = synthesisSlots.findIndex(s => s === null)
    if (nextSlot === -1) return
    const newSlots = [...synthesisSlots]
    newSlots[nextSlot] = fragment
    setSynthesisSlots(newSlots)
  }, [synthesisSlots, placedFragmentIds, setSynthesisSlots])

  const handleRemoveSlot = useCallback((index: number) => {
    const newSlots = [...synthesisSlots]
    newSlots[index] = null
    setSynthesisSlots(newSlots)
  }, [synthesisSlots, setSynthesisSlots])

  const handleClear = useCallback(() => {
    setSynthesisSlots([null, null, null, null, null, null])
  }, [setSynthesisSlots])

  const handleSynthesize = useCallback(() => {
    if (preview.count === 0 || isSynthesizing) return
    setIsSynthesizing(true)
    const fragments = synthesisSlots.filter((f): f is Fragment => f !== null)

    setTimeout(() => {
      const hourglass = generateResultHourglass(fragments)
      if (hourglass) {
        addHourglassToPlayer(hourglass)
        fragments.forEach(f => removeFragmentFromPlayer(f.id))
      }
      setSynthesisSlots([null, null, null, null, null, null])
      setIsSynthesizing(false)
      setResult(hourglass)
      setShowResult(true)
    }, 2000)
  }, [synthesisSlots, isSynthesizing, preview.count, setIsSynthesizing, setSynthesisSlots, addHourglassToPlayer, removeFragmentFromPlayer])

  const HEX_POSITIONS = [
    { row: 0, col: 1 },
    { row: 0, col: 3 },
    { row: 1, col: 0 },
    { row: 1, col: 2 },
    { row: 1, col: 4 },
    { row: 2, col: 1 },
  ]

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      {/* Title */}
      <section className="text-center py-6">
        <h1 className="font-cinzel text-4xl text-gold-400 glow-text tracking-widest">
          时光工坊
        </h1>
        <p className="text-gold-500/50 font-noto mt-2 text-sm">将时间碎片熔铸为永恒的沙漏</p>
      </section>

      {/* Fragment Inventory + Synthesis Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Fragment Inventory */}
        <div className="lg:col-span-1 glass-card p-5">
          <h3 className="text-sm text-gold-400 font-noto mb-3 flex items-center gap-2">
            <Sparkles size={14} />
            碎片仓库 ({currentPlayer.fragments.length})
          </h3>
          <div className="grid grid-cols-2 gap-2 max-h-[500px] overflow-y-auto pr-1">
            {currentPlayer.fragments.map(frag => {
              const isPlaced = placedFragmentIds.has(frag.id)
              return (
                <button
                  key={frag.id}
                  onClick={() => handleFragmentClick(frag)}
                  disabled={isPlaced}
                  className={`text-left p-2.5 rounded-lg border transition-all duration-200 ${
                    isPlaced
                      ? 'opacity-40 cursor-not-allowed border-gray-700 bg-abyss-800/40'
                      : 'cursor-pointer hover:scale-105 hover:shadow-lg bg-abyss-800/60'
                  }`}
                  style={{ borderColor: isPlaced ? undefined : QUALITY_COLORS[frag.quality] }}
                >
                  <p className="text-xs font-medium truncate" style={{ color: QUALITY_COLORS[frag.quality] }}>
                    {frag.name}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span
                      className="text-[9px] px-1 py-0.5 rounded"
                      style={{ backgroundColor: ERA_COLORS[frag.era] + '30', color: ERA_COLORS[frag.era] }}
                    >
                      {frag.era}
                    </span>
                    <span className="text-[9px] text-gray-400">⚡{frag.power}</span>
                  </div>
                  <span
                    className="text-[9px] mt-0.5 inline-block"
                    style={{ color: QUALITY_COLORS[frag.quality] }}
                  >
                    {QUALITY_LABELS[frag.quality]}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Synthesis Area + Preview */}
        <div className="lg:col-span-2 space-y-4">
          {/* Synthesis Slots - Hex Layout */}
          <div className="glass-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm text-gold-400 font-noto flex items-center gap-2">
                <Hourglass size={14} />
                合成阵位
              </h3>
              <button
                onClick={handleClear}
                className="flex items-center gap-1 text-xs text-gray-500 hover:text-gold-400 transition-colors"
              >
                <RotateCcw size={12} />
                清空
              </button>
            </div>

            {/* Hex grid */}
            <div className="flex justify-center">
              <div className="grid grid-cols-6 gap-2" style={{ width: '360px' }}>
                {Array.from({ length: 18 }, (_, idx) => {
                  const slotIdx = HEX_POSITIONS.findIndex(h => h.row * 6 + h.col === idx)
                  const isSlot = slotIdx !== -1
                  const fragment = isSlot ? synthesisSlots[slotIdx] : null

                  if (!isSlot) return <div key={idx} className="w-14 h-14" />

                  return (
                    <div
                      key={idx}
                      className={`w-14 h-14 rounded-xl flex items-center justify-center relative transition-all duration-300 ${
                        fragment
                          ? 'bg-abyss-800/80 border-2'
                          : 'border-2 border-dashed border-gold-500/20 bg-abyss-800/30 hover:border-gold-500/40'
                      }`}
                      style={fragment ? { borderColor: QUALITY_COLORS[fragment.quality] } : undefined}
                    >
                      {fragment ? (
                        <>
                          <div className="text-center">
                            <p className="text-[9px] truncate max-w-[48px]" style={{ color: QUALITY_COLORS[fragment.quality] }}>
                              {fragment.name}
                            </p>
                            <p className="text-[8px] text-gray-400">⚡{fragment.power}</p>
                          </div>
                          <button
                            onClick={() => handleRemoveSlot(slotIdx)}
                            className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-abyss-800 rounded-full flex items-center justify-center text-gray-400 hover:text-red-400 transition-colors border border-gray-700"
                          >
                            <X size={8} />
                          </button>
                        </>
                      ) : (
                        <span className="text-[10px] text-gold-500/30">空位</span>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="glass-card p-5">
            <h3 className="text-sm text-gold-400 font-noto mb-3">合成预览</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-xs text-gray-500 mb-1">预估时光之力</p>
                <p className="text-2xl font-cinzel text-gold-400">{preview.timePower}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-500 mb-1">特效触发率</p>
                <p className="text-2xl font-cinzel text-rift-400">{preview.effectRate}%</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-500 mb-1">放入碎片</p>
                <p className="text-2xl font-cinzel text-gray-300">{preview.count}/6</p>
              </div>
            </div>

            <button
              onClick={handleSynthesize}
              disabled={preview.count === 0 || isSynthesizing}
              className={`mt-4 w-full py-3 rounded-xl font-noto text-sm tracking-wider transition-all duration-300 ${
                preview.count === 0 || isSynthesizing
                  ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                  : 'bg-gradient-to-r from-gold-600 to-gold-500 text-abyss-900 hover:from-gold-500 hover:to-gold-400 animate-glow-pulse'
              }`}
            >
              {isSynthesizing ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-abyss-900 border-t-transparent rounded-full animate-spin" />
                  时光熔铸中...
                </span>
              ) : (
                '开始合成'
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Hourglass Collection */}
      <section className="glass-card p-5">
        <h3 className="text-sm text-gold-400 font-noto mb-4 flex items-center gap-2">
          <Hourglass size={14} />
          沙漏收藏 ({currentPlayer.hourglasses.length})
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {currentPlayer.hourglasses.map(hg => (
            <div
              key={hg.id}
              className="p-4 rounded-xl bg-abyss-800/60 border-2 transition-all hover:scale-[1.02]"
              style={{ borderColor: QUALITY_COLORS[hg.quality] }}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium" style={{ color: QUALITY_COLORS[hg.quality] }}>
                  {hg.name}
                </p>
                <span
                  className="text-[10px] px-2 py-0.5 rounded-full border"
                  style={{ borderColor: QUALITY_COLORS[hg.quality], color: QUALITY_COLORS[hg.quality] }}
                >
                  {QUALITY_LABELS[hg.quality]}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span>时光之力 <span className="text-gold-400">{hg.timePower}</span></span>
                <span>特效 <span className="text-rift-400">{hg.specialEffectRate}%</span></span>
              </div>
              {hg.affixes.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {hg.affixes.map(a => (
                    <span key={a.id} className="text-[10px] text-rift-400 bg-rift-500/10 px-1.5 py-0.5 rounded">
                      {a.name} +{a.value}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Result Modal */}
      {showResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm" onClick={() => setShowResult(false)}>
          <div className="glass-card p-8 max-w-md w-full mx-4 text-center" onClick={e => e.stopPropagation()}>
            {result ? (
              <>
                <div className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center rune-circle"
                  style={{ border: `2px solid ${QUALITY_COLORS[result.quality]}` }}>
                  <Hourglass size={32} style={{ color: QUALITY_COLORS[result.quality] }} />
                </div>
                <h2 className="font-cinzel text-2xl mb-1" style={{ color: QUALITY_COLORS[result.quality] }}>
                  {result.name}
                </h2>
                <span
                  className="inline-block text-xs px-3 py-1 rounded-full border mb-4"
                  style={{ borderColor: QUALITY_COLORS[result.quality], color: QUALITY_COLORS[result.quality] }}
                >
                  {QUALITY_LABELS[result.quality]}
                </span>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="glass-card-static p-3">
                    <p className="text-xs text-gray-500">时光之力</p>
                    <p className="text-xl font-cinzel text-gold-400">{result.timePower}</p>
                  </div>
                  <div className="glass-card-static p-3">
                    <p className="text-xs text-gray-500">特效触发率</p>
                    <p className="text-xl font-cinzel text-rift-400">{result.specialEffectRate}%</p>
                  </div>
                </div>
                {result.affixes.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-2">词缀</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {result.affixes.map(a => (
                        <span key={a.id} className="text-xs text-rift-400 bg-rift-500/10 px-2 py-1 rounded">
                          {a.name} +{a.value}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <p className="text-sm text-gold-400 mb-4">✨ 合成成功！新沙漏已加入收藏</p>
              </>
            ) : (
              <>
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-red-500/10 border-2 border-red-500/30 flex items-center justify-center">
                  <X size={32} className="text-red-400" />
                </div>
                <h2 className="font-cinzel text-xl text-red-400 mb-2">合成失败</h2>
                <p className="text-sm text-gray-400 mb-4">时间碎片在熔铸过程中消散了…</p>
                <p className="text-xs text-gray-500">碎片已消耗，请下次再试</p>
              </>
            )}
            <button
              onClick={() => setShowResult(false)}
              className="mt-4 px-8 py-2 rounded-lg bg-gold-500/20 text-gold-400 text-sm hover:bg-gold-500/30 transition-colors"
            >
              确定
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
