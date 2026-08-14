import { Workout , Stat } from "@/types";
export const navLinks = [
    {label: "Home", href: "/"},
    {label: "Workouts", href: "/workouts"},
    {label: "Dashboard", href: "/dashboard"},
    {label: "About", href: "/about"},
];

export const categories = ["All", "Strength", "Cardio", "Yoga", "HIIT"];

export const workouts: Workout[] = [
  {
    id: "full-body-strength",
    title: "Full Body Strength",
    category: "Strength",
    level: "Beginner",
    duration: 30,
    caloriesBurned: 220,
    image: "/images/strength.jpg",
    description: "A balanced full-body routine to build foundational strength using bodyweight and light resistance.",
    exercises: [
      { name: "Push-ups", sets: 3, reps: "12", restSeconds: 45 },
      { name: "Bodyweight Squats", sets: 3, reps: "15", restSeconds: 45 },
      { name: "Plank Hold", sets: 3, reps: "30 sec", restSeconds: 30 },
      { name: "Dumbbell Rows", sets: 3, reps: "10 each side", restSeconds: 45 },
    ],
  },
  {
    id: "hiit-burn",
    title: "HIIT Fat Burn",
    category: "HIIT",
    level: "Advanced",
    duration: 20,
    caloriesBurned: 300,
    image: "/images/hiit.jpg",
    description: "High-intensity intervals designed to maximize calorie burn in a short amount of time.",
    exercises: [
      { name: "Burpees", sets: 4, reps: "45 sec", restSeconds: 15 },
      { name: "Mountain Climbers", sets: 4, reps: "45 sec", restSeconds: 15 },
      { name: "Jump Squats", sets: 4, reps: "45 sec", restSeconds: 15 },
      { name: "High Knees", sets: 4, reps: "45 sec", restSeconds: 15 },
    ],
  },
  {
    id: "morning-yoga-flow",
    title: "Morning Yoga Flow",
    category: "Yoga",
    level: "Beginner",
    duration: 25,
    caloriesBurned: 110,
    image: "/images/yoga.jpg",
    description: "A gentle flow to wake up the body, improve flexibility, and start the day with focus.",
    exercises: [
      { name: "Sun Salutation", sets: 3, reps: "1 flow", restSeconds: 20 },
      { name: "Downward Dog", sets: 2, reps: "30 sec", restSeconds: 15 },
      { name: "Warrior II", sets: 2, reps: "30 sec each side", restSeconds: 15 },
      { name: "Child's Pose", sets: 1, reps: "60 sec", restSeconds: 0 },
    ],
  },
  {
    id: "cardio-blast",
    title: "Cardio Blast",
    category: "Cardio",
    level: "Intermediate",
    duration: 35,
    caloriesBurned: 280,
    image: "/images/cardio.jpg",
    description: "Sustained cardio intervals to boost endurance and heart health.",
    exercises: [
      { name: "Jumping Jacks", sets: 4, reps: "60 sec", restSeconds: 20 },
      { name: "Jog in Place", sets: 4, reps: "90 sec", restSeconds: 20 },
      { name: "Skater Jumps", sets: 4, reps: "45 sec", restSeconds: 20 },
      { name: "Butt Kicks", sets: 4, reps: "45 sec", restSeconds: 20 },
    ],
  },
  {
    id: "upper-body-power",
    title: "Upper Body Power",
    category: "Strength",
    level: "Intermediate",
    duration: 40,
    caloriesBurned: 250,
    image: "/images/upper-body.jpg",
    description: "Targeted upper body strength training focusing on chest, back, shoulders, and arms.",
    exercises: [
      { name: "Bench Press", sets: 4, reps: "8", restSeconds: 60 },
      { name: "Pull-ups", sets: 4, reps: "6-8", restSeconds: 60 },
      { name: "Shoulder Press", sets: 3, reps: "10", restSeconds: 45 },
      { name: "Bicep Curls", sets: 3, reps: "12", restSeconds: 30 },
    ],
  },
  {
    id: "core-crusher",
    title: "Core Crusher",
    category: "HIIT",
    level: "Intermediate",
    duration: 15,
    caloriesBurned: 150,
    image: "/images/core.jpg",
    description: "A focused core session to build ab strength and stability in just 15 minutes.",
    exercises: [
      { name: "Bicycle Crunches", sets: 3, reps: "20", restSeconds: 30 },
      { name: "Russian Twists", sets: 3, reps: "20", restSeconds: 30 },
      { name: "Leg Raises", sets: 3, reps: "15", restSeconds: 30 },
      { name: "Plank to Push-up", sets: 3, reps: "10", restSeconds: 30 },
    ],
  },
];

export const dashboardStats: Stat[] = [
  { label: "Workouts Completed", value: "24", icon: "dumbbell" },
  { label: "Total Minutes", value: "680", icon: "clock" },
  { label: "Calories Burned", value: "5,240", icon: "flame" },
  { label: "Current Streak", value: "5 days", icon: "trending-up" },
];