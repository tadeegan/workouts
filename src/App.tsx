import { useState } from 'react';
import type { Workout } from './data/workouts';
import { WorkoutList } from './components/WorkoutList';
import { WorkoutTimer } from './components/WorkoutTimer';
import './App.css';

function App() {
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);

  const handleSelectWorkout = (workout: Workout) => {
    setSelectedWorkout(workout);
  };

  const handleBack = () => {
    setSelectedWorkout(null);
  };

  return (
    <div className="app">
      {selectedWorkout ? (
        <WorkoutTimer workout={selectedWorkout} onBack={handleBack} />
      ) : (
        <WorkoutList onSelectWorkout={handleSelectWorkout} />
      )}
    </div>
  );
}

export default App;
