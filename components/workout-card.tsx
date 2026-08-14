import Link from "next/link";
import { Clock, Flame } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Workout } from "@/types";

const levelColors: Record<string, string> = {
  Beginner: "bg-green-100 text-green-700",
  Intermediate: "bg-yellow-100 text-yellow-700",
  Advanced: "bg-red-100 text-red-700",
};

const WorkoutCard = ({ workout }: { workout: Workout }) => {
  return (
    <Link href={`/workouts/${workout.id}`}>
      <div className="group rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer h-full flex flex-col">
        <div className="h-40 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
          <span className="text-white/20 text-6xl font-bold select-none">
            {workout.category[0]}
          </span>
        </div>

        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-center gap-2 mb-3">
            <Badge variant="secondary" className="capitalize">
              {workout.category}
            </Badge>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${levelColors[workout.level]}`}>
              {workout.level}
            </span>
          </div>

          <h3 className="font-bold text-lg mb-1 group-hover:underline">
            {workout.title}
          </h3>
          <p className="text-sm text-gray-500 mb-4 flex-1">
            {workout.description}
          </p>

          <div className="flex items-center gap-4 text-sm text-gray-500 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {workout.duration} min
            </div>
            <div className="flex items-center gap-1.5">
              <Flame className="w-4 h-4" />
              {workout.caloriesBurned} cal
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default WorkoutCard;