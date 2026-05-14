import { FiTarget, FiUsers, FiAward, FiHeart } from 'react-icons/fi'

const features = [
  {
    icon: FiTarget,
    title: 'Our Mission',
    description: 'To make OpenShift learning accessible to everyone, from beginners to advanced users, through comprehensive, hands-on tutorials and real-world examples.',
  },
  {
    icon: FiUsers,
    title: 'Community Driven',
    description: 'Built by developers, for developers. We believe in the power of community and collaborative learning.',
  },
  {
    icon: FiAward,
    title: 'Industry Expertise',
    description: 'Content created by certified OpenShift professionals with years of production experience.',
  },
  {
    icon: FiHeart,
    title: 'Free & Open',
    description: 'All our learning materials are completely free. We believe knowledge should be accessible to all.',
  },
]

const team = [
  {
    name: 'OpenShift Community',
    role: 'Contributors',
    description: 'Passionate developers and DevOps engineers sharing their knowledge',
  },
  {
    name: 'Red Hat Certified',
    role: 'Experts',
    description: 'Certified professionals ensuring content accuracy and best practices',
  },
  {
    name: 'Enterprise Users',
    role: 'Real-world Experience',
    description: 'Production insights from companies running OpenShift at scale',
  },
]

const stats = [
  { value: '50+', label: 'Tutorials' },
  { value: '100+', label: 'Code Examples' },
  { value: '1000+', label: 'Practice Commands' },
  { value: '24/7', label: 'Learning Access' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About OpenShift Mastery
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Your comprehensive platform for mastering Red Hat OpenShift from beginner to expert
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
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

      {/* Stats Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Learning by Numbers
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            Our Story
          </h2>
          <div className="prose prose-lg dark:prose-invert mx-auto">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
              OpenShift Mastery was born from a simple observation: while OpenShift is a powerful platform, 
              learning it can be challenging for beginners. The official documentation is comprehensive but 
              can be overwhelming for those just starting out.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
              We created this platform to bridge that gap. Our goal is to provide a structured, hands-on 
              learning path that takes you from complete beginner to confident OpenShift user. Every tutorial 
              is designed with real-world scenarios in mind, because we believe the best way to learn is by doing.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
              What makes us different is our focus on practical, enterprise-ready knowledge. We don't just 
              teach you commands – we show you how to troubleshoot production issues, optimize performance, 
              and implement best practices used by Fortune 500 companies.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-100 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Who We Are
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {member.name}
                </h3>
                <p className="text-blue-600 dark:text-blue-400 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            What We Offer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                📚 Comprehensive Tutorials
              </h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>• Step-by-step beginner guides</li>
                <li>• Advanced topics and best practices</li>
                <li>• Real-world examples and use cases</li>
                <li>• YAML configurations and templates</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                💻 Interactive Learning
              </h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>• Terminal simulator for practice</li>
                <li>• Hands-on command exercises</li>
                <li>• Instant feedback and results</li>
                <li>• Safe environment to experiment</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                🔧 Performance & Troubleshooting
              </h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>• Performance monitoring techniques</li>
                <li>• Common issues and solutions</li>
                <li>• Enterprise troubleshooting scenarios</li>
                <li>• Optimization best practices</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                🎓 Certification Prep
              </h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>• Exam preparation materials</li>
                <li>• Practice questions and scenarios</li>
                <li>• Study guides and cheat sheets</li>
                <li>• Tips from certified professionals</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join Our Learning Community
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Start your OpenShift journey today with our free, comprehensive tutorials
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/learn"
              className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
            >
              Start Learning
            </a>
            <a
              href="/contact"
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all transform hover:scale-105"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

// Made with Bob
