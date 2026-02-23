import { BikeConfig } from '../types';

// Example: Inline-4 Cylinder, 16-valve engine
export const defaultConfig: BikeConfig = {
  model: 'Sample Inline-4 DOHC',
  cylinders: [
    {
      // Cylinder 1
      valves: [
        { type: 'intake', min: 0.10, max: 0.20 },
        { type: 'intake', min: 0.10, max: 0.20 },
        { type: 'exhaust', min: 0.20, max: 0.30 },
        { type: 'exhaust', min: 0.20, max: 0.30 },
      ],
    },
    {
      // Cylinder 2
      valves: [
        { type: 'intake', min: 0.10, max: 0.20 },
        { type: 'intake', min: 0.10, max: 0.20 },
        { type: 'exhaust', min: 0.20, max: 0.30 },
        { type: 'exhaust', min: 0.20, max: 0.30 },
      ],
    },
    {
      // Cylinder 3
      valves: [
        { type: 'intake', min: 0.10, max: 0.20 },
        { type: 'intake', min: 0.10, max: 0.20 },
        { type: 'exhaust', min: 0.20, max: 0.30 },
        { type: 'exhaust', min: 0.20, max: 0.30 },
      ],
    },
    {
      // Cylinder 4
      valves: [
        { type: 'intake', min: 0.10, max: 0.20 },
        { type: 'intake', min: 0.10, max: 0.20 },
        { type: 'exhaust', min: 0.20, max: 0.30 },
        { type: 'exhaust', min: 0.20, max: 0.30 },
      ],
    },
  ],
};
