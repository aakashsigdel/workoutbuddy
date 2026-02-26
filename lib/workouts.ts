export type WorkoutType = "A" | "B";
export type Workout = {
  name: string;
  sets: number;
  targetReps: number;
  increment: number;
};
export const workouts: Record<WorkoutType, Workout[]> = {
  A: [
    {
      name: "Barbell Squat",
      sets: 4,
      targetReps: 8,
      increment: 2.5,
    },
    {
      name: "Bench Press",
      sets: 4,
      targetReps: 8,
      increment: 2.5,
    },
    {
      name: "Lat Pulldown",
      sets: 3,
      targetReps: 12,
      increment: 2.5,
    },
    {
      name: "Bulgarian Split Squat",
      sets: 3,
      targetReps: 8,
      increment: 2.5,
    },
    {
      name: "Face Pull",
      sets: 3,
      targetReps: 15,
      increment: 2.5,
    },
    {
      name: "Calf Raises",
      sets: 4,
      targetReps: 20,
      increment: 5,
    },
  ],
  B: [
    {
      name: "Leg Press",
      sets: 4,
      targetReps: 10,
      increment: 10,
    },
    {
      name: "Incline Dumbbell Press",
      sets: 4,
      targetReps: 12,
      increment: 2.5,
    },
    {
      name: "Seated Row",
      sets: 3,
      targetReps: 12,
      increment: 2.5,
    },
    {
      name: "Hamstring Curl",
      sets: 3,
      targetReps: 12,
      increment: 5,
    },
    {
      name: "Bicep Curl",
      sets: 3,
      targetReps: 10,
      increment: 2.5,
    },
    {
      name: "Tricep Pushdown",
      sets: 3,
      targetReps: 12,
      increment: 2.5,
    },
  ],
};
