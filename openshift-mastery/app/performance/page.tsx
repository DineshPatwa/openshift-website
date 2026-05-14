import CodeBlock from '@/components/ui/CodeBlock'
import { FiActivity, FiCpu, FiDatabase, FiTrendingUp, FiAlertCircle } from 'react-icons/fi'

const performanceTopics = [
  {
    id: 'oc-adm-top',
    title: 'oc adm top - Resource Monitoring',
    icon: FiActivity,
    description: 'Monitor CPU and memory usage of nodes and pods',
    content: `The 'oc adm top' command provides real-time resource usage metrics for your cluster. It's essential for identifying performance bottlenecks.`,
    commands: [
      {
        title: 'View Node Resource Usage',
        code: 'oc adm top nodes',
        output: `NAME       CPU(cores)   CPU%   MEMORY(bytes)   MEMORY%
master-0   450m         22%    4096Mi          51%
worker-0   890m         44%    6144Mi          76%
worker-1   720m         36%    5120Mi          64%`,
      },
      {
        title: 'View Pod Resource Usage',
        code: 'oc adm top pods',
        output: `NAME                     CPU(cores)   MEMORY(bytes)
nginx-7c6d8f9c4b-2xk9m   10m          64Mi
redis-6b8fc44c9d-7hjkl   25m          128Mi
mysql-5d7b9c8f6d-9plmn   150m         512Mi`,
      },
      {
        title: 'Sort Pods by CPU Usage',
        code: 'oc adm top pods --sort-by=cpu',
        output: `NAME                     CPU(cores)   MEMORY(bytes)
mysql-5d7b9c8f6d-9plmn   150m         512Mi
redis-6b8fc44c9d-7hjkl   25m          128Mi
nginx-7c6d8f9c4b-2xk9m   10m          64Mi`,
      },
    ],
    troubleshooting: [
      'High CPU usage may indicate inefficient code or insufficient resources',
      'Memory leaks show as gradually increasing memory usage',
      'Compare usage against resource limits and requests',
    ],
  },
  {
    id: 'cpu-monitoring',
    title: 'CPU Performance Analysis',
    icon: FiCpu,
    description: 'Analyzing and optimizing CPU usage',
    content: `CPU performance issues can severely impact application responsiveness. Learn to identify and resolve CPU bottlenecks.`,
    commands: [
      {
        title: 'Check Pod CPU Limits',
        code: 'oc describe pod <pod-name> | grep -A 5 "Limits"',
        output: `Limits:
  cpu:     500m
  memory:  512Mi
Requests:
  cpu:     250m
  memory:  256Mi`,
      },
      {
        title: 'View CPU Throttling',
        code: 'oc get pods -o json | jq \'.items[] | {name: .metadata.name, cpu: .spec.containers[].resources}\'',
        output: `{
  "name": "nginx-7c6d8f9c4b-2xk9m",
  "cpu": {
    "limits": {"cpu": "500m"},
    "requests": {"cpu": "250m"}
  }
}`,
      },
    ],
    troubleshooting: [
      'CPU throttling occurs when pod exceeds CPU limits',
      'Set appropriate CPU requests based on actual usage',
      'Use HPA (Horizontal Pod Autoscaler) for dynamic scaling',
      'Profile application code to identify CPU-intensive operations',
    ],
    realWorldExample: `Enterprise Scenario: An e-commerce application experiences slow response times during peak hours. Investigation reveals:
- CPU usage spikes to 95% during checkout process
- Payment processing service is CPU-bound
- Solution: Increased CPU limits from 500m to 1000m and implemented caching for product catalog queries
- Result: Response time improved from 3s to 500ms`,
  },
  {
    id: 'memory-analysis',
    title: 'Memory Analysis & Optimization',
    icon: FiDatabase,
    description: 'Detecting and fixing memory issues',
    content: `Memory issues like leaks and OOM (Out of Memory) errors are common in containerized applications. Learn to diagnose and fix them.`,
    commands: [
      {
        title: 'Check Memory Usage',
        code: 'oc adm top pods --containers',
        output: `POD                      NAME     CPU(cores)   MEMORY(bytes)
nginx-7c6d8f9c4b-2xk9m   nginx    10m          64Mi
redis-6b8fc44c9d-7hjkl   redis    25m          128Mi
mysql-5d7b9c8f6d-9plmn   mysql    150m         512Mi`,
      },
      {
        title: 'Check for OOMKilled Pods',
        code: 'oc get pods -o json | jq \'.items[] | select(.status.containerStatuses[]?.lastState.terminated.reason=="OOMKilled") | .metadata.name\'',
        output: `"app-backend-5d7b9c8f6d-xyz12"
"worker-queue-6b8fc44c9d-abc34"`,
      },
      {
        title: 'View Memory Events',
        code: 'oc get events --field-selector reason=OOMKilling',
        output: `LAST SEEN   TYPE      REASON       OBJECT                    MESSAGE
2m          Warning   OOMKilling   pod/app-backend-xyz12     Memory cgroup out of memory`,
      },
    ],
    troubleshooting: [
      'OOMKilled indicates pod exceeded memory limits',
      'Gradual memory increase suggests memory leak',
      'Use heap dumps to analyze Java application memory',
      'Implement proper connection pooling for databases',
    ],
    realWorldExample: `Banking Application Issue: Transaction processing service crashes randomly.
- Investigation: Pods show OOMKilled status
- Root Cause: Database connection pool not properly closed
- Memory usage: 256Mi → 512Mi → 1Gi → OOMKilled
- Solution: Fixed connection leak, implemented proper connection pooling with max 20 connections
- Result: Stable memory usage at 384Mi, zero crashes in 30 days`,
  },
  {
    id: 'jvm-troubleshooting',
    title: 'JVM Performance Tuning',
    icon: FiTrendingUp,
    description: 'Optimizing Java applications in OpenShift',
    content: `Java applications require specific tuning for containerized environments. Learn JVM optimization techniques.`,
    commands: [
      {
        title: 'Get JVM Heap Usage',
        code: 'oc exec <pod-name> -- jstat -gc 1',
        output: `S0C    S1C    S0U    S1U      EC       EU        OC         OU       MC     MU    CCSC   CCSU   YGC     YGCT    FGC    FGCT     GCT
2048.0 2048.0  0.0   1024.0  16384.0  8192.0   32768.0   16384.0  21248.0 20512.0 2560.0 2304.0    15    0.234     2    0.156    0.390`,
      },
      {
        title: 'Thread Dump',
        code: 'oc exec <pod-name> -- jstack 1 > thread-dump.txt',
        output: `Full thread dump OpenJDK 64-Bit Server VM (11.0.12+7 mixed mode):

"http-nio-8080-exec-1" #23 daemon prio=5 os_prio=0 tid=0x00007f8c4c001000 nid=0x1a runnable
   java.lang.Thread.State: RUNNABLE
        at java.net.SocketInputStream.socketRead0(Native Method)`,
      },
      {
        title: 'Set JVM Options',
        code: `oc set env deployment/myapp \\
  JAVA_OPTS="-Xms512m -Xmx1024m -XX:+UseG1GC -XX:MaxGCPauseMillis=200"`,
        output: `deployment.apps/myapp env updated`,
      },
    ],
    troubleshooting: [
      'Set -Xms and -Xmx to same value to avoid heap resizing',
      'Use G1GC for applications with large heaps (>4GB)',
      'Monitor GC pause times - should be <200ms',
      'Set MaxRAMPercentage for container-aware heap sizing',
    ],
    realWorldExample: `Microservices Platform: Spring Boot services experiencing long GC pauses.
- Symptoms: 5-10 second response delays, timeout errors
- Analysis: Full GC taking 8 seconds, heap size 2GB
- JVM Settings Before: -Xms256m -Xmx2048m (default GC)
- JVM Settings After: -Xms1536m -Xmx1536m -XX:+UseG1GC -XX:MaxGCPauseMillis=200
- Result: GC pause reduced to 150ms, 99th percentile latency from 8s to 300ms`,
  },
  {
    id: 'database-performance',
    title: 'Database Performance & Connection Pooling',
    icon: FiDatabase,
    description: 'Optimizing database connections and queries',
    content: `Database bottlenecks are common in enterprise applications. Learn to optimize database performance.`,
    commands: [
      {
        title: 'Check Database Connections',
        code: 'oc exec <postgres-pod> -- psql -U postgres -c "SELECT count(*) FROM pg_stat_activity;"',
        output: ` count
-------
    45
(1 row)`,
      },
      {
        title: 'View Slow Queries',
        code: 'oc exec <postgres-pod> -- psql -U postgres -c "SELECT query, calls, total_time FROM pg_stat_statements ORDER BY total_time DESC LIMIT 5;"',
        output: `query                                    | calls | total_time
-----------------------------------------|-------|------------
SELECT * FROM orders WHERE status=...    | 15234 | 45678.23
UPDATE inventory SET quantity=...        | 8901  | 23456.78
SELECT * FROM products JOIN...          | 5678  | 12345.67`,
      },
    ],
    troubleshooting: [
      'Connection pool exhaustion causes "too many connections" errors',
      'Set pool size based on: (core_count * 2) + effective_spindle_count',
      'Use connection pooling: HikariCP (Java), pgbouncer (PostgreSQL)',
      'Monitor connection wait times and pool utilization',
    ],
    realWorldExample: `E-commerce Platform: Application crashes during flash sales.
- Error: "FATAL: sorry, too many clients already"
- Investigation: 500 concurrent connections, PostgreSQL max_connections=100
- Root Cause: No connection pooling, each request creates new connection
- Solution:
  * Implemented HikariCP with pool size 20
  * Set connection timeout 30s
  * Enabled connection validation
  * Added pgbouncer as connection pooler
- Result: Handled 10x traffic with 20 connections, zero database errors`,
  },
  {
    id: 'load-testing',
    title: 'Load Testing & Capacity Planning',
    icon: FiTrendingUp,
    description: 'Testing application performance under load',
    content: `Load testing helps identify performance limits before production issues occur.`,
    commands: [
      {
        title: 'Simple Load Test with curl',
        code: `for i in {1..1000}; do
  curl -s http://myapp.example.com > /dev/null &
done
wait`,
        output: `# Generates 1000 concurrent requests`,
      },
      {
        title: 'Load Test with Apache Bench',
        code: 'ab -n 10000 -c 100 http://myapp.example.com/',
        output: `Concurrency Level:      100
Time taken for tests:   45.234 seconds
Complete requests:      10000
Failed requests:        0
Requests per second:    221.08 [#/sec]
Time per request:       452.340 [ms]
Transfer rate:          1234.56 [Kbytes/sec]`,
      },
    ],
    troubleshooting: [
      'Start with low load and gradually increase',
      'Monitor CPU, memory, and response times during tests',
      'Test different scenarios: peak load, sustained load, spike load',
      'Use tools like JMeter, Gatling, or k6 for complex scenarios',
    ],
    realWorldExample: `SaaS Application: Planning for 10x user growth.
- Current: 1000 concurrent users, 50 req/sec
- Target: 10000 concurrent users, 500 req/sec
- Load Test Results:
  * At 200 req/sec: Response time 200ms, CPU 60%
  * At 400 req/sec: Response time 800ms, CPU 85%
  * At 500 req/sec: Response time 3s, CPU 95%, errors 5%
- Bottleneck: Database connection pool (20 connections)
- Solution: Increased pool to 50, added read replicas, implemented caching
- Final Result: Handled 600 req/sec with 300ms response time`,
  },
  {
    id: 'prometheus-grafana',
    title: 'Monitoring with Prometheus & Grafana',
    icon: FiActivity,
    description: 'Setting up comprehensive monitoring',
    content: `Prometheus and Grafana provide powerful monitoring and visualization for OpenShift applications.`,
    commands: [
      {
        title: 'Query Pod CPU Usage',
        code: 'rate(container_cpu_usage_seconds_total{pod="nginx-7c6d8f9c4b-2xk9m"}[5m])',
        output: `{pod="nginx-7c6d8f9c4b-2xk9m"} 0.045`,
      },
      {
        title: 'Query Memory Usage',
        code: 'container_memory_usage_bytes{pod="nginx-7c6d8f9c4b-2xk9m"}',
        output: `{pod="nginx-7c6d8f9c4b-2xk9m"} 67108864`,
      },
      {
        title: 'Query HTTP Request Rate',
        code: 'rate(http_requests_total[5m])',
        output: `{method="GET",status="200"} 45.2
{method="POST",status="201"} 12.8
{method="GET",status="404"} 2.1`,
      },
    ],
    troubleshooting: [
      'Set up alerts for critical metrics (CPU >80%, Memory >90%)',
      'Create dashboards for different teams (Dev, Ops, Business)',
      'Use recording rules for frequently queried metrics',
      'Implement SLOs (Service Level Objectives) and SLIs',
    ],
    realWorldExample: `Financial Services Platform: Need real-time monitoring for compliance.
- Requirements: 
  * Track all API calls with <100ms latency
  * Alert on error rate >1%
  * Monitor transaction processing times
- Implementation:
  * Prometheus scraping every 15s
  * Custom metrics for business KPIs
  * Grafana dashboards for each service
  * PagerDuty integration for critical alerts
- Result: 
  * Detected and resolved issues 10x faster
  * Reduced MTTR from 2 hours to 15 minutes
  * Proactive scaling based on metrics`,
  },
]

