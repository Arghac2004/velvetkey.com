import './globals.css'
import { AuthProvider } from '@/context/AuthContext'

export const metadata = {
  title: 'velvetkey.com',
  description: 'Holiday Rental Hotels & Luxury Stays — VelvetKey',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
