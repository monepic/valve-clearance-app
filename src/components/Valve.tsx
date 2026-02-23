import React from 'react';
import { ValveSpec } from '../types';

interface ValveProps {
  x: number;
  y: number;
  spec: ValveSpec;
  measuredValue: string;
  onChange: (value: string) => void;
}

export const Valve: React.FC<ValveProps> = ({ x, y, spec, measuredValue, onChange }) => {
  const isIntake = spec.type === 'intake';
  const label = isIntake ? 'IN' : 'EX';
  
  // Basic validation for styling
  const numValue = parseFloat(measuredValue);
  const isOutOfSpec = measuredValue && (numValue < spec.min || numValue > spec.max);

  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx="0" cy="0" r="20" className={`valve-circle ${isIntake ? 'intake' : 'exhaust'}`} />
      <text x="0" y="-25" textAnchor="middle" className="valve-label">{label}</text>
      <text x="0" y="35" textAnchor="middle" className="spec-text">
        {spec.min.toFixed(2)}-{spec.max.toFixed(2)}
      </text>

      <foreignObject x="-25" y="45" width="50" height="25">
        <input
          type="number"
          step="0.01"
          value={measuredValue}
          onChange={(e) => onChange(e.target.value)}
          className={`clearance-input ${isOutOfSpec ? 'out-of-spec' : ''}`}
        />
      </foreignObject>
    </g>
  );
};
