import { useRef } from 'react'
import { FileDown } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
} from 'recharts'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import type { Era } from '@/types'

const ERAS: Era[] = ['远古', '中古', '帝国', '工业', '信息', '未来']
const DIFFICULTIES = ['简单', '普通', '困难', '地狱']

const ERA_DUNGEON_HEAT: Record<string, Record<string, number>> = {}
ERAS.forEach((era) => {
  ERA_DUNGEON_HEAT[era] = {}
  DIFFICULTIES.forEach((diff) => {
    ERA_DUNGEON_HEAT[era][diff] = Math.floor(Math.random() * 91) + 10
  })
})

const SYNTHESIS_DATA = [
  { day: '周一', rate: 65 },
  { day: '周二', rate: 72 },
  { day: '周三', rate: 58 },
  { day: '周四', rate: 80 },
  { day: '周五', rate: 76 },
  { day: '周六', rate: 88 },
  { day: '周日', rate: 82 },
]

const TRADE_DATA = [
  { day: '周一', hourglass: 3200, fragment: 480 },
  { day: '周二', hourglass: 2800, fragment: 520 },
  { day: '周三', hourglass: 3500, fragment: 460 },
  { day: '周四', hourglass: 3100, fragment: 510 },
  { day: '周五', hourglass: 3900, fragment: 550 },
  { day: '周六', hourglass: 4200, fragment: 580 },
  { day: '周日', hourglass: 3700, fragment: 530 },
]

const RADAR_DATA = [
  { dim: '合成力', value: 72 },
  { dim: '探索力', value: 58 },
  { dim: '联赛力', value: 85 },
  { dim: '交易力', value: 64 },
  { dim: '公会力', value: 78 },
  { dim: '收藏力', value: 90 },
]

function getHeatColor(val: number) {
  const t = (val - 10) / 90
  const r = Math.round(t * 255)
  const g = Math.round(t * 200 + (1 - t) * 20)
  const b = Math.round((1 - t) * 180)
  return `rgb(${r}, ${g}, ${b})`
}

const RECHART_TOOLTIP_STYLE = {
  contentStyle: {
    background: 'rgba(26, 10, 46, 0.9)',
    border: '1px solid rgba(212, 168, 67, 0.3)',
    borderRadius: '8px',
    fontSize: '12px',
    color: '#e2e8f0',
  },
  itemStyle: { color: '#e2e8f0' },
  labelStyle: { color: '#d4a843' },
}

export default function Report() {
  const reportRef = useRef<HTMLDivElement>(null)

  const handleExportPDF = async () => {
    if (!reportRef.current) return
    const canvas = await html2canvas(reportRef.current, {
      backgroundColor: '#0a0416',
      scale: 2,
    })
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('p', 'mm', 'a4')
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save('时光报告_第12期.pdf')
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-cinzel text-gold-400 glow-text tracking-wider">时光报告</h1>
          <p className="text-sm text-gray-400 font-noto mt-1">第12期 · 时光产业周报</p>
        </div>
        <button
          onClick={handleExportPDF}
          className="flex items-center gap-2 px-4 py-2 glass-card text-gold-400 hover:text-gold-300 text-sm font-noto transition-colors"
        >
          <FileDown size={16} />
          导出 PDF
        </button>
      </div>

      <div ref={reportRef} className="space-y-6">
        <section className="glass-card-static p-5">
          <h2 className="text-base font-noto text-gold-400 mb-4">时空副本热度图</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left text-gray-500 font-noto pb-2 pr-4">时代 \ 难度</th>
                  {DIFFICULTIES.map((d) => (
                    <th key={d} className="text-center text-gray-500 font-noto pb-2 px-2">{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ERAS.map((era) => (
                  <tr key={era}>
                    <td className="text-gray-300 font-noto py-1.5 pr-4">{era}</td>
                    {DIFFICULTIES.map((diff) => {
                      const val = ERA_DUNGEON_HEAT[era][diff]
                      return (
                        <td key={diff} className="py-1.5 px-2 text-center">
                          <div
                            className="rounded-md py-2 px-1 text-xs font-cinzel"
                            style={{
                              backgroundColor: getHeatColor(val),
                              color: val > 60 ? '#0a0416' : '#e2e8f0',
                            }}
                          >
                            {val}
                          </div>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="glass-card-static p-5">
          <h2 className="text-base font-noto text-gold-400 mb-4">合成成功率曲线</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={SYNTHESIS_DATA}>
                <XAxis dataKey="day" stroke="#6b7280" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <YAxis stroke="#6b7280" tick={{ fill: '#9ca3af', fontSize: 12 }} domain={[0, 100]} unit="%" />
                <Tooltip {...RECHART_TOOLTIP_STYLE} />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#00e5c7"
                  strokeWidth={2}
                  dot={{ fill: '#00e5c7', r: 4 }}
                  activeDot={{ r: 6, fill: '#00e5c7' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="glass-card-static p-5">
          <h2 className="text-base font-noto text-gold-400 mb-4">交易价格趋势</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={TRADE_DATA}>
                <XAxis dataKey="day" stroke="#6b7280" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <YAxis stroke="#6b7280" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <Tooltip {...RECHART_TOOLTIP_STYLE} />
                <Line
                  type="monotone"
                  dataKey="hourglass"
                  name="沙漏均价"
                  stroke="#d4a843"
                  strokeWidth={2}
                  dot={{ fill: '#d4a843', r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="fragment"
                  name="碎片均价"
                  stroke="#00e5c7"
                  strokeWidth={2}
                  dot={{ fill: '#00e5c7', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="glass-card-static p-5">
          <h2 className="text-base font-noto text-gold-400 mb-4">时光能量雷达</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={RADAR_DATA}>
                <PolarGrid stroke="rgba(212,168,67,0.2)" />
                <PolarAngleAxis dataKey="dim" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <Radar
                  name="能量值"
                  dataKey="value"
                  stroke="#d4a843"
                  fill="rgba(212,168,67,0.15)"
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  )
}
