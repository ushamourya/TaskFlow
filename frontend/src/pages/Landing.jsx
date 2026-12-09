
import React from "react";
import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      icon: "📋",
      title: "Smart Task Management",
      description:
        "Create, organize and track your tasks. Keep your priorities clear and never miss important work.",
    },
    {
      icon: "📁",
      title: "Project Management",
      description:
        "Manage multiple projects, monitor progress and keep all your work organized in one place.",
    },
    {
      icon: "👥",
      title: "Team Collaboration",
      description:
        "Bring your team together and make project coordination easier and more productive.",
    },
    {
      icon: "📊",
      title: "Progress Dashboard",
      description:
        "Track completed tasks, pending work and overall productivity with a clear dashboard.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Create Your Workspace",
      description:
        "Sign up and create your personal workspace in just a few steps.",
    },
    {
      number: "02",
      title: "Organize Your Projects",
      description:
        "Create projects, add tasks and organize your daily workflow.",
    },
    {
      number: "03",
      title: "Track Your Progress",
      description:
        "Monitor productivity and complete your goals with confidence.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#080D19] text-white overflow-hidden">

      {/* NAVBAR */}

      <nav className="sticky top-0 z-50 bg-[#080D19]/95 backdrop-blur-xl border-b border-slate-800">

        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

          <div
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-2xl shadow-lg shadow-purple-900/40">
              ◈
            </div>

            <div>
              <h1 className="text-2xl font-bold">TaskFlow</h1>
              <p className="text-[9px] text-slate-500 tracking-[3px]">
                PROJECT MANAGEMENT
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">

            <a href="#home" className="hover:text-purple-400 transition">
              Home
            </a>

            <a href="#features" className="hover:text-purple-400 transition">
              Features
            </a>

            <a href="#how-it-works" className="hover:text-purple-400 transition">
              How It Works
            </a>

            <a href="#about" className="hover:text-purple-400 transition">
              About
            </a>

          </div>

          <div className="flex items-center gap-3">

            <button
              onClick={() => navigate("/login")}
              className="hidden sm:block text-sm text-slate-300 hover:text-white transition"
            >
              Login
            </button>

            <button
              onClick={() => navigate("/Register")}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 px-5 py-3 rounded-xl font-semibold text-sm shadow-lg shadow-purple-900/30 transition"
            >
              Get Started →
            </button>

          </div>

        </div>

      </nav>


      {/* HERO SECTION */}

      <section id="home" className="relative px-6 pt-24 pb-24">

        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/20 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          <div>

            <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 px-4 py-2 rounded-full text-xs text-purple-300 mb-7">
              ✦ YOUR PERSONAL WORKSPACE
            </div>

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold leading-tight tracking-tight">

              Manage Work.

              <span className="block bg-gradient-to-r from-purple-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
                Achieve More.
              </span>

            </h1>

            <p className="text-slate-400 text-base md:text-lg leading-8 mt-7 max-w-xl">
              Organize your projects, manage your tasks and track your
              productivity with TaskFlow. Everything you need to work
              smarter, all in one place.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">

              <button
                onClick={() => navigate("/Register")}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 px-7 py-4 rounded-xl font-semibold shadow-xl shadow-purple-900/30 transition hover:-translate-y-1"
              >
                Get Started Free →
              </button>

              <button
                onClick={() => navigate("/login")}
                className="border border-slate-700 hover:border-purple-500 bg-[#111c30] px-7 py-4 rounded-xl font-semibold transition"
              >
                Login to Workspace
              </button>

            </div>

            <div className="flex flex-wrap gap-6 mt-9 text-sm text-slate-500">

              <span>✓ Easy Organization</span>
              <span>✓ Smart Tracking</span>
              <span>✓ Better Productivity</span>

            </div>

          </div>


          {/* DASHBOARD PREVIEW */}

          <div className="relative">

            <div className="absolute inset-0 bg-purple-600/20 blur-[100px] rounded-full" />

            <div className="relative bg-[#111c30] border border-slate-700 rounded-3xl p-5 md:p-7 shadow-2xl shadow-purple-950/30">

              <div className="flex justify-between items-center mb-7">

                <div>
                  <p className="text-slate-400 text-xs">
                    YOUR WORKSPACE
                  </p>

                  <h2 className="text-xl font-bold mt-2">
                    Dashboard Overview
                  </h2>
                </div>

                <div className="w-11 h-11 rounded-xl bg-purple-500/15 flex items-center justify-center text-xl">
                  ◈
                </div>

              </div>


              {/* STATS */}

              <div className="grid grid-cols-3 gap-3 mb-6">

                <div className="bg-[#080D19] p-4 rounded-xl">
                  <p className="text-slate-500 text-xs">Projects</p>
                  <h3 className="text-2xl font-bold mt-2">08</h3>
                </div>

                <div className="bg-[#080D19] p-4 rounded-xl">
                  <p className="text-slate-500 text-xs">Tasks</p>
                  <h3 className="text-2xl font-bold text-blue-400 mt-2">48</h3>
                </div>

                <div className="bg-[#080D19] p-4 rounded-xl">
                  <p className="text-slate-500 text-xs">Completed</p>
                  <h3 className="text-2xl font-bold text-emerald-400 mt-2">32</h3>
                </div>

              </div>


              {/* PROGRESS */}

              <div className="bg-[#080D19] rounded-2xl p-5 mb-5">

                <div className="flex justify-between items-center mb-4">

                  <div>
                    <h3 className="font-semibold">
                      Overall Productivity
                    </h3>

                    <p className="text-xs text-slate-500 mt-1">
                      Your completed task percentage
                    </p>
                  </div>

                  <span className="text-2xl font-bold text-purple-400">
                    78%
                  </span>

                </div>

                <div className="h-3 bg-slate-800 rounded-full overflow-hidden">

                  <div className="h-full w-[78%] bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" />

                </div>

              </div>


              {/* RECENT TASKS */}

              <div className="bg-[#080D19] rounded-2xl p-5">

                <div className="flex justify-between mb-4">

                  <h3 className="font-semibold">Recent Tasks</h3>

                  <span className="text-xs text-purple-400">
                    View All
                  </span>

                </div>

                {[
                  ["Design Landing Page", "Completed", "text-emerald-400"],
                  ["Build Dashboard UI", "In Progress", "text-purple-400"],
                  ["Review Project Plan", "Pending", "text-amber-400"],
                ].map(([task, status, color]) => (

                  <div
                    key={task}
                    className="flex justify-between items-center gap-2 py-3 border-t border-slate-800"
                  >

                    <span className="text-sm text-slate-300">
                      {task}
                    </span>

                    <span className={`text-xs ${color}`}>
                      {status}
                    </span>

                  </div>

                ))}

              </div>

              <p className="text-center text-xs text-slate-600 mt-5">
                TaskFlow Workspace Preview
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* FEATURES */}

      <section id="features" className="py-24 px-6 bg-[#0D1525] border-y border-slate-800">

        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-16">

            <p className="text-purple-400 text-sm font-semibold tracking-[3px] mb-4">
              POWERFUL FEATURES
            </p>

            <h2 className="text-3xl md:text-5xl font-bold">
              Everything You Need
              <span className="text-purple-400"> To Succeed</span>
            </h2>

            <p className="text-slate-400 mt-5 leading-7">
              Simplify your daily workflow with powerful tools designed
              to keep your projects and tasks organized.
            </p>

          </div>


          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">

            {features.map((feature) => (

              <div
                key={feature.title}
                className="group bg-[#111c30] border border-slate-800 rounded-3xl p-7 hover:border-purple-500/50 hover:-translate-y-2 transition-all duration-300"
              >

                <div className="w-14 h-14 bg-purple-500/15 rounded-2xl flex items-center justify-center text-3xl mb-7 group-hover:bg-purple-500/25 transition">
                  {feature.icon}
                </div>

                <h3 className="text-lg font-bold mb-4">
                  {feature.title}
                </h3>

                <p className="text-sm text-slate-400 leading-7">
                  {feature.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* HOW IT WORKS */}

      <section id="how-it-works" className="py-24 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">

            <p className="text-purple-400 text-sm tracking-[3px] font-semibold mb-4">
              SIMPLE WORKFLOW
            </p>

            <h2 className="text-3xl md:text-5xl font-bold">
              Get Started in Three Steps
            </h2>

            <p className="text-slate-400 mt-5">
              Start organizing your work and improving your productivity.
            </p>

          </div>


          <div className="grid md:grid-cols-3 gap-8">

            {steps.map((step) => (

              <div
                key={step.number}
                className="bg-[#111c30] border border-slate-800 rounded-3xl p-8 hover:border-purple-500/40 transition"
              >

                <h3 className="text-5xl font-bold text-purple-500/50 mb-7">
                  {step.number}
                </h3>

                <h4 className="text-xl font-bold mb-4">
                  {step.title}
                </h4>

                <p className="text-slate-400 text-sm leading-7">
                  {step.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ABOUT */}

      <section id="about" className="px-6 py-20 bg-[#0D1525] border-y border-slate-800">

        <div className="max-w-5xl mx-auto text-center">

          <div className="text-5xl mb-7">◈</div>

          <h2 className="text-3xl md:text-5xl font-bold">
            One Platform.
            <span className="text-purple-400"> Better Productivity.</span>
          </h2>

          <p className="max-w-2xl mx-auto text-slate-400 leading-8 mt-7">
            TaskFlow brings project management, task tracking and
            productivity insights together in one workspace.
            Focus on what matters and make every day count.
          </p>

        </div>

      </section>


      {/* CTA */}

      <section className="px-6 py-24">

        <div className="max-w-5xl mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-900 via-purple-700 to-blue-700 p-10 md:p-16 text-center shadow-2xl shadow-purple-950/30">

          <div className="absolute -right-20 -top-20 w-72 h-72 bg-white/10 blur-3xl rounded-full" />

          <div className="relative">

            <h2 className="text-3xl md:text-5xl font-bold">
              Ready to Work Smarter?
            </h2>

            <p className="text-purple-100 mt-6 max-w-xl mx-auto leading-7">
              Start managing your tasks and projects with TaskFlow.
              Build better habits and achieve more every day.
            </p>

            <button
              onClick={() => navigate("/Register")}
              className="mt-9 bg-white text-purple-700 px-8 py-4 rounded-xl font-bold hover:bg-purple-50 transition hover:-translate-y-1"
            >
              Create Your Free Account →
            </button>

          </div>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="border-t border-slate-800 px-6 py-10">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-xl">
              ◈
            </div>

            <div>
              <h3 className="font-bold text-lg">TaskFlow</h3>
              <p className="text-xs text-slate-500">
                Organize. Track. Achieve.
              </p>
            </div>

          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-400">

            <a href="#home" className="hover:text-purple-400">Home</a>
            <a href="#features" className="hover:text-purple-400">Features</a>
            <a href="#about" className="hover:text-purple-400">About</a>

            <button
              onClick={() => navigate("/login")}
              className="hover:text-purple-400"
            >
              Login
            </button>

          </div>

          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} TaskFlow. All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default Landing;
