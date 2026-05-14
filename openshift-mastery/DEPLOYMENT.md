# 🚀 Deployment Guide

This guide covers multiple deployment options for OpenShift Mastery.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Local Development](#local-development)
- [Docker Deployment](#docker-deployment)
- [Vercel Deployment](#vercel-deployment)
- [Google Cloud Run](#google-cloud-run)
- [Kubernetes Deployment](#kubernetes-deployment)
- [OpenShift Deployment](#openshift-deployment)

## Prerequisites

- Node.js 18+
- Docker (for containerized deployments)
- kubectl (for Kubernetes)
- oc CLI (for OpenShift)
- Git

## Local Development

### 1. Clone and Install

```bash
git clone https://github.com/yourusername/openshift-mastery.git
cd openshift-mastery
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
npm start
```

## Docker Deployment

### Build Image

```bash
docker build -t openshift-mastery:latest .
```

### Run Container

```bash
docker run -d \
  -p 3000:3000 \
  --name openshift-mastery \
  openshift-mastery:latest
```

### Using Docker Compose

```bash
docker-compose up -d
```

### Push to Registry

```bash
# Tag image
docker tag openshift-mastery:latest your-registry/openshift-mastery:latest

# Push to registry
docker push your-registry/openshift-mastery:latest
```

## Vercel Deployment

### Option 1: Deploy Button

Click the "Deploy with Vercel" button in README.md

### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Option 3: GitHub Integration

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Configure settings
5. Deploy

### Environment Variables

Add in Vercel dashboard:
```
NEXT_PUBLIC_API_URL=your_api_url
```

## Google Cloud Run

### 1. Build and Push to Google Container Registry

```bash
# Set project
gcloud config set project YOUR_PROJECT_ID

# Build image
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/openshift-mastery

# Or use Docker
docker build -t gcr.io/YOUR_PROJECT_ID/openshift-mastery .
docker push gcr.io/YOUR_PROJECT_ID/openshift-mastery
```

### 2. Deploy to Cloud Run

```bash
gcloud run deploy openshift-mastery \
  --image gcr.io/YOUR_PROJECT_ID/openshift-mastery \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 3000 \
  --memory 512Mi \
  --cpu 1
```

### 3. Get Service URL

```bash
gcloud run services describe openshift-mastery \
  --platform managed \
  --region us-central1 \
  --format 'value(status.url)'
```

## Kubernetes Deployment

### 1. Build and Push Image

```bash
# Build
docker build -t your-registry/openshift-mastery:v1.0.0 .

# Push
docker push your-registry/openshift-mastery:v1.0.0
```

### 2. Update Deployment YAML

Edit `k8s/deployment.yaml` and update image:

```yaml
spec:
  containers:
  - name: openshift-mastery
    image: your-registry/openshift-mastery:v1.0.0
```

### 3. Deploy to Kubernetes

```bash
# Create namespace
kubectl create namespace openshift-mastery

# Apply deployment
kubectl apply -f k8s/deployment.yaml -n openshift-mastery

# Check status
kubectl get pods -n openshift-mastery
kubectl get services -n openshift-mastery
kubectl get ingress -n openshift-mastery
```

### 4. Access Application

```bash
# Port forward for testing
kubectl port-forward svc/openshift-mastery 3000:80 -n openshift-mastery

# Or get external IP
kubectl get svc openshift-mastery -n openshift-mastery
```

## OpenShift Deployment

### Method 1: Using oc CLI with Manifests

#### 1. Login to OpenShift

```bash
oc login https://api.your-cluster.com:6443
```

#### 2. Create Project

```bash
oc new-project openshift-mastery
```

#### 3. Build and Push Image

```bash
# Build locally
docker build -t openshift-mastery:latest .

# Tag for OpenShift registry
docker tag openshift-mastery:latest \
  default-route-openshift-image-registry.apps.your-cluster.com/openshift-mastery/openshift-mastery:latest

# Login to OpenShift registry
docker login -u $(oc whoami) -p $(oc whoami -t) \
  default-route-openshift-image-registry.apps.your-cluster.com

# Push image
docker push default-route-openshift-image-registry.apps.your-cluster.com/openshift-mastery/openshift-mastery:latest
```

#### 4. Deploy Application

```bash
# Apply deployment
oc apply -f k8s/deployment.yaml

# Check status
oc get pods
oc get services
oc get routes
```

#### 5. Get Application URL

```bash
oc get route openshift-mastery -o jsonpath='{.spec.host}'
```

### Method 2: Source-to-Image (S2I)

#### 1. Create App from Git

```bash
oc new-app nodejs:18~https://github.com/yourusername/openshift-mastery.git \
  --name=openshift-mastery
```

#### 2. Expose Service

```bash
oc expose svc/openshift-mastery
```

#### 3. Monitor Build

```bash
oc logs -f bc/openshift-mastery
```

#### 4. Get URL

```bash
oc get route openshift-mastery
```

### Method 3: Using OpenShift Web Console

1. Login to OpenShift Web Console
2. Create new project: `openshift-mastery`
3. Click "Add" → "Import from Git"
4. Enter repository URL
5. Select Node.js builder image
6. Configure resources:
   - CPU: 250m - 500m
   - Memory: 256Mi - 512Mi
7. Click "Create"
8. Wait for build to complete
9. Access via generated route

### Configure Auto-scaling

```bash
# Create HPA
oc autoscale deployment openshift-mastery \
  --min=2 \
  --max=10 \
  --cpu-percent=70

# Check HPA status
oc get hpa
```

### Configure Resource Limits

```bash
# Set resource quotas
oc create quota openshift-mastery-quota \
  --hard=cpu=2,memory=2Gi,pods=10

# Set limit ranges
oc create limitrange openshift-mastery-limits \
  --type=Container \
  --default-request=cpu=250m,memory=256Mi \
  --default=cpu=500m,memory=512Mi
```

### Enable HTTPS

```bash
# Create secure route
oc create route edge openshift-mastery-secure \
  --service=openshift-mastery \
  --insecure-policy=Redirect
```

## Environment Variables

### Production Environment Variables

Create `.env.production`:

```env
NODE_ENV=production
NEXT_PUBLIC_API_URL=https://api.example.com
```

### Kubernetes/OpenShift Secrets

```bash
# Create secret
kubectl create secret generic app-secrets \
  --from-literal=API_KEY=your-api-key \
  -n openshift-mastery

# Or in OpenShift
oc create secret generic app-secrets \
  --from-literal=API_KEY=your-api-key
```

Update deployment to use secrets:

```yaml
env:
- name: API_KEY
  valueFrom:
    secretKeyRef:
      name: app-secrets
      key: API_KEY
```

## Monitoring and Logging

### View Logs

```bash
# Kubernetes
kubectl logs -f deployment/openshift-mastery -n openshift-mastery

# OpenShift
oc logs -f deployment/openshift-mastery
```

### Check Health

```bash
# Kubernetes
kubectl get pods -n openshift-mastery
kubectl describe pod <pod-name> -n openshift-mastery

# OpenShift
oc get pods
oc describe pod <pod-name>
```

## Troubleshooting

### Common Issues

#### 1. Image Pull Errors

```bash
# Check image pull secrets
kubectl get secrets -n openshift-mastery

# Create image pull secret
kubectl create secret docker-registry regcred \
  --docker-server=your-registry \
  --docker-username=your-username \
  --docker-password=your-password \
  -n openshift-mastery
```

#### 2. Pod Crashes

```bash
# Check logs
kubectl logs <pod-name> -n openshift-mastery --previous

# Check events
kubectl get events -n openshift-mastery --sort-by='.lastTimestamp'
```

#### 3. Service Not Accessible

```bash
# Check service
kubectl get svc -n openshift-mastery
kubectl describe svc openshift-mastery -n openshift-mastery

# Check endpoints
kubectl get endpoints -n openshift-mastery
```

## Rollback

### Kubernetes

```bash
# View rollout history
kubectl rollout history deployment/openshift-mastery -n openshift-mastery

# Rollback to previous version
kubectl rollout undo deployment/openshift-mastery -n openshift-mastery

# Rollback to specific revision
kubectl rollout undo deployment/openshift-mastery --to-revision=2 -n openshift-mastery
```

### OpenShift

```bash
# View deployment history
oc rollout history deployment/openshift-mastery

# Rollback
oc rollout undo deployment/openshift-mastery

# Rollback to specific version
oc rollout undo deployment/openshift-mastery --to-revision=2
```

## Performance Optimization

### 1. Enable Caching

Add to `next.config.js`:

```javascript
module.exports = {
  compress: true,
  poweredByHeader: false,
}
```

### 2. Optimize Images

Use Next.js Image component for automatic optimization.

### 3. Enable CDN

Configure CDN in front of your deployment for static assets.

## Security Best Practices

1. **Use HTTPS**: Always enable TLS/SSL
2. **Set Security Headers**: Configure in `next.config.js`
3. **Use Secrets**: Never commit sensitive data
4. **Regular Updates**: Keep dependencies updated
5. **Resource Limits**: Set appropriate CPU/memory limits
6. **Network Policies**: Restrict pod-to-pod communication
7. **RBAC**: Use proper role-based access control

## Support

For deployment issues:
- Check logs first
- Review documentation
- Open GitHub issue
- Contact support: contact@openshiftmastery.com

---

**Happy Deploying! 🚀**