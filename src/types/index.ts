export interface ValveSpec {
  type: 'intake' | 'exhaust';
  min: number; // in mm
  max: number; // in mm
}

export interface CylinderConfig {
  valves: ValveSpec[];
}

export interface BikeConfig {
  model: string;
  cylinders: CylinderConfig[];
}
