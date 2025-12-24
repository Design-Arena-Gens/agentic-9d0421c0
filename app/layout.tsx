import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'مولد محتوى تيك توك - نصائح العلاقات',
  description: 'مولد فيديوهات تيك توك حول نصائح العلاقات والحب',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  )
}
