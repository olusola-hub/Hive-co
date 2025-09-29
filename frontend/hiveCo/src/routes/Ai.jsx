import React, { useState } from "react";
import {
  BookOpen,
  Sigma,
  FileText,
  Code,
  Upload,
  Calendar,
  MessageCircle,
} from "lucide-react";

const Ai = () => {
  const [activeTab, setActiveTab] = useState("Study Buddy");

  const toolsData = {
    "Study Buddy": {
      title: "Study Buddy",
      subtitle: "Study Help",
      description: "Get help with homework and concept explanations",
      stats: "1,247 sessions",
      icon: <BookOpen className="w-5 h-5" />,
      color: "bg-blue-50 border-blue-200",
      recentQueries: [
        {
          title: "Calculus Integration...",
          tool: "Math Solver",
          question: "How do I solve ∫x² sin(x) dx using integration by parts?",
          time: "2 hours ago",
        },
      ],
    },
    "Math Solver": {
      title: "Math Solver",
      subtitle: "Mathematics",
      description: "Step-by-step solutions for math problems",
      stats: "892 problems solved",
      icon: <Sigma className="w-5 h-5" />,
      color: "bg-green-50 border-green-200",
      recentQueries: [
        {
          title: "Calculus Integration...",
          tool: "Math Solver",
          question: "How do I solve ∫x² sin(x) dx using integration by parts?",
          time: "2 hours ago",
        },
      ],
    },
    "Essay Assistant": {
      title: "Essay Assistant",
      subtitle: "Writing",
      description: "Writing help, grammar check, and citations",
      stats: "634 essays reviewed",
      icon: <FileText className="w-5 h-5" />,
      color: "bg-yellow-50 border-yellow-200",
      recentQueries: [
        {
          title: "Essay Structure Review",
          tool: "Essay Assistant",
          question: "Can you help me improve the introduction of my history essay?",
          time: "1 day ago",
        },
      ],
    },
    "Code Helper": {
      title: "Code Helper",
      subtitle: "Programming",
      description: "Debugging and programming assistance",
      stats: "Upload Document",
      icon: <Code className="w-5 h-5" />,
      color: "bg-purple-50 border-purple-200",
      recentQueries: [
        {
          title: "Upload Document",
          tool: "Upload Document",
          question: "",
          time: "1 day ago",
          icon: <Upload className="w-4 h-4" />,
        },
        {
          title: "Scheduled Gatherings",
          tool: "All Assistant",
          question: "",
          time: "1 day ago",
          icon: <Calendar className="w-4 h-4" />,
        },
        {
          title: "Debugging",
          tool: "Helper",
          question: "Why is my loop not working correctly in",
          time: "1 day ago",
          icon: <MessageCircle className="w-4 h-4" />,
        },
      ],
    },
  };

  const currentTool = toolsData[activeTab];

  return (
    <div className="max-w-6xl mx-auto p-6 font-sans text-gray-800">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">AI Tools</h1>
      </header>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* LEFT SIDE → Tool Cards Navigation */}
        <aside className="w-full lg:w-1/3 space-y-4">
          {Object.keys(toolsData).map((tool) => {
            const { title, subtitle, description, icon, color, stats } = toolsData[tool];
            return (
              <div
                key={tool}
                onClick={() => setActiveTab(tool)}
                className={`cursor-pointer rounded-lg border p-4 transition-all ${color} ${
                  activeTab === tool ? "ring-2 ring-blue-400 shadow-md" : "hover:shadow-sm"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-white rounded shadow-sm">{icon}</div>
                    <div>
                      <h2 className="font-semibold text-gray-900">{title}</h2>
                      <p className="text-xs text-gray-600">{subtitle}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium bg-white px-2 py-1 rounded">
                    {stats}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mt-1">{description}</p>
              </div>
            );
          })}
        </aside>

        {/* RIGHT SIDE → Tool Content */}
        <main className="w-full lg:w-2/3 space-y-6">
          {/* Tool Details */}
          <section className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900">{currentTool.title}</h2>
                <h3 className="text-md text-gray-600">{currentTool.subtitle}</h3>
              </div>
              <div className="text-sm font-medium bg-gray-100 px-3 py-1.5 rounded">
                {currentTool.stats}
              </div>
            </div>
            <p className="text-gray-700 mb-2">{currentTool.description}</p>
            
            {/* Special content for Math Solver */}
            {activeTab === "Math Solver" && (
              <div className="mt-4 p-3 bg-gray-50 rounded border">
                <div className="flex items-center gap-2 mb-2">
                  <Sigma className="w-4 h-4 text-gray-600" />
                  <span className="font-medium">Math Solver</span>
                </div>
                <p className="text-gray-700">
                  How do I solve <span className="font-mono">∫x² sin(x) dx</span> using integration by parts?
                </p>
              </div>
            )}
          </section>

          <section className="bg-white rounded-lg p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Queries</h3>
            <div className="space-y-3">
              {currentTool.recentQueries.map((query, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded p-3 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex items-center gap-2">
                      {query.icon && query.icon}
                      <span className="font-medium text-gray-900">{query.title}</span>
                    </div>
                    {query.tool && (
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {query.tool}
                      </span>
                    )}
                  </div>
                  {query.question ? (
                    <p className="text-gray-700 text-sm mb-1">{query.question}</p>
                  ) : (
                    <div className="h-4"></div>
                  )}
                  <div className="text-xs text-gray-400">{query.time}</div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Ai;