import React from 'react';
import { CylinderConfig } from '../types';
import { Valve } from './Valve';

interface CylinderProps {
  x: number;
  y: number;
  cylinderIndex: number;
  config: CylinderConfig;
  measurements: Record<number, string>;
  onClearanceChange: (valveIndex: number, value: string) => void;
}

export const Cylinder: React.FC<CylinderProps> = ({ x, y, cylinderIndex, config, measurements, onClearanceChange }) => {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="0" y="0" width="200" height="150" className="cylinder-rect" />
      <text x="100" y="20" textAnchor="middle" className="cylinder-label">
        Cylinder #{cylinderIndex + 1}
      </text>
      {config.valves.map((valveSpec, valveIndex) => (
        <Valve
          key={valveIndex}
          // Simple layout: position valves in a grid
          x={50 + (valveIndex % 2) * 100}
          y={valveIndex < 2 ? 60 : 110}
          spec={valveSpec}
          measuredValue={measurements[valveIndex] || ''}
          onChange={(value) => onClearanceChange(valveIndex, value)}
        />
      ))}
    </g>
  );
};
