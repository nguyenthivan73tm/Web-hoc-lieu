'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [user, setUser] = useState<{ name: string; role: string } | null>(null)

  // Theo dõi sự kiện cuộn trang để đổi kiểu Header (Premium Floating Navbar)
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    
    // Giả lập đọc thông tin user từ localStorage (đăng nhập ảo)
    const storedUser = localStorage.getItem('edu_user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (e) {
        console.error(e)
      }
    }

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('edu_user')
    setUser(null)
    setIsProfileOpen(false)
    window.location.reload()
  }

  // Đăng nhập nhanh để test giao diện
  const handleQuickLogin = (role: 'ADMIN' | 'TEACHER' | 'USER') => {
    const dummyUser = {
      name: role === 'ADMIN' ? 'Nguyễn Admin' : role === 'TEACHER' ? 'Thầy Nguyễn Văn A' : 'Em Học Sinh',
      role: role
    }
    localStorage.setItem('edu_user', JSON.stringify(dummyUser))
    setUser(dummyUser)
    setIsProfileOpen(false)
    window.location.reload()
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'py-3 bg-white/95 backdrop-blur-md shadow-md border-b border-brand-100' 
        : 'py-5 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-2">
              <svg className="w-8 h-8 text-brand-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5z" />
                <path d="M6 6h10" />
                <path d="M6 10h10" />
                <path d="M6 14h10" />
              </svg>
              <span className="font-serif text-2xl font-black text-brand-800 tracking-tight">EduShare</span>
            </Link>
          </div>

          {/* Navigation Links - Desktop */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/documents" className="text-[15px] font-medium text-slate-600 hover:text-brand-600 transition-colors duration-200">
              Khám phá học liệu
            </Link>
            <Link href="/ranking" className="text-[15px] font-medium text-slate-600 hover:text-brand-600 transition-colors duration-200">
              Bảng xếp hạng
            </Link>
            <Link href="/about" className="text-[15px] font-medium text-slate-600 hover:text-brand-600 transition-colors duration-200">
              Về chúng tôi
            </Link>
          </nav>

          {/* Action Buttons - Desktop */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Nút Đăng ký (Ô đỏ 1) */}
            <Link 
              href="/auth/register" 
              className="px-3.5 py-1.5 border border-brand-500 text-brand-600 hover:bg-brand-50 text-[14px] font-semibold rounded-md transition-all duration-200"
            >
              Đăng ký
            </Link>

            {/* Nút Đăng nhập (Ô đỏ 2) */}
            <Link 
              href="/auth/login" 
              className="px-3.5 py-1.5 bg-brand-500 hover:bg-brand-600 text-white text-[14px] font-semibold rounded-md shadow-sm hover-lift transition-all duration-200"
            >
              Đăng nhập
            </Link>

            {/* Nút Đăng tài liệu (Màu cam Accent) */}
            <Link href="/dashboard/upload" className="inline-flex items-center space-x-2 px-4 py-2 bg-accent-500 hover:bg-accent-600 text-white text-[14px] font-semibold rounded-md shadow-sm hover-lift transition-all duration-200">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"></path>
              </svg>
              <span>Đăng tài liệu</span>
            </Link>

            {/* Auth / Profile Area / Quick Switch */}
            {user ? (
              <div className="relative">
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-brand-500 rounded-full p-1 border border-slate-200 hover:border-brand-300"
                >
                  <div className="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                    {user.name.split(' ').pop()?.[0]}
                  </div>
                  <span className="text-[13px] font-medium text-slate-700 max-w-[100px] truncate">{user.name}</span>
                  <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white border border-brand-100 rounded-lg shadow-xl py-2 z-50">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-[12px] text-slate-400 font-medium">Vai trò</p>
                      <span className="inline-block px-2 py-0.5 mt-1 bg-brand-100 text-brand-800 text-[11px] font-bold rounded-md">
                        {user.role === 'ADMIN' ? 'Quản trị viên' : user.role === 'TEACHER' ? 'Giáo viên' : 'Học sinh / Sinh viên'}
                      </span>
                    </div>
                    
                    <Link 
                      href={user.role === 'ADMIN' ? '/admin' : '/dashboard'} 
                      className="flex items-center space-x-2 px-4 py-2 text-[14px] text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition-colors"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                      <span>{user.role === 'ADMIN' ? 'Trang quản trị' : 'Dashboard cá nhân'}</span>
                    </Link>

                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-2 px-4 py-2 text-[14px] text-red-600 hover:bg-red-50 transition-colors text-left"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                      <span>Đăng xuất</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative">
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="text-[13px] font-semibold text-brand-600 hover:text-brand-700 px-2 py-1 rounded-md hover:bg-brand-50 transition-colors"
                >
                  Đăng nhập thử
                </button>
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-brand-100 rounded-lg shadow-xl py-2 z-50">
                    <button onClick={() => handleQuickLogin('USER')} className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-brand-50">Học sinh / Sinh viên</button>
                    <button onClick={() => handleQuickLogin('TEACHER')} className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-brand-50">Giáo viên</button>
                    <button onClick={() => handleQuickLogin('ADMIN')} className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-brand-50">Quản trị viên (Admin)</button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-600 hover:text-brand-600 p-2 focus:outline-none"
            >
              <svg className="h-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-brand-100 shadow-lg px-4 pt-2 pb-4 space-y-3">
          <Link href="/documents" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600">
            Khám phá học liệu
          </Link>
          <Link href="/ranking" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600">
            Bảng xếp hạng
          </Link>
          <Link href="/about" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600">
            Về chúng tôi
          </Link>
          
          <div className="pt-4 border-t border-slate-100 flex flex-col space-y-2">
            <Link href="/dashboard/upload" className="w-full text-center px-4 py-2 bg-accent-500 text-white font-semibold rounded-md shadow-sm">
              Đăng tài liệu
            </Link>
            {user ? (
              <>
                <div className="px-3 py-2 text-sm text-slate-500">Đang đăng nhập: <b>{user.name}</b></div>
                <Link href={user.role === 'ADMIN' ? '/admin' : '/dashboard'} className="w-full text-center px-4 py-2 border border-brand-500 text-brand-600 font-semibold rounded-md">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="w-full px-4 py-2 bg-red-50 text-red-600 font-semibold rounded-md">
                  Đăng xuất
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link href="/auth/login" className="text-center py-2 border border-slate-200 text-slate-700 font-semibold rounded-md">
                  Đăng nhập
                </Link>
                <Link href="/auth/register" className="text-center py-2 bg-brand-500 text-white font-semibold rounded-md">
                  Đăng ký
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
