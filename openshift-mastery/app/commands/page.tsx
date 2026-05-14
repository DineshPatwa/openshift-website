'use client'

import { useState, useRef, useEffect } from 'react'
import { FiTerminal, FiRefreshCw, FiBook } from 'react-icons/fi'

interface CommandOutput {
  command: string
  output: string
  timestamp: Date
}

const commandDatabase: Record<string, string> = {
  'oc version': `Client Version: 4.12.0
Kubernetes Version: v1.25.0`,
  
  'oc get pods': `NAME                     READY   STATUS    RESTARTS   AGE
nginx-7c6d8f9c4b-2xk9m   1/1     Running   0          2d
redis-6b8fc44c9d-7hjkl   1/1     Running   0          1d
mysql-5d7b9c8f6d-9plmn   1/1     Running   0          3d`,

  'oc get nodes': `NAME                STATUS   ROLES           AGE   VERSION
master-0            Ready    control-plane   45d   v1.25.0
worker-0            Ready    worker          45d   v1.25.0
worker-1            Ready    worker          45d   v1.25.0`,

  'oc get services': `NAME         TYPE        CLUSTER-IP       EXTERNAL-IP   PORT(S)    AGE
kubernetes   ClusterIP   172.30.0.1       <none>        443/TCP    45d
nginx        ClusterIP   172.30.123.45    <none>        80/TCP     2d
redis        ClusterIP   172.30.234.56    <none>        6379/TCP   1d`,

  'oc get deployments': `NAME    READY   UP-TO-DATE   AVAILABLE   AGE
nginx   1/1     1            1           2d
redis   1/1     1            1           1d
mysql   1/1     1            1           3d`,

  'oc get routes': `NAME    HOST/PORT                          PATH   SERVICES   PORT   TERMINATION   WILDCARD
nginx   nginx-myproject.apps.example.com          nginx      80                   None`,

  'oc describe pod nginx': `Name:         nginx-7c6d8f9c4b-2xk9m
Namespace:    myproject
Priority:     0
Node:         worker-0/192.168.1.10
Start Time:   Mon, 12 May 2026 10:30:00 +0530
Labels:       app=nginx
Status:       Running
IP:           10.128.2.15
Containers:
  nginx:
    Image:          nginx:latest
    Port:           80/TCP
    State:          Running
    Ready:          True`,

  'oc logs nginx': `2026/05/14 06:30:00 [notice] 1#1: nginx/1.21.0
2026/05/14 06:30:00 [notice] 1#1: built by gcc 10.2.1
2026/05/14 06:30:00 [notice] 1#1: OS: Linux 5.10.0
2026/05/14 06:30:00 [notice] 1#1: start worker processes`,

  'oc create deployment nginx --image=nginx': `deployment.apps/nginx created`,

  'oc scale deployment nginx --replicas=3': `deployment.apps/nginx scaled`,

  'oc expose deployment nginx --port=80': `service/nginx exposed`,

  'oc expose service nginx': `route.route.openshift.io/nginx exposed`,

  'oc new-project myproject': `Now using project "myproject" on server "https://api.cluster.example.com:6443".

You can add applications to this project with the 'new-app' command.`,

  'oc project': `Using project "myproject" on server "https://api.cluster.example.com:6443".`,

  'oc status': `In project myproject on server https://api.cluster.example.com:6443

http://nginx-myproject.apps.example.com to pod port 80 (svc/nginx)
  deployment/nginx deploys nginx:latest
    deployment #1 running for 2 days - 1 pod

3 infos identified, use 'oc status --suggest' to see details.`,

  'oc get all': `NAME                         READY   STATUS    RESTARTS   AGE
pod/nginx-7c6d8f9c4b-2xk9m   1/1     Running   0          2d

NAME            TYPE        CLUSTER-IP      EXTERNAL-IP   PORT(S)   AGE
service/nginx   ClusterIP   172.30.123.45   <none>        80/TCP    2d

NAME                    READY   UP-TO-DATE   AVAILABLE   AGE
deployment.apps/nginx   1/1     1            1           2d

NAME                               DESIRED   CURRENT   READY   AGE
replicaset.apps/nginx-7c6d8f9c4b   1         1         1       2d`,

  'oc whoami': `developer`,

  'oc login': `Login successful.

You have access to 67 projects, the list has been suppressed. You can list all projects with 'oc projects'

Using project "myproject".`,

  'help': `Available Commands:
  oc version                              - Show OpenShift version
  oc get pods                             - List all pods
  oc get nodes                            - List all nodes
  oc get services                         - List all services
  oc get deployments                      - List all deployments
  oc get routes                           - List all routes
  oc get all                              - List all resources
  oc describe pod <name>                  - Describe a pod
  oc logs <pod-name>                      - Show pod logs
  oc create deployment <name> --image=<>  - Create deployment
  oc scale deployment <name> --replicas=N - Scale deployment
  oc expose deployment <name> --port=N    - Expose deployment
  oc expose service <name>                - Create route
  oc new-project <name>                   - Create new project
  oc project                              - Show current project
  oc status                               - Show project status
  oc whoami                               - Show current user
  oc login                                - Login to cluster
  clear                                   - Clear terminal
  help                                    - Show this help`,

  'clear': 'CLEAR_TERMINAL',
}

