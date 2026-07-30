import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'EduShare - Nền tảng chia sẻ học liệu giáo dục miễn phí',
  description: 'Nền tảng chia sẻ giáo án, bài giảng, đề thi và tài liệu học tập miễn phí, chất lượng cao dành cho giáo viên và học sinh.',
  keywords: 'học liệu, giáo án, đề thi, bài giảng, tài liệu học tập, chia sẻ miễn phí',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
