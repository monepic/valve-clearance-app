export interface ValveSpec {
  type: 'intake' | 'exhaust';
  min: number; // in mm
  max: number; // in mm
  radius: number;
}

export interface CylinderConfig {
  valves: ValveSpec[];
}

export interface ExpandedBikeConfig {
  model: string;
  cylinders: CylinderConfig[];
}

export interface BikeConfig {
  model: string;
  cylinderCount: number | string;
  exhaustMinClearance: number | string;
  exhaustMaxClearance: number | string;
  intakeMinClearance: number | string;
  intakeMaxClearance: number | string;
}

export interface ValveMeasurement {
  clearance: string;
  currentShim: string;
}

export interface Measurements {
  [cylinderIndex: number]: {
    [valveIndex: number]: ValveMeasurement;
  };
}
