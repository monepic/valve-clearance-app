import React from 'react';
import type { CylinderConfig, ValveMeasurement } from '../types';
import { Valve } from './Valve';
import { SIZES } from '../config/layoutConstants';

interface CylinderProps {
  x: number;
  y: number;
  cylinderIndex: number;
  config: CylinderConfig;
  measurements: Record<number, ValveMeasurement>;
  onMeasurementChange: (valveIndex: number, field: keyof ValveMeasurement, value: string) => void;
}

export const Cylinder: React.FC<CylinderProps> = ({ x, y, cylinderIndex, config, measurements, onMeasurementChange }) => {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <text x={SIZES.CYLINDER_CENTER_X} y={SIZES.CYLINDER_LABEL_Y} textAnchor="middle" className="cylinder-label">
        Cylinder #{cylinderIndex + 1}
      </text>
      <circle cx={SIZES.CYLINDER_CENTER_X} cy={SIZES.CYLINDER_CENTER_Y} r={SIZES.CYLINDER_RADIUS} className="cylinder-rect" />
      {config.valves.map((valveSpec, valveIndex) => {
        const isRightSide = valveIndex % 2 !== 0;
        return (
          <Valve
            key={valveIndex}
            // Simple layout: position valves in a grid
            x={isRightSide ? SIZES.VALVE_COL_X_RIGHT : SIZES.VALVE_COL_X_LEFT}
            y={valveSpec.type === 'exhaust' ? SIZES.VALVE_ROW_Y_EX : SIZES.VALVE_ROW_Y_IN}
            spec={valveSpec}
            measurement={measurements[valveIndex] || { clearance: '', currentShim: '' }}
            onChange={(field, value) => onMeasurementChange(valveIndex, field, value)}
            tablePosition={isRightSide ? 'right' : 'left'}
          />
        );
      })}
    </g>
  );
};
