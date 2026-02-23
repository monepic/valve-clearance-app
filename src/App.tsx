import { useState } from 'react';
import { EngineDiagram } from './components/EngineDiagram';
import { defaultConfig } from './config/bikeConfig';
import './App.css';

// Define the shape of our state
interface Measurements {
  [cylinderIndex: number]: {
    [valveIndex: number]: string;
  };
}

function App() {
  const [measurements, setMeasurements] = useState<Measurements>({});

  const handleClearanceChange = (cylinderIndex: number, valveIndex: number, value: string) => {
    setMeasurements(prev => ({
      ...prev,
      [cylinderIndex]: {
        ...prev[cylinderIndex],
        [valveIndex]: value,
      },
    }));
  };

  return (
    <div className="App">
      <EngineDiagram
        config={defaultConfig}
        measurements={measurements}
        onClearanceChange={handleClearanceChange}
      />
    </div>
  );
}

export default App;
