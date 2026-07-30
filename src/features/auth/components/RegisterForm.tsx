'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function RegisterForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role, setRole] = useState<'USER' | 'TEACHER'>('USER')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!name || !email || !password || !confirmPassword) {
      setError('Vui lòng điền đầy đủ các thông tin.')
      return
    }

    if (password !== confirmPassword) {
      setError('Mật khẩu nhập lại không khớp.')
      return
    }

    if (password.length < 6) {
      setError('Mật khẩu phải chứa ít nhất 6 ký tự.')
      return
    }

    // Giả lập lưu vào localStorage
    const newUser = { name, role }
    localStorage.setItem('edu_user', JSON.stringify(newUser))
    setSuccess('Đăng ký tài khoản thành công!')
    
    setTimeout(() => {
      if (role === 'TEACHER') {
        window.location.href = '/dashboard'
      } else {
        window.location.href = '/'
      }
    }, 1000)
  }

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-8 shadow-xl max-w-md w-full">
      <div className="text-center mb-8">
        <h2 className="font-serif text-3xl font-black text-slate-900">Tạo tài khoản mới</h2>
        <p className="text-[14px] text-slate-500 mt-2">Đăng ký tham gia cộng đồng chia sẻ học liệu mở</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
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
          <label className="block text-[13px] font-bold text-slate-700 uppercase tracking-wide mb-1.5">Họ và tên</label>
          <input 
            type="text" 
            placeholder="Ví dụ: Thầy Nguyễn Văn A" 
            className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 text-[14px]"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-[13px] font-bold text-slate-700 uppercase tracking-wide mb-1.5">Địa chỉ Email</label>
          <input 
            type="email" 
            placeholder="example@gmail.com" 
            className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 text-[14px]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Chọn vai trò (Role Selection) */}
        <div>
          <label className="block text-[13px] font-bold text-slate-700 uppercase tracking-wide mb-1.5">Bạn là?</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole('USER')}
              className={`py-2 border text-[13px] font-bold rounded-md text-center transition-all ${
                role === 'USER'
                  ? 'border-brand-500 bg-brand-50/50 text-brand-700 ring-1 ring-brand-500'
                  : 'border-slate-200 hover:bg-slate-50 text-slate-600'
              }`}
            >
              Học sinh / Sinh viên
            </button>
            <button
              type="button"
              onClick={() => setRole('TEACHER')}
              className={`py-2 border text-[13px] font-bold rounded-md text-center transition-all ${
                role === 'TEACHER'
                  ? 'border-brand-500 bg-brand-50/50 text-brand-700 ring-1 ring-brand-500'
                  : 'border-slate-200 hover:bg-slate-50 text-slate-600'
              }`}
            >
              Giáo viên / Cộng tác viên
            </button>
          </div>
        </div>

        <div>
          <label className="block text-[13px] font-bold text-slate-700 uppercase tracking-wide mb-1.5">Mật khẩu</label>
          <input 
            type="password" 
            placeholder="•••••••• (Ít nhất 6 ký tự)" 
            className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 text-[14px]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-[13px] font-bold text-slate-700 uppercase tracking-wide mb-1.5">Nhập lại mật khẩu</label>
          <input 
            type="password" 
            placeholder="••••••••" 
            className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 text-[14px]"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <button 
          type="submit" 
          className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold text-[14px] rounded-md shadow-md hover-lift transition-all mt-2"
        >
          Đăng ký tài khoản
        </button>
      </form>

      <div className="text-center mt-6">
        <p className="text-[13px] text-slate-500">
          Đã có tài khoản?{' '}
          <Link href="/auth/login" className="font-semibold text-brand-600 hover:underline">
            Đăng nhập ngay
          </Link>
        </p>
      </div>
    </div>
  )
}
