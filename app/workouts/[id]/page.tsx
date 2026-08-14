import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Flame, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { workouts } from "@/constants";

const levelColors: Record<string, string> = {
  Beginner: "bg-green-100 text-green-700",
  Intermediate: "bg-yellow-100 text-yellow-700",
  Advanced: "bg-red-100 text-red-700",
};

interface PageProps {
  params: Promise<{ id: string }>;
}

const WorkoutDetailPage = async ({ params }: PageProps) => {
  const { id } = await params;
  const workout = workouts.find((w) => w.id === id);

  if (!workout) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <Link
        href="/workouts"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to workouts
      </Link>

      {/* Header banner */}
      <div className="h-56 rounded-3xl bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center mb-8">
        <span className="text-white/20 text-9xl font-bold select-none">
          {workout.category[0]}
        </span>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <Badge variant="secondary" className="capitalize">
          {workout.category}
        </Badge>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${levelColors[workout.level]}`}>
          {workout.level}
        </span>
      </div>

      <h1 className="text-4xl font-bold mb-3">{workout.title}</h1>
      <p className="text-gray-500 text-lg mb-6">{workout.description}</p>

      <div className="flex items-center gap-6 mb-10 pb-8 border-b border-gray-100">
        <div className="flex items-center gap-2 text-gray-600">
          <Clock className="w-5 h-5" />
          <span className="font-medium">{workout.duration} minutes</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Flame className="w-5 h-5" />
          <span className="font-medium">{workout.caloriesBurned} calories</span>
        </div>
      </div>

      {/* Exercise list */}
      <h2 className="text-2xl font-bold mb-6">Exercises</h2>
      <div className="space-y-3 mb-10">
        {workout.exercises.map((exercise, index) => (
          <div
            key={exercise.name}
            className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-gray-300 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm font-semibold">
                {index + 1}
              </div>
              <div>
                <p className="font-semibold">{exercise.name}</p>
                <p className="text-sm text-gray-500">
                  {exercise.sets} sets × {exercise.reps}
                </p>
              </div>
            </div>
            <div className="text-sm text-gray-400">
              {exercise.restSeconds > 0 ? `${exercise.restSeconds}s rest` : "No rest"}
            </div>
          </div>
        ))}
      </div>

      <Button size="lg" className="w-full bg-black hover:bg-black/80 cursor-pointer">
        <CheckCircle2 className="w-5 h-5 mr-2" />
        Start This Workout
      </Button>
    </div>
  );
};

export default WorkoutDetailPage;