export default function PerformancePage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Performance Testing & Monitoring
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Master performance optimization, troubleshooting, and monitoring in OpenShift
          </p>
        </div>

        {/* Topics */}
        <div className="space-y-12">
          {performanceTopics.map((topic) => (
            <div
              key={topic.id}
              id={topic.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700"
            >
              {/* Topic Header */}
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                    <topic.icon size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold mb-1">{topic.title}</h2>
                    <p className="text-purple-100">{topic.description}</p>
                  </div>
                </div>
              </div>

              {/* Topic Content */}
              <div className="p-6 space-y-6">
                {/* Overview */}
                <div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {topic.content}
                  </p>
                </div>

                {/* Commands */}
                <div className="space-y-4">
                  {topic.commands.map((cmd, index) => (
                    <div key={index} className="space-y-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {cmd.title}
                      </h3>
                      <CodeBlock code={cmd.code} language="bash" showLineNumbers={false} />
                      {cmd.output && (
                        <div className="bg-gray-900 text-gray-300 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                          <pre>{cmd.output}</pre>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Troubleshooting Tips */}
                <div className="bg-yellow-50 dark:bg-gray-900 p-4 rounded-lg border-l-4 border-yellow-500">
                  <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white flex items-center">
                    <FiAlertCircle className="mr-2 text-yellow-500" />
                    Troubleshooting Tips
                  </h3>
                  <ul className="space-y-2">
                    {topic.troubleshooting.map((tip, index) => (
                      <li key={index} className="flex items-start text-gray-700 dark:text-gray-300">
                        <span className="text-yellow-500 mr-2">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Real-world Example */}
                {topic.realWorldExample && (
                  <div className="bg-green-50 dark:bg-gray-900 p-4 rounded-lg border-l-4 border-green-500">
                    <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">
                      🏢 Real-world Enterprise Example
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                      {topic.realWorldExample}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Best Practices */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-6 text-center">Performance Best Practices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="font-semibold mb-2">🎯 Set Resource Limits</h3>
              <p className="text-sm text-blue-100">
                Always define CPU and memory limits to prevent resource exhaustion
              </p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="font-semibold mb-2">📊 Monitor Continuously</h3>
              <p className="text-sm text-blue-100">
                Use Prometheus and Grafana for real-time monitoring and alerting
              </p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="font-semibold mb-2">🔄 Implement Auto-scaling</h3>
              <p className="text-sm text-blue-100">
                Use HPA to automatically scale based on metrics
              </p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="font-semibold mb-2">🧪 Load Test Regularly</h3>
              <p className="text-sm text-blue-100">
                Test performance before deploying to production
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Made with Bob
