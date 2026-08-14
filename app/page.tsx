import Link from "next/link";
import { ArrowRight, Dumbbell, Flame, Timer, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { workouts } from "@/constants";
import WorkoutCard from "@/components/workout-card";

const features = [
  {
    icon: Dumbbell,
    title: "Structured Workouts",
    description: "Follow curated routines built by fitness experts, from beginner to advanced.",
  },
  {
    icon: Timer,
    title: "Track Your Time",
    description: "Every workout is timed and paced so you know exactly what to expect.",
  },
  {
    icon: Flame,
    title: "Burn Calories",
    description: "See estimated calorie burn for every session to stay motivated.",
  },
  {
    icon: TrendingUp,
    title: "Track Progress",
    description: "Monitor your consistency and growth right from your dashboard.",
  },
];

export default function Home() {
  const featuredWorkouts = workouts.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-gray-100 rounded-full px-4 py-1.5 text-sm font-medium text-gray-600 mb-6">
          <Flame className="w-4 h-4 text-orange-500" />
          Your fitness journey starts here
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Train smarter.
          <br />
          Build a stronger you.
        </h1>
        <p className="text-lg text-gray-500 max-w-xl mx-auto mb-8">
          FitTrack gives you structured workouts, real progress tracking, and everything you need to stay consistent — no gym membership required.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/workouts">
            <Button size="lg" className="bg-black hover:bg-black/80 cursor-pointer">
              Browse Workouts
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button size="lg" variant="outline" className="cursor-pointer">
              View Dashboard
            </Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="p-6 rounded-2xl border border-gray-100 hover:border-gray-300 hover:shadow-md transition-all duration-200"
              >
                <div className="bg-black rounded-xl w-11 h-11 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured workouts */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Popular Workouts</h2>
            <p className="text-gray-500">Jump into one of our most-loved routines.</p>
          </div>
          <Link href="/workouts" className="text-sm font-semibold hover:underline hidden sm:block">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredWorkouts.map((workout) => (
            <WorkoutCard key={workout.id} workout={workout} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-black rounded-3xl px-8 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to start training?
          </h2>
          <p className="text-gray-400 max-w-md mx-auto mb-8">
            Join now and get access to every workout, completely free.
          </p>
          <Link href="/workouts">
            <Button size="lg" className="bg-white text-black hover:bg-gray-200 cursor-pointer">
              Get Started
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}