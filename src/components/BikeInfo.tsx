import React from 'react';
import type { BikeConfig } from '../types';
import { SIZES } from '../config/layoutConstants';

interface BikeInfoProps {
  x: number;
  y: number;
  config: BikeConfig;
  onConfigChange: (field: keyof BikeConfig, value: string) => void;
  date: string;
  mileage: string;
  onDateChange: (value: string) => void;
  onMileageChange: (value: string) => void;
}

export const BikeInfo: React.FC<BikeInfoProps> = ({
  x,
  y,
  config,
  onConfigChange,
  date,
  mileage,
  onDateChange,
  onMileageChange,
}) => {
  const tableWidth = SIZES.BIKE_INFO_TABLE_WIDTH;
  const tableHeight = 150;

  return (
    <foreignObject x={x} y={y} width={tableWidth} height={tableHeight}>
      <div className="bike-info-container">
        <table className="bike-info-table">
          <tbody>
            <tr>
              <td>Cylinders</td>
              <td>
                <input
                  type="number"
                  min="1"
                  value={config.cylinderCount}
                  onChange={(e) => onConfigChange('cylinderCount', e.target.value)}
                />
              </td>
            </tr>
            <tr>
              <td>Intake Min (mm)</td>
              <td>
                <input
                  type="number"
                  step="0.01"
                  value={config.intakeMinClearance}
                  onChange={(e) => onConfigChange('intakeMinClearance', e.target.value)}
                />
              </td>
            </tr>
            <tr>
              <td>Intake Max (mm)</td>
              <td>
                <input
                  type="number"
                  step="0.01"
                  value={config.intakeMaxClearance}
                  onChange={(e) => onConfigChange('intakeMaxClearance', e.target.value)}
                />
              </td>
            </tr>
            <tr>
              <td>Exhaust Min (mm)</td>
              <td>
                <input
                  type="number"
                  step="0.01"
                  value={config.exhaustMinClearance}
                  onChange={(e) => onConfigChange('exhaustMinClearance', e.target.value)}
                />
              </td>
            </tr>
            <tr>
              <td>Exhaust Max (mm)</td>
              <td>
                <input
                  type="number"
                  step="0.01"
                  value={config.exhaustMaxClearance}
                  onChange={(e) => onConfigChange('exhaustMaxClearance', e.target.value)}
                />
              </td>
            </tr>
          </tbody>
        </table>
        <table className="bike-info-table">
          <tbody>
            <tr>
              <td>Date</td>
              <td>
                <input type="date" value={date} onChange={(e) => onDateChange(e.target.value)} />
              </td>
            </tr>
            <tr>
              <td>Mileage</td>
              <td>
                <input type="text" value={mileage} onChange={(e) => onMileageChange(e.target.value)} />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </foreignObject>
  );
};
