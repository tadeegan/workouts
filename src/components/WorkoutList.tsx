import { workouts, getTotalDuration } from '../data/workouts';
import type { Workout } from '../data/workouts';

interface WorkoutListProps {
  onSelectWorkout: (workout: Workout) => void;
}

export function WorkoutList({ onSelectWorkout }: WorkoutListProps) {
  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    return `${mins} min`;
  };

  return (
    <div className="workout-list">
      <h1 className="app-title">Workout Timer</h1>
      <p className="app-subtitle">Choose a workout to get started</p>

      <div className="workouts-grid">
        {workouts.map((workout) => (
          <button
            key={workout.id}
            className="workout-card"
            onClick={() => onSelectWorkout(workout)}
          >
            <h2 className="workout-card-title">{workout.name}</h2>
            <p className="workout-card-description">{workout.description}</p>
            <div className="workout-card-meta">
              <span className="workout-duration">
                {formatDuration(getTotalDuration(workout))}
              </span>
              <span className="workout-exercises">
                {workout.exercises.length} exercises
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
