import React, { useState, useMemo } from 'react';
import { 
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar
} from 'recharts';
import { Battery, Sun, Zap, Clock, Activity } from 'lucide-react';

const rawData = [
  { time: "4:00 AM", chargingW: 0, currentA: 0, battery: 100, loadKw: 0, pvPower: 0 },
  { time: "5:00 AM", chargingW: 0, currentA: 0, battery: 100, loadKw: 0, pvPower: 0 },
  { time: "6:00 AM", chargingW: 0, currentA: 0, battery: 100, loadKw: 1.8, pvPower: 51 },
  { time: "6:30 AM", chargingW: 0, currentA: 0, battery: 95.30, loadKw: 1.14, pvPower: 51 },
  { time: "7:00 AM", chargingW: 0, currentA: 0, battery: 90.40, loadKw: 1.37, pvPower: 51 },
  { time: "7:30 AM", chargingW: 0, currentA: 0, battery: 85.60, loadKw: 2.46, pvPower: 50 },
  { time: "8:00 AM", chargingW: 0, currentA: 0, battery: 75.12, loadKw: 1.08, pvPower: 50 },
  { time: "8:30 AM", chargingW: 0, currentA: 0, battery: 70.52, loadKw: 1.06, pvPower: 50 },
  { time: "9:00 AM", chargingW: 0, currentA: 0, battery: 67.93, loadKw: 0, pvPower: 0 },
  { time: "9:30 AM", chargingW: 0, currentA: 0, battery: 62.14, loadKw: 0, pvPower: 0 },
  { time: "10:00 AM", chargingW: 244, currentA: 5.08, battery: 64.42, loadKw: 0, pvPower: 0 },
  { time: "10:30 AM", chargingW: 297.6, currentA: 6.2, battery: 65.98, loadKw: 0, pvPower: 0 },
  { time: "11:00 AM", chargingW: 214, currentA: 6.34, battery: 66.32, loadKw: 0, pvPower: 0 },
  { time: "11:30 AM", chargingW: 972.5, currentA: 20.3, battery: 67.83, loadKw: 0, pvPower: 0 },
  { time: "12:00 PM", chargingW: 1108.8, currentA: 23.1, battery: 68.91, loadKw: 0, pvPower: 0 },
  { time: "12:15 PM", chargingW: 796.8, currentA: 16.6, battery: 70.14, loadKw: 0, pvPower: 0 },
  { time: "12:30 PM", chargingW: 1305.6, currentA: 27.2, battery: 74.42, loadKw: 0, pvPower: 0 },
  { time: "12:45 PM", chargingW: 1497.6, currentA: 31.2, battery: 76.60, loadKw: 0, pvPower: 0 },
  { time: "1:00 PM", chargingW: 897.6, currentA: 18.7, battery: 81.53, loadKw: 0, pvPower: 0 },
  { time: "1:30 PM", chargingW: 572.34, currentA: 11.56, battery: 84.96, loadKw: 0, pvPower: 0 },
  { time: "1:45 PM", chargingW: 1638.7, currentA: 32.65, battery: 91.44, loadKw: 0, pvPower: 0 },
  { time: "2:00 PM", chargingW: 1172.4, currentA: 23.35, battery: 98.69, loadKw: 0, pvPower: 0 },
  { time: "2:15 PM", chargingW: 641.65, currentA: 12.81, battery: 100, loadKw: 0, pvPower: 0 },
  { time: "2:30 PM", chargingW: 0, currentA: 0, battery: 100, loadKw: 0, pvPower: 0 },
  { time: "2:45 PM", chargingW: 0, currentA: 0, battery: 100, loadKw: 0, pvPower: 0 },
  { time: "3:00 PM", chargingW: 0, currentA: 0, battery: 100, loadKw: 0, pvPower: 0 },
].map(d => ({
  ...d,
  loadW: d.loadKw * 1000, // Added W conversion for consistent graphing
}))

