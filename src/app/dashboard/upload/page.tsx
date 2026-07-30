'use client'

import { useState, useEffect } from 'react'
import Link from 'next/navigation'
import { ALL_SUBJECTS, ALL_GRADES } from '@/constants/education'

export default function UploadDocumentPage() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [subject, setSubject] = useState('Toán học')
  const [grade, setGrade] = useState('Lớp 12')
  const [fileType, setFileType] = useState('PDF')
  const [fileSize, setFileSize] = useState('2.4 MB')
  
  // Trạng thái giả lập upload
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const [user, setUser] = useState<{ name: string; role: string } | null>(null)

  useEffect(() => {
    const storedUser = localStorage.getItem('edu_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !description) {
      alert('Vui lòng nhập đầy đủ tiêu đề và mô tả tài liệu.')
      return
    }

    setIsUploading(true)
    setUploadProgress(0)

    // Giả lập tiến trình upload file 0% -> 100% trong 2 giây
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          setUploadSuccess(true)
          
          // Chuyển hướng sau 1.5 giây về dashboard
          setTimeout(() => {
            window.location.href = '/dashboard'
          }, 1500)
          
          return 100
        }
        return prev + 10
      })
    }, 150)
  }

  if (!user || user.role !== 'TEACHER') {
    return (
      <div className="min-h-screen pt-32 text-center text-slate-500">
        Bạn cần <a href="/auth/login" className="text-brand-600 font-bold hover:underline">Đăng nhập</a> bằng tài khoản Giáo viên để truy cập trang này.
      </div>
    )
  }

  return (
    <div className="bg-slate-50/50 min-h-screen pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-[13px] text-slate-400 mb-6 font-medium">
          <Link href="/dashboard" className="hover:text-brand-600">Dashboard</Link>
          <span>/</span>
          <span className="text-slate-600">Đăng tài liệu mới</span>
        </nav>

        {/* Khung Form Upload */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-xl">
          <div className="border-b pb-4 mb-6">
            <h1 className="font-serif text-2xl sm:text-3xl font-black text-slate-900">Đăng tài liệu học tập mới</h1>
            <p className="text-[14px] text-slate-500 mt-1">Đóng góp học liệu mở chất lượng. Tài liệu sẽ được hiển thị công khai sau khi Admin phê duyệt.</p>
          </div>

          {uploadSuccess ? (
            <div className="text-center py-12 space-y-4">
              <svg className="w-16 h-16 text-green-500 mx-auto animate-bounce" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="font-serif text-xl font-bold text-slate-900">Gửi tài liệu phê duyệt thành công!</h3>
              <p className="text-[14px] text-slate-500">Hệ thống đang chuyển hướng thầy cô về Dashboard quản lý...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Tiêu đề tài liệu */}
              <div>
                <label className="block text-[13px] font-bold text-slate-700 uppercase tracking-wide mb-2">Tiêu đề tài liệu *</label>
                <input 
                  type="text" 
                  placeholder="Ví dụ: Đề thi thử THPT Quốc Gia môn Toán năm 2026 - Chuyên Amsterdam" 
                  className="w-full px-4 py-2.5 text-[14px] border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              {/* Mô tả tài liệu */}
              <div>
                <label className="block text-[13px] font-bold text-slate-700 uppercase tracking-wide mb-2">Mô tả chi tiết *</label>
                <textarea 
                  rows={5} 
                  placeholder="Mô tả tóm tắt nội dung tài liệu, cấu trúc đề thi, mục tiêu học tập hoặc đáp án chi tiết nếu có..." 
                  className="w-full px-4 py-2.5 text-[14px] border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>

              {/* Môn học & Khối lớp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className="block text-[13px] font-bold text-slate-700 uppercase tracking-wide mb-2">Môn học</label>
                  <select 
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 text-[13px] bg-white"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  >
                    {ALL_SUBJECTS.filter(s => s !== 'Tất cả').map((sub) => (
                      <option key={sub} value={sub}>{sub}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[13px] font-bold text-slate-700 uppercase tracking-wide mb-2">Khối lớp</label>
                  <select 
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 text-[13px] bg-white"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                  >
                    {ALL_GRADES.filter(g => g !== 'Tất cả').map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Loại file & Giả lập Upload */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t pt-6 border-slate-100">
                <div>
                  <label className="block text-[13px] font-bold text-slate-700 uppercase tracking-wide mb-2">Loại file tài liệu</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['PDF', 'DOCX', 'PPTX'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFileType(type)}
                        className={`py-2 text-[12px] font-bold rounded border text-center transition-all ${
                          fileType === type
                            ? 'border-brand-500 bg-brand-50 text-brand-700 font-black'
                            : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] font-bold text-slate-700 uppercase tracking-wide mb-2">Chọn file upload</label>
                  <div className="flex items-center justify-center w-full">
                    <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-slate-300 border-dashed rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <svg className="w-8 h-8 text-slate-400 mb-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                        <p className="text-[12px] text-slate-500 font-semibold">Tải tệp tin (.pdf, .docx, .pptx)</p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Tiến trình upload khi đang gửi */}
              {isUploading && (
                <div className="space-y-2">
                  <div className="flex justify-between text-[12px] font-bold text-slate-500">
                    <span>Đang tải tệp lên máy chủ...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-brand-500 h-2 rounded-full transition-all duration-150" style={{ width: `${uploadProgress}%` }}></div>
                  </div>
                </div>
              )}

              {/* Nút gửi */}
              <div className="flex justify-end space-x-3 border-t pt-6 border-slate-100">
                <a href="/dashboard" className="px-5 py-2.5 border border-slate-200 text-slate-600 text-[13px] font-bold rounded-md hover:bg-slate-50">
                  Hủy bỏ
                </a>
                <button 
                  type="submit" 
                  disabled={isUploading}
                  className="px-6 py-2.5 bg-accent-500 hover:bg-accent-600 disabled:bg-slate-300 text-white text-[13px] font-bold rounded-md shadow hover-lift transition-all"
                >
                  Gửi duyệt tài liệu
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  )
}
