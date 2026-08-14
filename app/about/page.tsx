import Link from "next/link";
import { ArrowRight, Target, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const values = [
  {
    icon: Target,
    title: "Simple by Design",
    description: "No clutter, no confusion. Just clear workouts and honest progress tracking.",
  },
  {
    icon: Zap,
    title: "Built for Consistency",
    description: "Short, structured sessions that fit into a busy life — no excuses needed.",
  },
  {
    icon: Users,
    title: "For Everyone",
    description: "Whether you're just starting out or years into training, there's a routine for you.",
  },
];

const AboutPage = () => {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-20 pb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
          About FitTrack
        </h1>
        <p className="text-lg text-gray-500">
          FitTrack was built on a simple idea: fitness shouldn't be complicated.
          We wanted a place where anyone could find a structured, effective workout
          in seconds — no overwhelming apps, no expensive memberships, no guesswork.
        </p>
      </section>

      {/* Values */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <div key={value.title} className="text-center">
                <div className="bg-black rounded-2xl w-14 h-14 flex items-center justify-center mx-auto mb-5">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                <p className="text-sm text-gray-500">{value.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Story section */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <div className="border-t border-gray-100 pt-16">
          <h2 className="text-2xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-500 leading-relaxed mb-4">
            This project started as a way to explore what a genuinely useful fitness
            tool could look like when stripped down to the essentials — clear workout
            plans, honest tracking, and zero friction between deciding to work out and
            actually doing it.
          </p>
          <p className="text-gray-500 leading-relaxed">
            FitTrack is trying to replace a personal trainer or a full gym program.
            It is a lightweight companion for people who want structure without
            complexity — a place to start today, stay consistent, and build momentum
            one session at a time.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-gray-50 border border-gray-100 rounded-3xl px-8 py-16 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to get moving?</h2>
          <p className="text-gray-500 max-w-md mx-auto mb-8">
            Explore the workout library and find your next session.
          </p>
          <Link href="/workouts">
            <Button size="lg" className="bg-black hover:bg-black/80 cursor-pointer">
              Browse Workouts
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;