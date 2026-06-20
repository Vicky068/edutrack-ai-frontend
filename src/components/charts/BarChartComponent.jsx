import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

export default function BarChartComponent({ data, xKey='name', bars=[{ dataKey: 'value', fill: '#8884d8' }] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={xKey} />
        <YAxis />
        <Tooltip />
        <Legend />
        {bars.map((b, i) => <Bar key={i} dataKey={b.dataKey} fill={b.fill} />)}
      </BarChart>
    </ResponsiveContainer>
  )
}
