# 🚀 OpenShift Mastery

A modern, comprehensive learning platform for mastering Red Hat OpenShift from beginner to advanced level. Built with Next.js, TypeScript, and Tailwind CSS.

![OpenShift Mastery](https://img.shields.io/badge/OpenShift-Learning-red)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38bdf8)

## ✨ Features

- 📚 **Comprehensive Tutorials** - Step-by-step guides from beginner to advanced
- 💻 **Interactive Terminal** - Practice OpenShift commands in a safe simulator
- 🎯 **Real-world Examples** - Enterprise scenarios and troubleshooting
- 🔧 **Performance Monitoring** - Learn optimization and monitoring techniques
- 🌓 **Dark/Light Mode** - Comfortable learning experience
- 📱 **Fully Responsive** - Works on all devices
- ⚡ **Fast & Modern** - Built with Next.js 14 and React 18
- 🎨 **Beautiful UI** - Glassmorphism effects and smooth animations

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Available Pages](#-available-pages)
- [Development](#-development)
- [Deployment](#-deployment)
- [Docker](#-docker)
- [Kubernetes/OpenShift](#-kubernetesopenshift)
- [Contributing](#-contributing)
- [License](#-license)

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Theme:** next-themes
- **Icons:** react-icons
- **Syntax Highlighting:** react-syntax-highlighter, prismjs
- **Deployment:** Vercel, Docker, Kubernetes, OpenShift

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/openshift-mastery.git
cd openshift-mastery
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Run the development server**
```bash
npm run dev
# or
yarn dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
openshift-mastery/
├── app/                      # Next.js app directory
│   ├── about/               # About page
│   ├── commands/            # Interactive terminal page
│   ├── contact/             # Contact page
│   ├── learn/               # Learning tutorials page
│   ├── performance/         # Performance monitoring page
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage
├── components/              # React components
│   ├── layout/             # Layout components
│   │   ├── Navbar.tsx      # Navigation bar
│   │   └── Footer.tsx      # Footer
│   ├── ui/                 # UI components
│   │   └── CodeBlock.tsx   # Syntax highlighted code
│   └── ThemeProvider.tsx   # Theme provider
├── lib/                     # Utility functions
├── public/                  # Static assets
│   ├── icons/              # Icon files
│   └── images/             # Image files
├── k8s/                     # Kubernetes manifests
│   └── deployment.yaml     # K8s deployment config
├── Dockerfile              # Docker configuration
├── .dockerignore           # Docker ignore file
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## 📄 Available Pages

### 🏠 Homepage (`/`)
- Hero section with call-to-action
- Feature cards
- Learning roadmap
- Statistics and testimonials

### 📚 Learn Page (`/learn`)
- Beginner tutorials covering:
  - What is OpenShift
  - Container basics
  - Kubernetes fundamentals
  - Pods, Deployments, Services
  - Routes and Projects
  - oc CLI basics
- Each tutorial includes:
  - Detailed explanations
  - Architecture diagrams
  - Real-world examples
  - Practice commands
  - Key notes

### 💻 Commands Page (`/commands`)
- Interactive terminal simulator
- Practice OpenShift CLI commands
- Command history navigation
- Example commands sidebar
- Real-time command execution

### 🔧 Performance Page (`/performance`)
- Resource monitoring with `oc adm top`
- CPU and memory analysis
- JVM performance tuning
- Database optimization
- Load testing strategies
- Prometheus and Grafana integration
- Real enterprise troubleshooting examples

### ℹ️ About Page (`/about`)
- Mission and vision
- Team information
- Platform statistics
- What we offer

### 📧 Contact Page (`/contact`)
- Contact form
- Social media links
- Response time information
- FAQ links

## 💻 Development

### Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Add your environment variables here
NEXT_PUBLIC_API_URL=your_api_url
```

## 🚢 Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/openshift-mastery)

1. Push your code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### Deploy to Netlify

1. Build the project: `npm run build`
2. Deploy the `out` directory to Netlify

## 🐳 Docker

### Build Docker Image

```bash
docker build -t openshift-mastery:latest .
```

### Run Docker Container

```bash
docker run -p 3000:3000 openshift-mastery:latest
```

### Docker Compose

```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
```

## ☸️ Kubernetes/OpenShift

### Deploy to Kubernetes

```bash
# Apply deployment
kubectl apply -f k8s/deployment.yaml

# Check status
kubectl get pods
kubectl get services
kubectl get routes
```

### Deploy to OpenShift

```bash
# Login to OpenShift
oc login https://api.your-cluster.com

# Create new project
oc new-project openshift-mastery

# Apply deployment
oc apply -f k8s/deployment.yaml

# Get route URL
oc get route openshift-mastery
```

### Build and Deploy with Source-to-Image (S2I)

```bash
# Create new app from source
oc new-app nodejs:18~https://github.com/yourusername/openshift-mastery.git

# Expose service
oc expose svc/openshift-mastery

# Get URL
oc get route
```

## 🎨 Customization

### Modify Theme Colors

Edit `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      }
    }
  }
}
```

### Add New Tutorials

1. Edit `app/learn/page.tsx`
2. Add new tutorial object to `tutorials` array
3. Include explanation, commands, and examples

### Customize Terminal Commands

Edit `app/commands/page.tsx` and update the `commandDatabase` object.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Contribution Guidelines

- Follow TypeScript best practices
- Maintain consistent code style
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation as needed

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Red Hat OpenShift Documentation
- Kubernetes Community
- Next.js Team
- Tailwind CSS Team
- All contributors and supporters

## 📞 Support

- 📧 Email: contact@openshiftmastery.com
- 💬 Community Forum: [Join Discussion](#)
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/openshift-mastery/issues)

## 🗺️ Roadmap

- [ ] Add video tutorials
- [ ] Implement user authentication
- [ ] Add progress tracking
- [ ] Create mobile app
- [ ] Add certification practice exams
- [ ] Integrate with OpenShift sandbox
- [ ] Add community forum
- [ ] Multi-language support

## 📊 Project Status

![GitHub stars](https://img.shields.io/github/stars/yourusername/openshift-mastery)
![GitHub forks](https://img.shields.io/github/forks/yourusername/openshift-mastery)
![GitHub issues](https://img.shields.io/github/issues/yourusername/openshift-mastery)
![GitHub license](https://img.shields.io/github/license/yourusername/openshift-mastery)

---

Made with ❤️ by the OpenShift Mastery Team

**Happy Learning! 🚀**