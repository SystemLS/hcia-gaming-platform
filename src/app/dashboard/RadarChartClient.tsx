'use client'

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { useEffect, useState } from 'react'

export default function RadarChartClient({ data }: { data: any[] }) {
  const [isMounted, setIsMounted] = useState(false)

  // Avoid hydration mismatch since Recharts heavily relies on window
  useEffect(() => {
    setTimeout(() => setIsMounted(true), 0)
  }, [])

  if (!isMounted) return <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>A Carregar Gráfico...</div>

  if (data.length === 0) return <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text3)' }}>Ainda não há dados suficientes para gerar o gráfico.</div>

  return (
    <div style={{ width: '100%', height: '300px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="var(--border2)" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text2)', fontSize: 12 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'var(--text3)' }} />
          <Radar name="Proficiência" dataKey="A" stroke="var(--blue)" fill="var(--blue)" fillOpacity={0.4} />
          <Tooltip 
            contentStyle={{ backgroundColor: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }} 
            itemStyle={{ color: 'var(--blue)' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