const exampleCommands = [
  'oc get pods',
  'oc get nodes',
  'oc describe pod nginx',
  'oc logs nginx',
  'oc create deployment nginx --image=nginx',
  'oc scale deployment nginx --replicas=3',
  'oc expose deployment nginx --port=80',
  'oc get all',
]

export default function CommandsPage() {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<CommandOutput[]>([
    {
      command: 'welcome',
      output: 'Welcome to OpenShift Command Practice Terminal!\nType "help" to see available commands or try the example commands below.',
      timestamp: new Date(),
    },
  ])
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const terminalRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [history])

  const executeCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase()
    
    if (trimmedCmd === 'clear') {
      setHistory([])
      return
    }

    let output = commandDatabase[trimmedCmd] || 
                 commandDatabase[cmd.trim()] ||
                 `Command not found: ${cmd}\nType "help" to see available commands.`

    if (output === 'CLEAR_TERMINAL') {
      setHistory([])
      return
    }

    const newEntry: CommandOutput = {
      command: cmd,
      output,
      timestamp: new Date(),
    }

    setHistory([...history, newEntry])
    setCommandHistory([...commandHistory, cmd])
    setHistoryIndex(-1)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim()) {
      executeCommand(input)
      setInput('')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (commandHistory.length > 0) {
        const newIndex = historyIndex + 1
        if (newIndex < commandHistory.length) {
          setHistoryIndex(newIndex)
          setInput(commandHistory[commandHistory.length - 1 - newIndex])
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setInput(commandHistory[commandHistory.length - 1 - newIndex])
      } else if (historyIndex === 0) {
        setHistoryIndex(-1)
        setInput('')
      }
    }
  }

  const clearTerminal = () => {
    setHistory([])
  }

  const runExampleCommand = (cmd: string) => {
    setInput(cmd)
    inputRef.current?.focus()
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Practice OpenShift Commands
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Learn by doing! Practice OpenShift CLI commands in our interactive terminal simulator
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Terminal */}
          <div className="lg:col-span-2">
            <div className="bg-gray-900 rounded-lg shadow-2xl overflow-hidden">
              {/* Terminal Header */}
              <div className="bg-gray-800 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <FiTerminal className="text-green-400" size={20} />
                  <span className="text-gray-300 font-semibold">OpenShift Terminal</span>
                </div>
                <button
                  onClick={clearTerminal}
                  className="flex items-center space-x-2 px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded text-gray-300 text-sm transition-colors"
                >
                  <FiRefreshCw size={14} />
                  <span>Clear</span>
                </button>
              </div>

              {/* Terminal Body */}
              <div
                ref={terminalRef}
                className="p-4 h-96 overflow-y-auto font-mono text-sm"
              >
                {history.map((entry, index) => (
                  <div key={index} className="mb-4">
                    {entry.command !== 'welcome' && (
                      <div className="flex items-start">
                        <span className="text-green-400 mr-2">$</span>
                        <span className="text-gray-300">{entry.command}</span>
                      </div>
                    )}
                    <div className="text-gray-400 whitespace-pre-wrap mt-1 ml-4">
                      {entry.output}
                    </div>
                  </div>
                ))}
              </div>

              {/* Terminal Input */}
              <form onSubmit={handleSubmit} className="bg-gray-800 px-4 py-3 flex items-center">
                <span className="text-green-400 mr-2">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent text-gray-300 outline-none font-mono"
                  placeholder="Type a command... (try 'help')"
                  autoFocus
                />
              </form>
            </div>

            {/* Tips */}
            <div className="mt-4 bg-blue-50 dark:bg-gray-800 rounded-lg p-4 border-l-4 border-blue-500">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                <FiBook className="mr-2 text-blue-500" />
                Pro Tips
              </h3>
              <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
                <li>• Use ↑ and ↓ arrow keys to navigate command history</li>
                <li>• Type "help" to see all available commands</li>
                <li>• Type "clear" to clear the terminal</li>
                <li>• Commands are case-insensitive</li>
              </ul>
            </div>
          </div>

          {/* Example Commands Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                Example Commands
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Click on any command to try it:
              </p>
              <div className="space-y-2">
                {exampleCommands.map((cmd, index) => (
                  <button
                    key={index}
                    onClick={() => runExampleCommand(cmd)}
                    className="w-full text-left px-3 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded text-sm font-mono text-gray-800 dark:text-gray-200 transition-colors"
                  >
                    {cmd}
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">
                  Quick Reference
                </h3>
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <div>
                    <span className="font-mono text-blue-600 dark:text-blue-400">oc get</span>
                    <span className="ml-2">List resources</span>
                  </div>
                  <div>
                    <span className="font-mono text-blue-600 dark:text-blue-400">oc describe</span>
                    <span className="ml-2">Show details</span>
                  </div>
                  <div>
                    <span className="font-mono text-blue-600 dark:text-blue-400">oc create</span>
                    <span className="ml-2">Create resource</span>
                  </div>
                  <div>
                    <span className="font-mono text-blue-600 dark:text-blue-400">oc logs</span>
                    <span className="ml-2">View logs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Resources */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Want to Learn More?</h2>
          <p className="text-xl mb-6 text-blue-100">
            Check out our comprehensive tutorials to master OpenShift
          </p>
          <a
            href="/learn"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
          >
            View Tutorials
          </a>
        </div>
      </div>
    </div>
  )
}

// Made with Bob
