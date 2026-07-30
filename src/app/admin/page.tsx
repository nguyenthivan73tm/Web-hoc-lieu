'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function AdminDashboard() {
  const [user, setUser] = useState<{ name: string; role: string } | null>(null)
  
  // Danh sách tài liệu chờ phê duyệt (PENDING)
  const [pendingDocs, setPendingDocs] = useState([
    { id: 'doc-pending-1', title: 'Đề ôn tập giữa học kỳ 2 Toán 11 - Cánh Diều', subject: 'Toán học', grade: 'Lớp 11', author: 'Thầy Lê Văn Tám', date: 'Hôm nay', fileType: 'PDF', fileSize: '1.4 MB' },
    { id: 'doc-pending-2', title: 'Tóm tắt tác phẩm Ngữ Văn 12 - Học kỳ 2 chọn lọc', subject: 'Ngữ văn', grade: 'Lớp 12', author: 'Cô Nguyễn Thị Hoa', date: 'Hôm qua', fileType: 'DOCX', fileSize: '850 KB' },
    { id: 'doc-pending-3', title: 'Giáo án điện tử Vật Lý 11: Dòng điện không đổi', subject: 'Vật lý', grade: 'Lớp 11', author: 'Thầy Lê Hoàng Nam', date: '3 ngày trước', fileType: 'PPTX', fileSize: '8.2 MB' }
  ])

  // Trạng thái từ chối tài liệu
  const [rejectingDocId, setRejectingDocId] = useState<string | null>(null)
  const [rejectReason, setRejectReason] = useState('')

  useEffect(() => {
    const storedUser = localStorage.getItem('edu_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const handleApprove = (id: string, title: string) => {
    alert(`Đã phê duyệt tài liệu thành công:\n"${title}"`)
    // Xóa khỏi danh sách chờ duyệt giả lập
    setPendingDocs(pendingDocs.filter(doc => doc.id !== id))
  }

  const handleRejectSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!rejectReason.trim()) {
      alert('Vui lòng nhập lý do từ chối.')
      return
    }

    const doc = pendingDocs.find(item => item.id === rejectingDocId)
    alert(`Đã từ chối tài liệu: "${doc?.title}"\nLý do: "${rejectReason}"`)
    
    // Xóa khỏi danh sách chờ duyệt giả lập
    setPendingDocs(pendingDocs.filter(item => item.id !== rejectingDocId))
    setRejectingDocId(null)
    setRejectReason('')
  }

  if (!user || user.role !== 'ADMIN') {
    return (
      <div className="min-h-screen pt-32 text-center text-slate-500">
        Bạn cần <Link href="/auth/login" className="text-brand-600 font-bold hover:underline">Đăng nhập</Link> bằng tài khoản Quản trị viên (Admin) để truy cập trang này.
      </div>
    )
  }

  return (
    <div className="bg-slate-50/50 min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Admin */}
        <div className="border-b pb-6 border-slate-200 mb-8">
          <h1 className="font-serif text-3xl font-black text-slate-900">Trang Quản Trị Hệ Thống</h1>
          <p className="text-[14px] text-slate-500 mt-1">Quản lý kiểm duyệt học liệu và điều phối cộng tác viên.</p>
        </div>

        {/* Khối thống kê hệ thống */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
            <div className="text-[12px] text-slate-400 font-bold uppercase tracking-wider">Tổng số tài liệu</div>
            <div className="font-serif text-3xl font-black text-slate-800 mt-2">12,480</div>
            <div className="text-[11px] text-slate-400 mt-1">Đã duyệt công khai</div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
            <div className="text-[12px] text-slate-400 font-bold uppercase tracking-wider">Chờ phê duyệt</div>
            <div className="font-serif text-3xl font-black text-amber-500 mt-2">{pendingDocs.length}</div>
            <div className="text-[11px] text-amber-500/70 mt-1">Cần xử lý gấp</div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
            <div className="text-[12px] text-slate-400 font-bold uppercase tracking-wider">Thành viên đăng ký</div>
            <div className="font-serif text-3xl font-black text-brand-600 mt-2">45,210</div>
            <div className="text-[11px] text-brand-600/70 mt-1">Học sinh & Giáo viên</div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
            <div className="text-[12px] text-slate-400 font-bold uppercase tracking-wider">Tổng số lượt tải</div>
            <div className="font-serif text-3xl font-black text-slate-850 mt-2">142,500</div>
            <div className="text-[11px] text-slate-400 mt-1">Lượt tải hoàn toàn miễn phí</div>
          </div>
        </div>

        {/* Danh sách tài liệu CHỜ PHÊ DUYỆT */}
        <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden mb-8">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center space-x-2">
              <span>Học liệu chờ kiểm duyệt</span>
              <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[11px] font-bold rounded-full">{pendingDocs.length}</span>
            </h3>
          </div>

          {pendingDocs.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[14px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold uppercase text-[11px] tracking-wider">
                    <th className="px-6 py-3">Tên tài liệu</th>
                    <th className="px-6 py-3">Môn / Lớp</th>
                    <th className="px-6 py-3">Người đăng</th>
                    <th className="px-6 py-3">File / Kích thước</th>
                    <th className="px-6 py-3">Ngày gửi</th>
                    <th className="px-6 py-3 text-right">Phê duyệt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  {pendingDocs.map((doc) => (
                    <tr key={doc.id} className="hover:bg-slate-50/50">
                      <td className="px-6 py-4 font-bold text-slate-800 max-w-sm">
                        <div className="truncate">{doc.title}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-0.5 bg-brand-50 text-brand-700 text-[11px] font-bold rounded">{doc.subject}</span>
                        <span className="ml-1 text-slate-400 text-[12px]">{doc.grade}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-medium text-slate-700">{doc.author}</span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 font-medium">
                        {doc.fileType} ({doc.fileSize})
                      </td>
                      <td className="px-6 py-4 text-slate-400">{doc.date}</td>
                      <td className="px-6 py-4 text-right space-x-2">
                        {/* Nút Phê duyệt */}
                        <button 
                          onClick={() => handleApprove(doc.id, doc.title)}
                          className="px-3 py-1 bg-green-550 hover:bg-green-600 bg-green-600 text-white text-[12px] font-bold rounded shadow-sm transition-all"
                        >
                          Duyệt
                        </button>
                        
                        {/* Nút Từ chối */}
                        <button 
                          onClick={() => setRejectingDocId(doc.id)}
                          className="px-3 py-1 bg-red-650 hover:bg-red-700 bg-red-600 text-white text-[12px] font-bold rounded shadow-sm transition-all"
                        >
                          Từ chối
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500">
              Không có tài liệu nào đang chờ phê duyệt.
            </div>
          )}
        </div>

        {/* Modal từ chối tài liệu */}
        {rejectingDocId && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white border border-slate-200 rounded-lg p-6 max-w-md w-full shadow-2xl space-y-4">
              <h3 className="font-serif text-xl font-bold text-slate-900">Từ chối duyệt tài liệu</h3>
              
              <form onSubmit={handleRejectSubmit} className="space-y-4">
                <div>
                  <label className="block text-[13px] font-bold text-slate-700 uppercase tracking-wide mb-2">Lý do từ chối (Gửi cho Giáo viên) *</label>
                  <textarea 
                    rows={4} 
                    placeholder="Ví dụ: File bị lỗi định dạng, tài liệu trùng lặp, nội dung không đúng thuần phong mỹ tục..."
                    className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    required
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-2">
                  <button 
                    type="button" 
                    onClick={() => setRejectingDocId(null)}
                    className="px-4 py-2 border border-slate-200 text-slate-600 text-[12px] font-bold rounded hover:bg-slate-50"
                  >
                    Hủy bỏ
                  </button>
                  <button 
                    type="submit" 
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-[12px] font-bold rounded shadow-sm"
                  >
                    Gửi từ chối
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
