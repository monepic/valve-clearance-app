import React from 'react';
import { BikeConfig } from '../types';
import { Cylinder } from './Cylinder';
import './EngineDiagram.css';

interface Measurements {
  [cylinderIndex: number]: {
    [valveIndex: number]: string;
  };
}

interface EngineDiagramProps {
  config: BikeConfig;
  measurements: Measurements;
  onClearanceChange: (cylinderIndex: number, valveIndex: number, value: string) => void;
}

export const EngineDiagram: React.FC<EngineDiagramProps> = ({ config, measurements, onClearanceChange }) => {
  const svgWidth = config.cylinders.length * 220;
  const svgHeight = 250;

  return (
    <svg width="100%" viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="engine-diagram">
      <text x="10" y="20" className="title-text">{config.model} Valve Clearances (mm)</text>
      {config.cylinders.map((cylinderConfig, index) => (
        <Cylinder
          key={index}
          x={10 + index * 210}
          y={50}
          cylinderIndex={index}
          config={cylinderConfig}
          measurements={measurements[index] || {}}
          onClearanceChange={(valveIndex, value) => onClearanceChange(index, valveIndex, value)}
        />
      ))}
    </svg>
  );
};
