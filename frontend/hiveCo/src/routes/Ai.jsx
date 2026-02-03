import React, { useState } from "react";
import {
  BookOpen,
  Sigma,
  FileText,
  Code,
  Sparkles,
  Zap,
  Clock,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  MessageCircle,
  Plus,
} from "lucide-react";

const Ai = () => {
  const [activeTab, setActiveTab] = useState("Study Buddy");

  const toolsData = {
    "Study Buddy": {
      title: "Study Buddy",
      subtitle: "Your Personal AI Tutor",
      description: "Get instant help with homework, concept explanations, and test prep. Available 24/7.",
      stats: "1,247 sessions",
      icon: <BookOpen className="w-6 h-6" />,
      color: "bg-blue-50 border-blue-200",
      bgGradient: "from-blue-500 to-cyan-500",
      examples: [
        "Explain photosynthesis in simple terms",
        "Help me understand quadratic equations",
        "What's the main idea of this essay?",
      ],
      features: ["Instant answers", "Step-by-step explanations", "Multiple learning styles"],
      recentQueries: [
        {
          title: "Calculus Integration",
          question: "How do I solve ∫x² sin(x) dx using integration by parts?",
          time: "2 hours ago",
          answered: true,
        },
      ],
    },
    "Math Solver": {
      title: "Math Solver",
      subtitle: "Advanced Mathematics",
      description: "Solve complex math problems with detailed step-by-step solutions. From algebra to calculus.",
      stats: "892 problems solved",
      icon: <Sigma className="w-6 h-6" />,
      color: "bg-emerald-50 border-emerald-200",
      bgGradient: "from-emerald-500 to-teal-500",
      examples: [
        "Solve this system of equations",
        "Graph this polynomial function",
        "Find the derivative of this function",
      ],
      features: ["Graph visualizations", "Multiple solution methods", "Formula explanations"],
      recentQueries: [
        {
          title: "Polynomial Solving",
          question: "Find all real solutions for x³ - 2x² - x + 2 = 0",
          time: "1 day ago",
          answered: true,
        },
      ],
    },
    "Essay Assistant": {
      title: "Essay Assistant",
      subtitle: "Writing Excellence",
      description: "Improve your writing with AI-powered feedback, grammar checks, and citation formatting.",
      stats: "634 essays reviewed",
      icon: <FileText className="w-6 h-6" />,
      color: "bg-amber-50 border-amber-200",
      bgGradient: "from-amber-500 to-orange-500",
      examples: [
        "Review my essay for clarity",
        "Check my APA citations",
        "Improve this paragraph",
      ],
      features: ["Grammar checking", "Style improvement", "Citation assistance"],
      recentQueries: [
        {
          title: "Essay Structure Review",
          question: "Can you help improve the introduction of my history essay?",
          time: "3 hours ago",
          answered: true,
        },
      ],
    },
    "Code Helper": {
      title: "Code Helper",
      subtitle: "Programming Support",
      description: "Debug code, learn programming concepts, and optimize your solutions with AI assistance.",
      stats: "Thousands of solutions",
      icon: <Code className="w-6 h-6" />,
      color: "bg-violet-50 border-violet-200",
      bgGradient: "from-violet-500 to-purple-500",
      examples: [
        "Fix this Python error",
        "How do I use React hooks?",
        "Optimize this algorithm",
      ],
      features: ["Multi-language support", "Code explanation", "Performance tips"],
      recentQueries: [
        {
          title: "Debugging Help",
          question: "Why is my loop not working correctly?",
          time: "1 day ago",
          answered: true,
        },
      ],
    },
  };

  const currentTool = toolsData[activeTab];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-6 h-6 text-purple-600" />
            <span className="text-sm font-semibold text-purple-600 uppercase tracking-widest">Powered by AI</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-4">
            Study <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Genius</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            AI-powered tools to help you ace your classes. Get homework help, improve your writing, solve problems, and debug code.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-4 gap-8 mb-12">
          {/* Left Sidebar - Tool Cards */}
          <div className="lg:col-span-1">
            <div className="space-y-3">
              {Object.keys(toolsData).map((tool) => {
                const { title, subtitle, icon, color, bgGradient } = toolsData[tool];
                const isActive = activeTab === tool;
                return (
                  <button
                    key={tool}
                    onClick={() => setActiveTab(tool)}
                    className={`w-full text-left rounded-xl border-2 p-4 transition-all duration-300 transform ${
                      isActive
                        ? `border-purple-500 bg-white shadow-lg ring-2 ring-purple-200`
                        : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2.5 rounded-lg bg-gradient-to-br ${bgGradient} text-white`}>
                        {icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{title}</h3>
                        <p className="text-xs text-gray-600">{subtitle}</p>
                      </div>
                      {isActive && <CheckCircle className="w-5 h-5 text-purple-600 ml-auto" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Tool Header */}
            <div className={`bg-gradient-to-br ${currentTool.bgGradient} rounded-2xl p-8 text-white relative overflow-hidden`}>
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center text-white">
                    {currentTool.icon}
                  </div>
                  <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-semibold">{currentTool.stats}</span>
                </div>
                <h2 className="text-3xl font-bold mb-2">{currentTool.title}</h2>
                <p className="text-white/90 text-lg">{currentTool.description}</p>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-3 gap-4">
              {currentTool.features.map((feature, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <p className="font-semibold text-gray-900">{feature}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Examples */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-500" />
                Try These Examples
              </h3>
              <div className="space-y-2">
                {currentTool.examples.map((example, i) => (
                  <button
                    key={i}
                    className="w-full text-left p-3 rounded-lg bg-gray-50 hover:bg-purple-50 border border-gray-200 hover:border-purple-300 transition-all group"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-gray-700 group-hover:text-gray-900 font-medium">{example}</p>
                      <ArrowRight className="w-4 h-4 text-purple-600 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Queries */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-500" />
                Recent Queries
              </h3>
              <div className="space-y-3">
                {currentTool.recentQueries.map((query, i) => (
                  <div key={i} className="p-4 rounded-lg bg-gradient-to-r from-gray-50 to-purple-50 border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-bold text-gray-900">{query.title}</h4>
                      {query.answered && <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />}
                    </div>
                    <p className="text-gray-700 text-sm mb-2">{query.question}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-gray-500">{query.time}</p>
                      <button className="text-purple-600 hover:text-purple-700 font-medium text-sm flex items-center gap-1">
                        View Answer
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 sm:p-12 text-center">
          <MessageCircle className="w-12 h-12 text-purple-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to ace your classes?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Start using Study Genius today and transform your learning experience. Available 24/7 to help.
          </p>
          <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold px-8 py-4 rounded-xl hover:shadow-lg transition-shadow inline-flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Start New Session
          </button>
        </div>
      </div>
    </div>
  );
};

export default Ai;