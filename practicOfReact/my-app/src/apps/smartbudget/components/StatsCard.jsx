import React from 'react';
import { Card } from 'antd';

export default function StatsCard({ title, value, subtitle }) {
  return (
    <Card className="sb-stats-card">
      <div className="sb-stats-top">
        <div className="sb-stats-value">{value}</div>
      </div>
      <div className="sb-stats-title">{title}</div>
      {subtitle && <div className="sb-stats-sub">{subtitle}</div>}
    </Card>
  );
}