const App = () => {
  const [activeTab, setActiveTab] = useState('overview')

  const stats = useMemo(() => {
    const maxCharge = Math.max(...rawData.map(d => d.chargingW))
    const maxLoad = Math.max(...rawData.map(d => d.loadW || 0))
    const minBattery = Math.min(...rawData.map(d => d.battery))
    return { maxCharge, minBattery, maxLoad }
  }, [])

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="tooltip-card">
          <p className="tooltip-label">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="tooltip-row">
              <span style={{ color: entry.color }} className="tooltip-name">
                {entry.name}:
              </span>
              <span className="tooltip-value">
                {entry.value.toLocaleString()} {entry.name.includes('Battery') ? '%' : 'W'}
              </span>
            </div>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="app-shell">
      <div className="app-container">
        <div className="header-row">
          <div>
            <h1>Solar Energy Dashboard</h1>
            <p>System Performance & Power Flow Analysis</p>
          </div>
          <div className="tab-row">
            <button
              onClick={() => setActiveTab('overview')}
              className={activeTab === 'overview' ? 'tab-active' : 'tab'}
            >
              Performance
            </button>
            <button
              onClick={() => setActiveTab('power')}
              className={activeTab === 'power' ? 'tab-active' : 'tab'}
            >
              Power Comparison
            </button>
          </div>
        </div>

        <div className="stats-grid">
          <StatCard icon={<Battery className="stat-icon" />} label="Lowest Battery" value={`${stats.minBattery}%`} color="emerald" />
          <StatCard icon={<Zap className="stat-icon" />} label="Peak Charging" value={`${stats.maxCharge} W`} color="amber" />
          <StatCard icon={<Activity className="stat-icon" />} label="Peak Load" value={`${stats.maxLoad} W`} color="rose" />
          <StatCard icon={<Clock className="stat-icon" />} label="Active Status" value="Online" color="slate" />
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h2>{activeTab === 'overview' ? 'Energy Dynamics Over Time' : 'Power Source vs. Demand'}</h2>
            <div className="legend-row">
              <span className="legend-item battery">Battery %</span>
              <span className="legend-item charge">Charging</span>
              <span className="legend-item load">Load (W)</span>
            </div>
          </div>

          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              {activeTab === 'overview' ? (
                <AreaChart data={rawData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorBatt" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#64748b' }} tickMargin={10} />
                  <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#64748b' }} domain={[0, 100]} label={{ value: 'Battery %', angle: -90, position: 'insideLeft', style: { fill: '#64748b', fontSize: '12px' } }} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#64748b' }} label={{ value: 'Watts (W)', angle: 90, position: 'insideRight', style: { fill: '#64748b', fontSize: '12px' } }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area yAxisId="left" type="monotone" dataKey="battery" name="Battery Charge" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorBatt)" />
                  <Line yAxisId="right" type="stepAfter" dataKey="chargingW" name="Charging Wattage" stroke="#f59e0b" strokeWidth={2.5} dot={false} />
                  <Line yAxisId="right" type="monotone" dataKey="loadW" name="Load Wattage" stroke="#ef4444" strokeWidth={2.5} strokeDasharray="5 5" dot={false} />
                </AreaChart>
              ) : (
                <BarChart data={rawData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="time" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend verticalAlign="top" height={36} />
                  <Bar dataKey="chargingW" name="Charging (W)" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="loadW" name="Load (W)" fill="#ef4444" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="pvPower" name="PV Power (W)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        <div className="table-card">
          <div className="table-header">
            <h3>Detailed Telemetry</h3>
            <span>Note: Load is displayed in Watts (W)</span>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Charging (W)</th>
                  <th>Load (W)</th>
                  <th>Battery (%)</th>
                  <th>PV Power (W)</th>
                </tr>
              </thead>
              <tbody>
                {rawData.map((row, i) => (
                  <tr key={i}>
                    <td>{row.time}</td>
                    <td>{row.chargingW.toFixed(1)}</td>
                    <td>{row.loadW.toLocaleString()}</td>
                    <td>{row.battery}%</td>
                    <td>{row.pvPower > 0 ? row.pvPower : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

const StatCard = ({ icon, label, value, color }) => (
  <div className={`stat-card ${color}`}>
    <div className="stat-card-header">
      {icon}
      <span>{label}</span>
    </div>
    <div className="stat-card-value">{value}</div>
  </div>
)

export default App
