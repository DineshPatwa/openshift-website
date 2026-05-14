import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'OpenShift Mastery - Learn Red Hat OpenShift',
  description: 'Master Red Hat OpenShift from beginner to advanced. Learn containers, Kubernetes, and cloud-native development with hands-on tutorials and practice commands.',
  keywords: ['OpenShift', 'Kubernetes', 'DevOps', 'Containers', 'Cloud Native', 'Red Hat', 'Tutorial'],
  authors: [{ name: 'OpenShift Mastery' }],
  openGraph: {
    title: 'OpenShift Mastery - Learn Red Hat OpenShift',
    description: 'Master Red Hat OpenShift from beginner to advanced',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}

// Made with Bob
