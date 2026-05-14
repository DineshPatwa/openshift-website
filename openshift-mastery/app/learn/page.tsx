import CodeBlock from '@/components/ui/CodeBlock'
import { FiBook, FiCode, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'

const tutorials = [
  {
    id: 'what-is-openshift',
    title: 'What is OpenShift?',
    description: 'Understanding Red Hat OpenShift and its architecture',
    content: `OpenShift is Red Hat's enterprise Kubernetes platform that provides a complete container application platform. It extends Kubernetes with developer and operations-centric tools.`,
    diagram: 'OpenShift Architecture: Developer Tools → OpenShift Platform → Kubernetes → Container Runtime → Infrastructure',
    example: 'Think of OpenShift as a complete apartment building (platform) built on top of a strong foundation (Kubernetes), where developers can easily move in and start working without worrying about the infrastructure.',
    commands: [
      'oc version',
      'oc cluster-info',
      'oc api-resources',
    ],
    notes: [
      'OpenShift = Kubernetes + Developer Tools + Enterprise Features',
      'Built on top of Kubernetes with additional features',
      'Provides integrated CI/CD, monitoring, and security',
    ],
  },
  {
    id: 'containers-basics',
    title: 'Container Basics',
    description: 'Understanding containers and containerization',
    content: `Containers are lightweight, standalone packages that include everything needed to run an application: code, runtime, system tools, libraries, and settings.`,
    diagram: 'Application → Container Image → Container Runtime → Running Container',
    example: 'A container is like a shipping container - it packages your application with all its dependencies, ensuring it runs the same way everywhere.',
    commands: [
      'podman ps',
      'podman images',
      'podman run -d nginx',
      'podman logs <container-id>',
    ],
    notes: [
      'Containers share the host OS kernel',
      'Lightweight compared to virtual machines',
      'Portable across different environments',
      'Isolated from other containers',
    ],
  },
  {
    id: 'kubernetes-basics',
    title: 'Kubernetes Basics',
    description: 'Core Kubernetes concepts and architecture',
    content: `Kubernetes is an open-source container orchestration platform that automates deployment, scaling, and management of containerized applications.`,
    diagram: 'Master Node (API Server, Scheduler, Controller) → Worker Nodes (Kubelet, Container Runtime, Pods)',
    example: 'Kubernetes is like an orchestra conductor - it coordinates all the containers (musicians) to work together harmoniously.',
    commands: [
      'oc get nodes',
      'oc get namespaces',
      'oc get all',
      'oc describe node <node-name>',
    ],
    notes: [
      'Master node manages the cluster',
      'Worker nodes run the applications',
      'Declarative configuration using YAML',
      'Self-healing and auto-scaling capabilities',
    ],
  },
  {
    id: 'pods',
    title: 'Pods',
    description: 'Understanding Pods - the smallest deployable units',
    content: `A Pod is the smallest deployable unit in Kubernetes. It represents a single instance of a running process and can contain one or more containers.`,
    diagram: 'Pod → Container(s) → Shared Network & Storage',
    example: 'A Pod is like a pea pod - it can contain one or more peas (containers) that share the same environment.',
    commands: [
      'oc get pods',
      'oc describe pod <pod-name>',
      'oc logs <pod-name>',
      'oc exec -it <pod-name> -- /bin/bash',
      'oc delete pod <pod-name>',
    ],
    notes: [
      'Pods are ephemeral - they can be created and destroyed',
      'Containers in a pod share the same IP address',
      'Pods are scheduled on worker nodes',
      'Each pod gets a unique IP address',
    ],
  },
  {
    id: 'deployments',
    title: 'Deployments',
    description: 'Managing application deployments and updates',
    content: `Deployments provide declarative updates for Pods and ReplicaSets. They manage the desired state of your application.`,
    diagram: 'Deployment → ReplicaSet → Pods',
    example: 'A Deployment is like a factory manager - it ensures the right number of workers (pods) are always running and handles updates smoothly.',
    commands: [
      'oc create deployment nginx --image=nginx',
      'oc get deployments',
      'oc describe deployment nginx',
      'oc scale deployment nginx --replicas=3',
      'oc rollout status deployment nginx',
      'oc rollout history deployment nginx',
    ],
    notes: [
      'Manages ReplicaSets automatically',
      'Supports rolling updates and rollbacks',
      'Ensures desired number of pods are running',
      'Self-healing - recreates failed pods',
    ],
  },
  {
    id: 'services',
    title: 'Services',
    description: 'Exposing applications with Services',
    content: `Services provide stable networking for Pods. They act as load balancers and provide a consistent way to access your application.`,
    diagram: 'Service (ClusterIP/NodePort/LoadBalancer) → Pod Selector → Pods',
    example: 'A Service is like a phone number - even if you change phones (pods), people can still reach you using the same number.',
    commands: [
      'oc expose deployment nginx --port=80',
      'oc get services',
      'oc describe service nginx',
      'oc get endpoints',
    ],
    notes: [
      'ClusterIP: Internal cluster access only',
      'NodePort: Exposes on each node\'s IP',
      'LoadBalancer: External load balancer',
      'Services use label selectors to find pods',
    ],
  },
  {
    id: 'routes',
    title: 'Routes',
    description: 'OpenShift Routes for external access',
    content: `Routes are OpenShift's way to expose services to external traffic. They provide HTTP/HTTPS routing with features like TLS termination.`,
    diagram: 'External Traffic → Route (with hostname) → Service → Pods',
    example: 'A Route is like a street address - it tells external visitors how to reach your application.',
    commands: [
      'oc expose service nginx',
      'oc get routes',
      'oc describe route nginx',
      'oc create route edge --service=nginx --hostname=myapp.example.com',
    ],
    notes: [
      'Routes are OpenShift-specific (not in vanilla Kubernetes)',
      'Support HTTP, HTTPS, and TLS termination',
      'Can configure custom hostnames',
      'Integrated with OpenShift router',
    ],
  },
  {
    id: 'projects-namespaces',
    title: 'Projects & Namespaces',
    description: 'Organizing resources with Projects',
    content: `Projects (OpenShift) and Namespaces (Kubernetes) provide logical isolation for resources. They're like separate workspaces.`,
    diagram: 'Cluster → Projects/Namespaces → Resources (Pods, Services, etc.)',
    example: 'A Project is like a folder on your computer - it keeps related files (resources) organized and separated from others.',
    commands: [
      'oc new-project myproject',
      'oc get projects',
      'oc project myproject',
      'oc describe project myproject',
      'oc delete project myproject',
    ],
    notes: [
      'Projects add additional features to namespaces',
      'Provide resource quotas and limits',
      'Enable multi-tenancy',
      'Each project has its own RBAC policies',
    ],
  },
  {
    id: 'oc-cli-basics',
    title: 'oc CLI Basics',
    description: 'Mastering the OpenShift command-line interface',
    content: `The oc CLI is your primary tool for interacting with OpenShift. It's compatible with kubectl and adds OpenShift-specific features.`,
    diagram: 'Developer → oc CLI → OpenShift API → Cluster Resources',
    example: 'The oc CLI is like a remote control - it lets you manage your OpenShift cluster from anywhere.',
    commands: [
      'oc login https://api.cluster.example.com',
      'oc whoami',
      'oc status',
      'oc get all',
      'oc logs -f <pod-name>',
      'oc rsh <pod-name>',
    ],
    notes: [
      'oc is a superset of kubectl',
      'Supports all kubectl commands',
      'Adds OpenShift-specific commands',
      'Can switch between projects easily',
    ],
  },
]

export default function LearnPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Beginner Learning Path
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Master OpenShift fundamentals with step-by-step tutorials, examples, and practice commands
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-12 bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Learning Progress
            </span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              0 / {tutorials.length} completed
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full" style={{ width: '0%' }}></div>
          </div>
        </div>

        {/* Tutorials */}
        <div className="space-y-8">
          {tutorials.map((tutorial, index) => (
            <div
              key={tutorial.id}
              id={tutorial.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700"
            >
              {/* Tutorial Header */}
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="bg-white text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
                        Lesson {index + 1}
                      </span>
                      <FiBook size={20} />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">{tutorial.title}</h2>
                    <p className="text-blue-100">{tutorial.description}</p>
                  </div>
                </div>
              </div>

              {/* Tutorial Content */}
              <div className="p-6 space-y-6">
                {/* Explanation */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white flex items-center">
                    <FiBook className="mr-2 text-blue-500" />
                    Explanation
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {tutorial.content}
                  </p>
                </div>

                {/* Diagram */}
                <div className="bg-blue-50 dark:bg-gray-900 p-4 rounded-lg border-l-4 border-blue-500">
                  <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white flex items-center">
                    <FiCode className="mr-2 text-blue-500" />
                    Architecture Diagram
                  </h3>
                  <div className="font-mono text-sm text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 p-4 rounded">
                    {tutorial.diagram}
                  </div>
                </div>

                {/* Real-world Example */}
                <div className="bg-green-50 dark:bg-gray-900 p-4 rounded-lg border-l-4 border-green-500">
                  <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white flex items-center">
                    <FiCheckCircle className="mr-2 text-green-500" />
                    Real-world Example
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 italic">
                    {tutorial.example}
                  </p>
                </div>

                {/* Practice Commands */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white flex items-center">
                    <FiCode className="mr-2 text-purple-500" />
                    Practice Commands
                  </h3>
                  <div className="space-y-3">
                    {tutorial.commands.map((command, cmdIndex) => (
                      <CodeBlock key={cmdIndex} code={command} language="bash" showLineNumbers={false} />
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div className="bg-yellow-50 dark:bg-gray-900 p-4 rounded-lg border-l-4 border-yellow-500">
                  <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white flex items-center">
                    <FiAlertCircle className="mr-2 text-yellow-500" />
                    Key Notes
                  </h3>
                  <ul className="space-y-2">
                    {tutorial.notes.map((note, noteIndex) => (
                      <li key={noteIndex} className="flex items-start text-gray-700 dark:text-gray-300">
                        <span className="text-yellow-500 mr-2">•</span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Next Steps */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready for More?</h2>
          <p className="text-xl mb-6 text-blue-100">
            Practice what you've learned with our interactive command terminal
          </p>
          <a
            href="/commands"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
          >
            Try Practice Commands
          </a>
        </div>
      </div>
    </div>
  )
}

// Made with Bob
