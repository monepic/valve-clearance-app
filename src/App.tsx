import { useMemo } from 'react';
import { EngineDiagram } from './components/EngineDiagram';
import { useLocalStorage } from './hooks/useLocalStorage';
import './App.css';
import type {
  Measurements,
  ValveMeasurement,
  BikeConfig,
  ExpandedBikeConfig,
  ValveSpec,
} from './types';
import { SIZES } from './config/layoutConstants';

const expandConfig = (config: BikeConfig): ExpandedBikeConfig => {
  const cylinderCount = typeof config.cylinderCount === 'string' ? parseInt(config.cylinderCount, 10) : config.cylinderCount;
  const safeCylinderCount = isNaN(cylinderCount) ? 1 : Math.max(1, cylinderCount);

  const cylinders = Array.from({ length: safeCylinderCount }, () => {
    // 2 exhaust valves, 2 intake valves, per cylinder.
    const exhaustValves: ValveSpec[] = Array.from({ length: 2 }, () => ({
      type: 'exhaust',
      min: Number(config.exhaustMinClearance) || 0,
      max: Number(config.exhaustMaxClearance) || 0,
      radius: SIZES.VALVE_RADIUS_EXHAUST,
    }));
    const intakeValves: ValveSpec[] = Array.from({ length: 2 }, () => ({
      type: 'intake',
      min: Number(config.intakeMinClearance) || 0,
      max: Number(config.intakeMaxClearance) || 0,
      radius: SIZES.VALVE_RADIUS_INTAKE,
    }));
    return {
      valves: [...exhaustValves, ...intakeValves],
    };
  });

  return {
    model: String(config.model),
    cylinders,
  };
};

const initialBikeConfig: BikeConfig = {
  model: "Triumph Daytona 675 2012",
  cylinderCount: 3,
  exhaustMinClearance: 0.325,
  exhaustMaxClearance: 0.375,
  intakeMinClearance: 0.10,
  intakeMaxClearance: 0.20
};

function App() {
  const [bikeConfig, setBikeConfig] = useLocalStorage<BikeConfig>('bikeConfig', initialBikeConfig);
  const [measurements, setMeasurements] = useLocalStorage<Measurements>('measurements', {});
  const [date, setDate] = useLocalStorage<string>('date', new Date().toISOString().slice(0, 10));
  const [mileage, setMileage] = useLocalStorage<string>('mileage', '');

  const expandedConfig = useMemo(() => expandConfig(bikeConfig), [bikeConfig]);

  const handleBikeConfigChange = (field: keyof BikeConfig, value: string) => {
    if (field === 'cylinderCount') {
      const numValue = parseInt(value, 10);
      // Allow empty string to let user clear the field.
      // For numbers, only update if they are valid (>= 1).
      if (value === '' || (!isNaN(numValue) && numValue >= 1)) {
        setBikeConfig(prev => ({ ...prev, [field]: value }));
      }
      // Implicitly ignore invalid numbers like 0, -1, etc. by not updating state.
      return;
    }

    setBikeConfig(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleMeasurementChange = (
    cylinderIndex: number,
    valveIndex: number,
    field: keyof ValveMeasurement,
    value: string
  ) => {
    setMeasurements(prev => {
      const prevMeasurement = prev[cylinderIndex]?.[valveIndex] || { clearance: '', currentShim: '' };
      return {
        ...prev,
        [cylinderIndex]: {
          ...prev[cylinderIndex],
          [valveIndex]: {
            ...prevMeasurement,
            [field]: value,
          },
        },
      };
    });
  };

  const handleClearMeasurements = () => {
    if (window.confirm('Are you sure you want to clear all measurements, date, and mileage?')) {
      setMeasurements({});
      setDate(new Date().toISOString().slice(0, 10));
      setMileage('');
    }
  };

  return (
    <div className="App">
      <div className="controls">
        <button className="print-button" onClick={() => window.print()}>
          Print
        </button>
        <button className="clear-button" onClick={handleClearMeasurements}>
          Clear Measurements
        </button>
      </div>
      <EngineDiagram
        bikeConfig={bikeConfig}
        onBikeConfigChange={handleBikeConfigChange}
        config={expandedConfig}
        measurements={measurements}
        onMeasurementChange={handleMeasurementChange}
        date={date}
        mileage={mileage}
        onDateChange={setDate}
        onMileageChange={setMileage}
      />
    </div>
  );
}

export default App;
