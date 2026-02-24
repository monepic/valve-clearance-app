import React, { useState, useEffect, useRef } from 'react';
import type { ExpandedBikeConfig, Measurements, ValveMeasurement, BikeConfig } from '../types';
import { Cylinder } from './Cylinder';
import { BikeInfo } from './BikeInfo';
import { SIZES } from '../config/layoutConstants';
import './EngineDiagram.css';

interface EngineDiagramProps {
  bikeConfig: BikeConfig;
  onBikeConfigChange: (field: keyof BikeConfig, value: string) => void;
  config: ExpandedBikeConfig;
  measurements: Measurements;
  onMeasurementChange: (
    cylinderIndex: number,
    valveIndex: number,
    field: keyof ValveMeasurement,
    value: string
  ) => void;
  date: string;
  mileage: string;
  onDateChange: (value: string) => void;
  onMileageChange: (value: string) => void;
}

export const EngineDiagram: React.FC<EngineDiagramProps> = ({
  bikeConfig,
  onBikeConfigChange,
  config,
  measurements,
  onMeasurementChange,
  date,
  mileage,
  onDateChange,
  onMileageChange,
}) => {
  const [isTitleEditing, setIsTitleEditing] = useState(false);
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isTitleEditing) {
      titleInputRef.current?.focus();
    }
  }, [isTitleEditing]);

  const svgHeight = SIZES.SVG_HEIGHT;
  const cylWidth = SIZES.CYLINDER_WIDTH;
  const margin = SIZES.CYLINDER_SPACING;
  const sidePadding = SIZES.SIDE_PADDING;

  const cylindersWidth =
    config.cylinders.length * cylWidth + (config.cylinders.length > 1 ? (config.cylinders.length - 1) * margin : 0);

  // Offset cylinders to account for tables sticking out on the left.
  const tableOutdent = Math.abs(SIZES.VALVE_COL_X_LEFT + SIZES.TABLE_OFFSET_X_LEFT);

  const svgWidthInitial = 2*sidePadding + tableOutdent + cylindersWidth

  const minWidth = 1000;
  const extraPadding = Math.max(0, minWidth - svgWidthInitial) / 2

  const svgWidth = svgWidthInitial + 2*extraPadding

  const xCylindersStart = extraPadding + sidePadding + tableOutdent;

  const xBikeInfo = svgWidth - sidePadding - SIZES.BIKE_INFO_TABLE_WIDTH;

  return (
    <svg width="100%" viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="engine-diagram">
      {isTitleEditing ? (
        <foreignObject x={sidePadding} y={10} width="700" height="40">
          <div className="title-container">
            <input
              ref={titleInputRef}
              type="text"
              className="title-input"
              value={bikeConfig.model}
              onChange={(e) => onBikeConfigChange('model', e.target.value)}
              onBlur={() => setIsTitleEditing(false)}
              style={{ width: `${bikeConfig.model.length + 2}ch` }}
            />
            <span> Valve Clearances (mm)</span>
          </div>
        </foreignObject>
      ) : (
        <text
          x={sidePadding}
          y={30}
          className="title-text"
          onClick={() => setIsTitleEditing(true)}
        >
          {`${bikeConfig.model} Valve Clearances (mm)`}
        </text>
      )}
      <BikeInfo
        x={xBikeInfo}
        y={10}
        config={bikeConfig}
        onConfigChange={onBikeConfigChange}
        date={date}
        mileage={mileage}
        onDateChange={onDateChange}
        onMileageChange={onMileageChange}
      />
      {config.cylinders.map((cylinderConfig, index) => (
        <Cylinder
          key={index}
          x={xCylindersStart + index * (cylWidth + margin)}
          y={SIZES.CYLINDERS_Y_OFFSET}
          cylinderIndex={index}
          config={cylinderConfig}
          measurements={measurements[index] || {}}
          onMeasurementChange={(valveIndex, field, value) =>
            onMeasurementChange(index, valveIndex, field, value)
          }
        />
      ))}
    </svg>
  );
};
