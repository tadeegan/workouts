import { useState, useEffect, useCallback, useRef } from 'react';
import { getTotalDuration } from '../data/workouts';
import type { Workout } from '../data/workouts';
import {
  playWarningSound,
  playTransitionSound,
  playCompleteSound,
  initAudio,
} from '../utils/sounds';

interface WorkoutTimerProps {
  workout: Workout;
  onBack: () => void;
}

type TimerState = 'ready' | 'running' | 'paused' | 'complete';

const WARNING_TIME = 15; // seconds remaining when warning plays

export function WorkoutTimer({ workout, onBack }: WorkoutTimerProps) {
  const [timerState, setTimerState] = useState<TimerState>('ready');
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [exerciseTimeRemaining, setExerciseTimeRemaining] = useState(
    workout.exercises[0]?.durationSeconds ?? 60
  );
  const [totalElapsed, setTotalElapsed] = useState(0);

  const warningPlayedRef = useRef(false);
  const totalDuration = getTotalDuration(workout);
  const currentExercise = workout.exercises[currentExerciseIndex];

  // Reset warning flag when exercise changes
  useEffect(() => {
    warningPlayedRef.current = false;
  }, [currentExerciseIndex]);

  // Timer logic
  useEffect(() => {
    if (timerState !== 'running') return;

    const interval = setInterval(() => {
      setExerciseTimeRemaining((prev) => {
        const newTime = prev - 1;

        // Play warning sound at 15 seconds remaining
        if (newTime === WARNING_TIME && !warningPlayedRef.current) {
          warningPlayedRef.current = true;
          playWarningSound();
        }

        // Time's up for this exercise
        if (newTime <= 0) {
          // Check if there are more exercises
          if (currentExerciseIndex < workout.exercises.length - 1) {
            playTransitionSound();
            setCurrentExerciseIndex((idx) => idx + 1);
            return workout.exercises[currentExerciseIndex + 1].durationSeconds;
          } else {
            // Workout complete
            playCompleteSound();
            setTimerState('complete');
            return 0;
          }
        }

        return newTime;
      });

      setTotalElapsed((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timerState, currentExerciseIndex, workout.exercises]);

  const handleStart = useCallback(() => {
    initAudio();
    playTransitionSound();
    setTimerState('running');
  }, []);

  const handlePause = useCallback(() => {
    setTimerState('paused');
  }, []);

  const handleResume = useCallback(() => {
    setTimerState('running');
  }, []);

  const handleRestart = useCallback(() => {
    setCurrentExerciseIndex(0);
    setExerciseTimeRemaining(workout.exercises[0]?.durationSeconds ?? 60);
    setTotalElapsed(0);
    setTimerState('ready');
    warningPlayedRef.current = false;
  }, [workout.exercises]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercent =
    ((currentExercise?.durationSeconds ?? 60) - exerciseTimeRemaining) /
    (currentExercise?.durationSeconds ?? 60) * 100;

  const isWarningPhase = exerciseTimeRemaining <= WARNING_TIME && timerState === 'running';

  return (
    <div className="workout-timer">
      <button className="back-button" onClick={onBack}>
        &larr; Back
      </button>

      <h1 className="workout-title">{workout.name}</h1>

      {timerState === 'complete' ? (
        <div className="complete-screen">
          <div className="complete-icon">&#10003;</div>
          <h2>Workout Complete!</h2>
          <p>Great job! You finished all {workout.exercises.length} exercises.</p>
          <div className="complete-actions">
            <button className="primary-button" onClick={handleRestart}>
              Do It Again
            </button>
            <button className="secondary-button" onClick={onBack}>
              Choose Another Workout
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="exercise-counter">
            Exercise {currentExerciseIndex + 1} of {workout.exercises.length}
          </div>

          <div className={`current-exercise ${isWarningPhase ? 'warning' : ''}`}>
            <h2 className="exercise-name">{currentExercise?.name}</h2>
            <p className="exercise-description">{currentExercise?.description}</p>
          </div>

          <div className={`timer-display ${isWarningPhase ? 'warning' : ''}`}>
            {formatTime(exerciseTimeRemaining)}
          </div>

          <div className="progress-bar-container">
            <div
              className={`progress-bar ${isWarningPhase ? 'warning' : ''}`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="timer-controls">
            {timerState === 'ready' && (
              <button className="primary-button start-button" onClick={handleStart}>
                Start Workout
              </button>
            )}
            {timerState === 'running' && (
              <button className="secondary-button" onClick={handlePause}>
                Pause
              </button>
            )}
            {timerState === 'paused' && (
              <>
                <button className="primary-button" onClick={handleResume}>
                  Resume
                </button>
                <button className="secondary-button" onClick={handleRestart}>
                  Restart
                </button>
              </>
            )}
          </div>

          <div className="workout-progress">
            <div className="progress-label">
              Total: {formatTime(totalElapsed)} / {formatTime(totalDuration)}
            </div>
            <div className="total-progress-bar-container">
              <div
                className="total-progress-bar"
                style={{ width: `${(totalElapsed / totalDuration) * 100}%` }}
              />
            </div>
          </div>

          {timerState !== 'ready' && currentExerciseIndex < workout.exercises.length - 1 && (
            <div className="up-next">
              <span className="up-next-label">Up next:</span>
              <span className="up-next-exercise">
                {workout.exercises[currentExerciseIndex + 1]?.name}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
