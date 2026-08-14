export interface Exercise {
    name: string;
    sets: number;
    reps: string;
    restSeconds: number;
}

export interface Workout {
    id: string;
    title: string;
    category: string;
    level: "Beginner" | "Intermediate" | "Advanced";
    duration: number;
    caloriesBurned: number;
    image: string;
    description: string;
    exercises: Exercise[];
}

export interface Stat {
    label: string;
    value: string;
    icon: string;
}