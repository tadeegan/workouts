export interface Exercise {
  name: string;
  description: string;
  durationSeconds: number;
}

export interface Workout {
  id: string;
  name: string;
  description: string;
  exercises: Exercise[];
}

export const workouts: Workout[] = [
  {
    id: '15-min-abs',
    name: '15 Min ABS',
    description: 'A complete 15-minute ab workout targeting all core muscles',
    exercises: [
      {
        name: 'Leg Raises',
        description: 'Lying on back, lift straight legs up toward ceiling',
        durationSeconds: 60,
      },
      {
        name: 'Vertical Scissors',
        description: 'Alternating leg lifts in a scissor pattern',
        durationSeconds: 60,
      },
      {
        name: 'Hip Raises',
        description: 'Lift hips toward chest while lying on back',
        durationSeconds: 60,
      },
      {
        name: 'Alternate Leg Raises',
        description: 'Raise one leg at a time while lying on back',
        durationSeconds: 60,
      },
      {
        name: 'Around the World',
        description: 'Move legs in a circular motion while lying on back',
        durationSeconds: 60,
      },
      {
        name: 'Mountain Climbers',
        description: 'Core-intensive running motion in plank position',
        durationSeconds: 60,
      },
      {
        name: 'Elbow Plank Leg Raises',
        description: 'Raise legs alternately from forearm plank position',
        durationSeconds: 60,
      },
      {
        name: 'Grasshopper',
        description: 'Sweep leg under body in plank position',
        durationSeconds: 60,
      },
      {
        name: 'Side Plank',
        description: 'Static hold on one side (30 sec each side)',
        durationSeconds: 60,
      },
      {
        name: 'Half Burpees',
        description: 'Partial burpee without the full jump',
        durationSeconds: 60,
      },
      {
        name: 'Crunch with Arms',
        description: 'Crunch up with arms reaching overhead',
        durationSeconds: 60,
      },
      {
        name: 'Bicycle Crunches',
        description: 'Alternate elbow to opposite knee',
        durationSeconds: 60,
      },
      {
        name: 'Hook Between Legs',
        description: 'Bring hands/arms between legs in ab movement',
        durationSeconds: 60,
      },
      {
        name: 'Russian Twists',
        description: 'Seated, rotate torso side to side',
        durationSeconds: 60,
      },
      {
        name: 'Twist Sit-Ups',
        description: 'Combined twisting core movement',
        durationSeconds: 60,
      },
    ],
  },
];

export function getWorkoutById(id: string): Workout | undefined {
  return workouts.find((w) => w.id === id);
}

export function getTotalDuration(workout: Workout): number {
  return workout.exercises.reduce((total, ex) => total + ex.durationSeconds, 0);
}
