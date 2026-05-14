import Link from 'next/link'
import { FiBook, FiTerminal, FiTrendingUp, FiCode, FiUsers, FiAward } from 'react-icons/fi'

const features = [
  {
    icon: FiBook,
    title: 'Hands-on Labs',
    description: 'Practice with real OpenShift environments and learn by doing with interactive tutorials.',
  },
  {
    icon: FiCode,
    title: 'Real-world Examples',
    description: 'Learn from production-ready examples and best practices used in enterprise environments.',
  },
  {
    icon: FiTerminal,
    title: 'Practice Commands',
    description: 'Master the oc CLI with our interactive terminal simulator and command practice.',
  },
  {
    icon: FiTrendingUp,
    title: 'Troubleshooting',
    description: 'Learn to diagnose and fix common issues with performance monitoring and debugging.',
  },
  {
    icon: FiUsers,
    title: 'Interactive Learning',
    description: 'Join our community, ask questions, and learn from experienced OpenShift professionals.',
  },
  {
    icon: FiAward,
    title: 'Certification Ready',
    description: 'Prepare for Red Hat OpenShift certifications with our comprehensive study materials.',
  },
]

const learningPath = [
  {
    step: '01',
    title: 'Fundamentals',
    description: 'Learn containers, Kubernetes basics, and OpenShift architecture',
    duration: '2-3 weeks',
  },
  {
    step: '02',
    title: 'Core Concepts',
    description: 'Master Pods, Deployments, Services, Routes, and Projects',
    duration: '3-4 weeks',
  },
  {
    step: '03',
    title: 'Advanced Topics',
    description: 'Explore networking, storage, security, and CI/CD pipelines',
    duration: '4-6 weeks',
  },
  {
    step: '04',
    title: 'Production Ready',
    description: 'Performance tuning, monitoring, troubleshooting, and best practices',
    duration: '4-6 weeks',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Master Red Hat OpenShift
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto">
              Learn OpenShift from beginner to advanced with hands-on tutorials, 
              practice commands, and real-world examples.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/learn"
                className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
              >
                Start Learning
              </Link>
              <Link
                href="/commands"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all transform hover:scale-105"
              >
                Practice Commands
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="currentColor"
              className="text-white dark:text-gray-900"
            />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Why Choose OpenShift Mastery?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Everything you need to become an OpenShift expert
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Roadmap */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Your Learning Roadmap
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Follow our structured path from beginner to expert
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {learningPath.map((item, index) => (
              <div
                key={index}
                className="relative p-6 bg-white dark:bg-gray-900 rounded-xl shadow-lg border-2 border-transparent hover:border-blue-500 transition-all duration-300"
              >
                <div className="text-6xl font-bold text-blue-500 opacity-20 absolute top-4 right-4">
                  {item.step}
                </div>
                <div className="relative z-10">
                  <div className="text-sm font-semibold text-blue-500 mb-2">
                    STEP {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {item.description}
                  </p>
                  <div className="text-sm text-gray-500 dark:text-gray-500">
                    ⏱️ {item.duration}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/learn"
              className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg"
            >
              Start Your Journey
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Master OpenShift?
          </h2>
          <p className="text-xl mb-8 text-gray-100">
            Join thousands of developers learning OpenShift with our comprehensive tutorials
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/learn"
              className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
            >
              Get Started Free
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all transform hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

// Made with Bob
