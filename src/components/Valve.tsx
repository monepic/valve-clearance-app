import React from 'react';
import type { ValveMeasurement, ValveSpec } from '../types';
import { SIZES } from '../config/layoutConstants';

interface ValveProps {
  x: number;
  y: number;
  spec: ValveSpec;
  measurement: ValveMeasurement;
  onChange: (field: keyof ValveMeasurement, value: string) => void;
  tablePosition: 'left' | 'right';
}

export const Valve: React.FC<ValveProps> = ({ x, y, spec, measurement, onChange, tablePosition }) => {
  const isIntake = spec.type === 'intake';
  const label = isIntake ? 'IN' : 'EX';
  
  const { clearance, currentShim } = measurement;
  
  const numClearance = parseFloat(clearance);
  const isOutOfSpec = clearance && (numClearance < spec.min || numClearance > spec.max);
  const inSpecText = isOutOfSpec ? 'No' : 'Yes';

  const numCurrentShim = parseFloat(currentShim);
  const targetClearance = (spec.min + spec.max) / 2;
  
  let requiredShimText = '';
  if (!isNaN(numClearance) && !isNaN(numCurrentShim)) {
    const requiredShim = numCurrentShim + numClearance - targetClearance;
    requiredShimText = requiredShim.toFixed(3);
  }

  const tableX = tablePosition === 'right' ? SIZES.TABLE_OFFSET_X_RIGHT : SIZES.TABLE_OFFSET_X_LEFT;
  const tableY = isIntake ? SIZES.TABLE_OFFSET_Y_IN : SIZES.TABLE_OFFSET_Y_EX;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <text x="0" y="-38" textAnchor="middle" className="valve-label">{label}</text>
      <text x="0" y="-25" textAnchor="middle" className="spec-text">
        {spec.min.toFixed(3)}-{spec.max.toFixed(3)}
      </text>
      <circle cx="0" cy="0" r={spec.radius} className={`valve-circle ${isIntake ? 'intake' : 'exhaust'}`} />
      <foreignObject x={tableX} y={tableY} width={SIZES.TABLE_WIDTH} height={SIZES.TABLE_HEIGHT}>
        <table className="info-table">
          <tbody>
            <tr>
              <td>Clearance</td>
              <td>
                <input
                  type="number"
                  step="0.01"
                  value={clearance}
                  onChange={(e) => onChange('clearance', e.target.value)}
                  className={`valve-input ${isOutOfSpec ? 'out-of-spec' : ''} ${ isIntake ? 'intake-input' : 'exhaust-input' }`}
                />
              </td>
            </tr>
            <tr>
              <td>In Spec</td>
              <td className={isOutOfSpec ? 'out-of-spec-text' : ''}>{clearance ? inSpecText : ''}</td>
            </tr>
            <tr>
              <td>Current Shim</td>
              <td>
                <input
                  type="number"
                  step="0.01"
                  value={currentShim}
                  onChange={(e) => onChange('currentShim', e.target.value)}
                  className={`valve-input ${isIntake ? 'intake-input' : 'exhaust-input'}`}
                />
              </td>
            </tr>
            <tr>
              <td>Required Shim</td>
              <td>{requiredShimText}</td>
            </tr>
          </tbody>
        </table>
      </foreignObject>
    </g>
  );
};
