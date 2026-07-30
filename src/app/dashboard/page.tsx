'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function TeacherDashboard() {
  const [user, setUser] = useState<{ name: string; role: string } | null>(null)
  
  // Dữ liệu tài liệu của giáo viên này
  const [myDocs, setMyDocs] = useState([
    { id: 'doc-1', title: 'Đề thi thử THPT Quốc Gia môn Toán năm 2026 - Trường Chuyên Amsterdam', subject: 'Toán học', grade: 'Lớp 12', status: 'APPROVED', downloads: 3420, views: 8900, date: '15/07/2026' },
    { id: 'my-1', title: 'Đề cương ôn tập Học kỳ 1 Toán 10 - Kết nối tri thức', subject: 'Toán học', grade: 'Lớp 10', status: 'PENDING', downloads: 0, views: 0, date: 'Hôm nay' },
    { id: 'my-2', title: 'Giáo án chuyên đề Vector Hình học 10 nâng cao', subject: 'Toán học', grade: 'Lớp 10', status: 'REJECTED', downloads: 0, views: 0, date: '10/07/2026', note: 'File bị lỗi định dạng font chữ, vui lòng sửa và đăng lại.' }
  ])

  useEffect(() => {
    // Đọc thông tin user
    const storedUser = localStorage.getItem('edu_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  if (!user || user.role !== 'TEACHER') {
    return (
      <div className="min-h-screen pt-32 text-center text-slate-500">
        Bạn cần <Link href="/auth/login" className="text-brand-600 font-bold hover:underline">Đăng nhập</Link> bằng tài khoản Giáo viên để truy cập trang này.
      </div>
    )
  }

  return (
    <div className="bg-slate-50/50 min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Dashboard */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b pb-6 border-slate-200 mb-8">
          <div>
            <h1 className="font-serif text-3xl font-black text-slate-900">Dashboard Giáo viên</h1>
            <p className="text-[14px] text-slate-500 mt-1">Xin chào, <b>{user.name}</b>. Quản lý các tài liệu chia sẻ của thầy cô.</p>
          </div>
          <Link href="/dashboard/upload" className="mt-4 sm:mt-0 inline-flex items-center space-x-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-[14px] font-bold rounded-md shadow hover-lift transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"></path></svg>
            <span>Đăng tài liệu mới</span>
          </Link>
        </div>

        {/* Khối thống kê nhanh */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
            <div className="text-[12px] text-slate-400 font-bold uppercase tracking-wider">Đã đăng tải</div>
            <div className="font-serif text-3xl font-black text-slate-800 mt-2">{myDocs.length}</div>
            <div className="text-[11px] text-slate-400 mt-1">Tài liệu học tập</div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
            <div className="text-[12px] text-slate-400 font-bold uppercase tracking-wider">Tổng lượt xem</div>
            <div className="font-serif text-3xl font-black text-brand-600 mt-2">8,900</div>
            <div className="text-[11px] text-brand-600/70 mt-1">Tương tác trang</div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
            <div className="text-[12px] text-slate-400 font-bold uppercase tracking-wider">Lượt tải về</div>
            <div className="font-serif text-3xl font-black text-accent-500 mt-2">3,420</div>
            <div className="text-[11px] text-accent-500/70 mt-1">Tải về miễn phí</div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
            <div className="text-[12px] text-slate-400 font-bold uppercase tracking-wider">Xếp hạng tác giả</div>
            <div className="font-serif text-3xl font-black text-slate-800 mt-2">Top 50</div>
            <div className="text-[11px] text-slate-400 mt-1">Đóng góp tích cực nhất</div>
          </div>
        </div>

        {/* Danh sách tài liệu cá nhân */}
        <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h3 className="font-serif text-xl font-bold text-slate-900">Danh sách tài liệu đã chia sẻ</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[14px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold uppercase text-[11px] tracking-wider">
                  <th className="px-6 py-3">Tên tài liệu</th>
                  <th className="px-6 py-3">Môn học / Lớp</th>
                  <th className="px-6 py-3">Ngày đăng</th>
                  <th className="px-6 py-3">Lượt tải / xem</th>
                  <th className="px-6 py-3">Trạng thái</th>
                  <th className="px-6 py-3 text-right">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                {myDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4 font-bold text-slate-800 max-w-sm">
                      <div>
                        <div className="truncate">{doc.title}</div>
                        {doc.status === 'REJECTED' && doc.note && (
                          <div className="text-[11px] text-red-500 font-medium mt-1">Lý do từ chối: {doc.note}</div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 bg-brand-50 text-brand-700 text-[11px] font-bold rounded">{doc.subject}</span>
                      <span className="ml-1 text-slate-400 text-[12px]">{doc.grade}</span>
                    </td>
                    <td className="px-6 py-4 text-slate-400">{doc.date}</td>
                    <td className="px-6 py-4 font-medium text-slate-500">
                      {doc.downloads.toLocaleString()} / {doc.views.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-0.5 text-[11px] font-bold rounded-full ${
                        doc.status === 'APPROVED' 
                          ? 'bg-green-50 text-green-700' 
                          : doc.status === 'PENDING' 
                          ? 'bg-yellow-50 text-yellow-700 animate-pulse' 
                          : 'bg-red-50 text-red-700'
                      }`}>
                        {doc.status === 'APPROVED' ? 'Đã duyệt' : doc.status === 'PENDING' ? 'Chờ duyệt' : 'Từ chối'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {doc.status === 'APPROVED' ? (
                        <Link href={`/documents/${doc.id}`} className="text-brand-600 hover:text-brand-700 font-bold">
                          Xem trang
                        </Link>
                      ) : doc.status === 'REJECTED' ? (
                        <button className="text-slate-400 hover:text-slate-600 font-bold mr-3">Sửa đổi</button>
                      ) : (
                        <span className="text-slate-300">Chờ duyệt</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  )
}
