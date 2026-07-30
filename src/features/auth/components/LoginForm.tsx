'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!email || !password) {
      setError('Vui lòng điền đầy đủ email và mật khẩu.')
      return
    }

    // Giả lập tài khoản hệ thống để test
    if (email === 'admin@edushare.com' && password === 'admin123') {
      const user = { name: 'Nguyễn Admin (Hệ thống)', role: 'ADMIN' }
      localStorage.setItem('edu_user', JSON.stringify(user))
      setSuccess('Đăng nhập Admin thành công!')
      setTimeout(() => {
        window.location.href = '/admin'
      }, 1000)
    } else if (email === 'teacher@edushare.com' && password === 'teacher123') {
      const user = { name: 'Thầy Nguyễn Văn A', role: 'TEACHER' }
      localStorage.setItem('edu_user', JSON.stringify(user))
      setSuccess('Đăng nhập Giáo viên thành công!')
      setTimeout(() => {
        window.location.href = '/dashboard'
      }, 1000)
    } else if (email === 'student@edushare.com' && password === 'student123') {
      const user = { name: 'Trần Văn Học Sinh', role: 'USER' }
      localStorage.setItem('edu_user', JSON.stringify(user))
      setSuccess('Đăng nhập thành công!')
      setTimeout(() => {
        window.location.href = '/'
      }, 1000)
    } else {
      setError('Email hoặc mật khẩu không chính xác. Thử dùng tài khoản test bên dưới.')
    }
  }

  // Đăng nhập nhanh
  const handleQuickLogin = (role: 'ADMIN' | 'TEACHER' | 'USER') => {
    let dummyUser = { name: 'Trần Văn Học Sinh', role: 'USER' }
    let redirect = '/'

    if (role === 'ADMIN') {
      dummyUser = { name: 'Nguyễn Admin (Hệ thống)', role: 'ADMIN' }
      redirect = '/admin'
    } else if (role === 'TEACHER') {
      dummyUser = { name: 'Thầy Nguyễn Văn A', role: 'TEACHER' }
      redirect = '/dashboard'
    }

    localStorage.setItem('edu_user', JSON.stringify(dummyUser))
    setSuccess(`Đăng nhập vai trò ${role} thành công!`)
    setTimeout(() => {
      window.location.href = redirect
    }, 800)
  }

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-8 shadow-xl max-w-md w-full">
      <div className="text-center mb-8">
        <h2 className="font-serif text-3xl font-black text-slate-900">Chào mừng trở lại</h2>
        <p className="text-[14px] text-slate-500 mt-2">Đăng nhập để xem trước và tải tài liệu miễn phí</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Thông báo lỗi / thành công */}
        {error && (
          <div className="bg-red-50 border-l-2 border-red-500 p-3 rounded-r-md text-[13px] text-red-700 font-medium">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-brand-50 border-l-2 border-brand-500 p-3 rounded-r-md text-[13px] text-brand-800 font-medium">
            {success}
          </div>
        )}

        <div>
          <label className="block text-[13px] font-bold text-slate-700 uppercase tracking-wide mb-2">Địa chỉ Email</label>
          <input 
            type="email" 
            placeholder="example@gmail.com" 
            className="w-full px-4 py-2.5 text-[14px] border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-[13px] font-bold text-slate-700 uppercase tracking-wide">Mật khẩu</label>
            <a href="#" className="text-[12px] font-semibold text-brand-600 hover:underline">Quên mật khẩu?</a>
          </div>
          <input 
            type="password" 
            placeholder="••••••••" 
            className="w-full px-4 py-2.5 text-[14px] border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button 
          type="submit" 
          className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold text-[14px] rounded-md shadow-md hover-lift transition-all"
        >
          Đăng nhập
        </button>
      </form>

      <div className="text-center mt-6">
        <p className="text-[13px] text-slate-500">
          Chưa có tài khoản?{' '}
          <Link href="/auth/register" className="font-semibold text-brand-600 hover:underline">
            Đăng ký ngay
          </Link>
        </p>
      </div>

      {/* Box tài khoản test nhanh */}
      <div className="mt-8 pt-6 border-t border-slate-100">
        <p className="text-[12px] text-center text-slate-400 font-semibold uppercase tracking-wider mb-3">Tài khoản chạy thử nhanh</p>
        <div className="grid grid-cols-3 gap-2">
          <button 
            onClick={() => handleQuickLogin('USER')}
            className="px-2 py-1.5 bg-brand-50 hover:bg-brand-100 text-brand-700 text-[11px] font-bold rounded text-center transition-colors"
          >
            Học sinh
          </button>
          <button 
            onClick={() => handleQuickLogin('TEACHER')}
            className="px-2 py-1.5 bg-brand-50 hover:bg-brand-100 text-brand-700 text-[11px] font-bold rounded text-center transition-colors"
          >
            Giáo viên
          </button>
          <button 
            onClick={() => handleQuickLogin('ADMIN')}
            className="px-2 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 text-[11px] font-bold rounded text-center transition-colors"
          >
            Admin
          </button>
        </div>
      </div>
    </div>
  )
}
