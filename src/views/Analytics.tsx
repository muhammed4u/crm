import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { Award, DollarSign, Percent, BarChart3, TrendingUp, Star } from 'lucide-react';

export const Analytics: React.FC = () => {
  const [hoveredSegmentIndex, setHoveredSegmentIndex] = useState<number | null>(null);
  const { deals, formatCurrency } = useCRM();

  // 1. Calculations
  const wonDeals = deals.filter(d => d.stage === 'Won');
  const lostDeals = deals.filter(d => d.stage === 'Lost');
  const totalWonValue = wonDeals.reduce((sum, d) => sum + d.value, 0);

  const avgDealValue = wonDeals.length > 0 ? totalWonValue / wonDeals.length : 0;
  
  const totalClosedCount = wonDeals.length + lostDeals.length;
  const conversionRate = totalClosedCount > 0 
    ? (wonDeals.length / totalClosedCount) * 100 
    : 0;

  // 2. SVG Donut Chart setup (Deals by Stage)
  const stagesList = [
    { key: 'Lead', label: 'Leads', color: '#f59e0b' },
    { key: 'Contacted', label: 'Contacted', color: '#0ea5e9' },
    { key: 'Proposal', label: 'Proposal', color: '#6366f1' },
    { key: 'Negotiation', label: 'Negotiation', color: '#818cf8' },
    { key: 'Won', label: 'Won', color: '#10b981' },
    { key: 'Lost', label: 'Lost', color: '#f43f5e' }
  ];

  const stageCounts = stagesList.map(st => {
    const count = deals.filter(d => d.stage === st.key).length;
    return { ...st, count };
  });

  const totalDealsCount = deals.length;
  
  // Donut Math
  // Radius = 50, Circumference = 2 * PI * r = 314.159
  const radius = 50;
  const circ = 2 * Math.PI * radius;
  
  let accumulatedPercent = 0;

  const donutSegments = stageCounts
    .filter(sc => sc.count > 0)
    .map(sc => {
      const percentage = (sc.count / totalDealsCount);
      const strokeLength = percentage * circ;
      const strokeOffset = circ - (accumulatedPercent * circ);
      
      accumulatedPercent += percentage;

      return {
        ...sc,
        strokeLength,
        strokeOffset,
        percentageLabel: (percentage * 100).toFixed(0) + '%'
      };
    });

  // 3. SVG Bar Chart Setup (Revenue by Company)
  // Group won deals by company name
  const companyRevenueMap: { [company: string]: number } = {};
  wonDeals.forEach(d => {
    companyRevenueMap[d.company] = (companyRevenueMap[d.company] || 0) + d.value;
  });

  const companyRevenueList = Object.entries(companyRevenueMap)
    .map(([name, val]) => ({ name, val }))
    .sort((a, b) => b.val - a.val)
    .slice(0, 5); // top 5 companies

  const maxBarValue = companyRevenueList.length > 0 
    ? Math.max(...companyRevenueList.map(c => c.val), 50000) 
    : 50000;

  return (
    <div className="view-container">
      {/* Page Header */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 className="page-title" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.75rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Performance & Analytics</h2>
          <p className="page-subtitle" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Detailed graphs tracking conversion success rates, pipeline distribution, and revenues.</p>
        </div>
      </div>

      {/* Analytics KPI Summary */}
      <div className="analytics-summary-cards">
        <div className="card stat-card">
          <div className="stat-info">
            <span className="stat-label">Conversion Win Rate</span>
            <span className="stat-value">{conversionRate.toFixed(1)}%</span>
            <span className="stat-change up">
              <Percent size={14} />
              <span>Excellent win ratio</span>
            </span>
          </div>
          <div className="stat-icon-box primary">
            <Award size={24} />
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-info">
            <span className="stat-label">Avg Won Deal Value</span>
            <span className="stat-value">{formatCurrency(avgDealValue)}</span>
            <span className="stat-change up">
              <DollarSign size={14} />
              <span>+4.2% vs last quarter</span>
            </span>
          </div>
          <div className="stat-icon-box success">
            <Star size={24} />
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-info">
            <span className="stat-label">Total Closed Revenue</span>
            <span className="stat-value">{formatCurrency(totalWonValue)}</span>
            <span className="stat-change up">
              <TrendingUp size={14} />
              <span>Positive growth yield</span>
            </span>
          </div>
          <div className="stat-icon-box info">
            <BarChart3 size={24} />
          </div>
        </div>
      </div>

      {/* Two Column Visual Charts Section */}
      <div className="dashboard-main-grid">
        {/* Donut Chart: Deals Distribution */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="card-title" style={{ width: '100%' }}>Pipeline Deals Distribution</div>
          
          {totalDealsCount > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', flex: 1, justifyContent: 'center' }}>
              <svg viewBox="0 0 160 160" style={{ width: '180px', height: '180px', transform: 'rotate(-90deg)' }}>
                {donutSegments.map((segment, idx) => {
                  const isHovered = hoveredSegmentIndex === idx;
                  const isAnyHovered = hoveredSegmentIndex !== null;
                  return (
                    <circle
                      key={idx}
                      cx="80"
                      cy="80"
                      r={radius}
                      className="donut-segment"
                      stroke={segment.color}
                      strokeDasharray={`${segment.strokeLength} ${circ - segment.strokeLength}`}
                      strokeDashoffset={segment.strokeOffset}
                      onMouseEnter={() => setHoveredSegmentIndex(idx)}
                      onMouseLeave={() => setHoveredSegmentIndex(null)}
                      style={{
                        strokeWidth: isHovered ? 18 : 14,
                        opacity: isAnyHovered && !isHovered ? 0.4 : 1,
                        transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    />
                  );
                })}
                
                {/* Center text overlay */}
                <g style={{ transform: 'rotate(90deg) translate(80px, -80px)', transformOrigin: '80px 80px', pointerEvents: 'none' }}>
                  <text 
                    x="80" 
                    y="75" 
                    className="donut-center-text" 
                    style={{ 
                      fontSize: '18px', 
                      fontWeight: 800, 
                      fill: hoveredSegmentIndex !== null ? donutSegments[hoveredSegmentIndex].color : 'var(--text-primary)',
                      transition: 'fill 0.2s ease, font-size 0.2s ease'
                    }}
                  >
                    {hoveredSegmentIndex !== null ? donutSegments[hoveredSegmentIndex].count : totalDealsCount}
                  </text>
                  <text 
                    x="80" 
                    y="93" 
                    className="donut-center-subtext" 
                    style={{ 
                      fontSize: '7.5px', 
                      fontWeight: 700,
                      fill: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}
                  >
                    {hoveredSegmentIndex !== null ? donutSegments[hoveredSegmentIndex].label : 'Total Deals'}
                  </text>
                </g>
              </svg>

              {/* Legends */}
              <div className="chart-legend" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1rem', justifyContent: 'center', marginTop: '1.25rem' }}>
                {donutSegments.map((stage, idx) => {
                  const isHovered = hoveredSegmentIndex === idx;
                  const isAnyHovered = hoveredSegmentIndex !== null;
                  return (
                    <div 
                      key={idx} 
                      className={`legend-item ${isHovered ? 'active' : ''}`}
                      onMouseEnter={() => setHoveredSegmentIndex(idx)}
                      onMouseLeave={() => setHoveredSegmentIndex(null)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.375rem',
                        fontSize: '0.825rem',
                        cursor: 'pointer',
                        padding: '0.25rem 0.5rem',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: isHovered ? 'var(--bg-tertiary)' : 'transparent',
                        opacity: isAnyHovered && !isHovered ? 0.5 : 1,
                        transition: 'all 0.2s ease',
                        border: isHovered ? '1px solid var(--border-color)' : '1px solid transparent',
                      }}
                    >
                      <span className="legend-color" style={{ width: '8px', height: '8px', borderRadius: '50%', display: 'inline-block', backgroundColor: stage.color }} />
                      <span style={{ color: isHovered ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: isHovered ? 700 : 500 }}>
                        {stage.label}: <strong style={{ color: 'var(--text-primary)' }}>{stage.count}</strong>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
              No deals data available to display chart.
            </div>
          )}
        </div>

        {/* Bar Chart: Revenue by Client Company */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="card-title">Top 5 Clients by Closed Revenue</div>
          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem', justifyContent: 'center', minHeight: '260px' }}>
            {companyRevenueList.map((company, idx) => {
              const widthPercentage = (company.val / maxBarValue) * 100;
              return (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem' }}>
                    <span style={{ fontWeight: 600 }}>{company.name}</span>
                    <span style={{ fontWeight: 700, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>
                      {formatCurrency(company.val)}
                    </span>
                  </div>
                  <div style={{ height: '14px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        width: `${widthPercentage}%`, 
                        height: '100%', 
                        background: 'linear-gradient(90deg, var(--primary) 0%, var(--primary-hover) 100%)', 
                        borderRadius: 'var(--radius-sm)',
                        transition: 'width 0.8s ease-out' 
                      }} 
                    />
                  </div>
                </div>
              );
            })}
            {companyRevenueList.length === 0 && (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                No won deals have been closed yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
