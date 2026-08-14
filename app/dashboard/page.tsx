import { Dumbbell, Clock, Flame, TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { dashboardStats, workouts } from "@/constants";

const iconMap: Record<string, React.ElementType> = {
  dumbbell: Dumbbell,
  clock: Clock,
  flame: Flame,
  "trending-up": TrendingUp,
};

const weeklyGoal = {
  target: 5,
  completed: 3,
};

const recentActivity = workouts.slice(0, 4).map((workout, index) => ({
  ...workout,
  completedDaysAgo: [1, 2, 4, 6][index],
}));

const DashboardPage = () => {
  const progressPercent = Math.round((weeklyGoal.completed / weeklyGoal.target) * 100);

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">Your Dashboard</h1>
        <p className="text-gray-500">Track your progress and stay on top of your goals.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {dashboardStats.map((stat) => {
          const Icon = iconMap[stat.icon];
          return (
            <div
              key={stat.label}
              className="p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="bg-black rounded-xl w-10 h-10 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-2xl font-bold mb-1">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Weekly goal progress */}
      <div className="p-6 rounded-2xl border border-gray-100 mb-10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-lg">Weekly Goal</h3>
            <p className="text-sm text-gray-500">
              {weeklyGoal.completed} of {weeklyGoal.target} workouts completed
            </p>
          </div>
          <span className="text-2xl font-bold">{progressPercent}%</span>
        </div>
        <Progress value={progressPercent} className="h-3" />
      </div>

      {/* Recent activity */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
        <div className="space-y-3">
          {recentActivity.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-white font-bold text-sm">
                  {activity.category[0]}
                </div>
                <div>
                  <p className="font-semibold">{activity.title}</p>
                  <p className="text-sm text-gray-500">
                    {activity.duration} min · {activity.caloriesBurned} cal
                  </p>
                </div>
              </div>
              <span className="text-sm text-gray-400">
                {activity.completedDaysAgo === 1
                  ? "1 day ago"
                  : `${activity.completedDaysAgo} days ago`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;