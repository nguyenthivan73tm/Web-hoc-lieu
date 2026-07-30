'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'

// Dữ liệu học liệu mock
const MOCK_DOCUMENTS = [
  { id: 'doc-1', title: 'Đề thi thử THPT Quốc Gia môn Toán năm 2026 - Trường Chuyên Amsterdam', description: 'Đề thi thử chất lượng cao môn Toán bám sát cấu trúc đề minh họa của Bộ Giáo dục & Đào tạo. Tài liệu gồm 50 câu trắc nghiệm khách quan bao quát toàn bộ chương trình lớp 11 và 12, phân loại học sinh rõ ràng. Phần cuối tài liệu đính kèm bảng đáp án và hướng dẫn giải chi tiết cho các câu vận dụng cao.', subject: 'Toán học', grade: 'Lớp 12', fileType: 'PDF', fileSize: '1.2 MB', downloads: 3420, views: 8900, author: 'Thầy Trần Quốc Tuấn', rating: 5, createdAt: '15/07/2026' },
  { id: 'doc-2', title: 'Trọn bộ Giáo án Ngữ Văn 11 - Kết nối tri thức (Học kỳ 1 & 2)', description: 'Giáo án Ngữ Văn 11 Kết nối tri thức được soạn thảo chi tiết theo Công văn 5512 giúp giáo viên thiết kế bài học phát triển phẩm chất, năng lực học sinh. Nội dung trình bày rõ ràng, dễ dàng chỉnh sửa phù hợp với phân phối chương trình của từng nhà trường.', subject: 'Ngữ văn', grade: 'Lớp 11', fileType: 'DOCX', fileSize: '4.8 MB', downloads: 1890, views: 5200, author: 'Cô Nguyễn Mai Hoa', rating: 5, createdAt: '12/07/2026' },
  { id: 'doc-3', title: 'Bài giảng Slide Powerpoint Vật Lý 10: Động học chất điểm', description: 'Bài giảng điện tử trình chiếu sinh động chương Động học chất điểm Vật lý 10. Slide được thiết kế tối giản, hiện đại, sử dụng nhiều hình ảnh, video thực tế và câu hỏi trắc nghiệm tương tác giúp bài giảng trở nên cuốn hút hơn.', subject: 'Vật lý', grade: 'Lớp 10', fileType: 'PPTX', fileSize: '12.5 MB', downloads: 980, views: 3100, author: 'Thầy Lê Hoàng Nam', rating: 4, createdAt: '10/07/2026' },
  { id: 'doc-4', title: 'Tổng hợp từ vựng Tiếng Anh ôn thi THPTQG theo chủ đề nâng cao', description: 'Tài liệu độc quyền tổng hợp 20 chủ đề từ vựng cốt lõi ôn thi tốt nghiệp THPT Quốc Gia môn tiếng Anh. Cung cấp đầy đủ nghĩa, phiên âm, từ loại, ví dụ minh họa và bộ bài tập trắc nghiệm củng cố kèm lời giải chi tiết.', subject: 'Tiếng Anh', grade: 'Lớp 12', fileType: 'PDF', fileSize: '2.5 MB', downloads: 4120, views: 11000, author: 'Cô Phạm Thị Thu', rating: 5, createdAt: '08/07/2026' },
  { id: 'doc-5', title: 'Sổ tay tóm tắt công thức Hóa học cấp ba (Lớp 10, 11, 12)', description: 'Cuốn sổ tay tổng hợp ngắn gọn, khoa học tất cả công thức tính toán Hóa học từ vô cơ đến hữu cơ cấp THPT. Hỗ trợ tra cứu nhanh công thức giải nhanh bài tập hóa học cực kỳ tiện lợi cho học sinh ôn luyện.', subject: 'Hóa học', grade: 'Lớp 12', fileType: 'PDF', fileSize: '3.1 MB', downloads: 2750, views: 7900, author: 'Thầy Nguyễn Minh Triết', rating: 4, createdAt: '05/07/2026' },
  { id: 'doc-6', title: 'Đề khảo sát chất lượng Sinh học 12 lần 1 - Sở GD&ĐT Hà Nội', description: 'Đề thi khảo sát chất lượng môn Sinh học lớp 12 do Sở Giáo dục và Đào tạo Hà Nội tổ chức. Đề thi gồm 40 câu hỏi trắc nghiệm chuẩn cấu trúc thi tốt nghiệp, giúp học sinh tự đánh giá năng lực hiện tại.', subject: 'Sinh học', grade: 'Lớp 12', fileType: 'PDF', fileSize: '950 KB', downloads: 1430, views: 4000, author: 'Cô Vũ Hải Yến', rating: 5, createdAt: '03/07/2026' }
]

const MOCK_COMMENTS = [
  { id: 'c-1', user: 'Nguyễn Văn Hùng', content: 'Tài liệu soạn thảo rất chi tiết, đề thi bám sát chương trình. Cảm ơn thầy cô rất nhiều!', rating: 5, date: '15/07/2026' },
  { id: 'c-2', user: 'Lê Minh Thư', content: 'File PDF nét, trình bày khoa học dễ nhìn. Rất mong có thêm đề thi của các trường chuyên khác nữa.', rating: 5, date: '14/07/2026' }
]

export default function DocumentDetailPage() {
  const { id } = useParams()
  const [doc, setDoc] = useState<typeof MOCK_DOCUMENTS[0] | null>(null)
  const [comments, setComments] = useState(MOCK_COMMENTS)
  const [newComment, setNewComment] = useState('')
  const [userRating, setUserRating] = useState(5)
  const [user, setUser] = useState<{ name: string; role: string } | null>(null)
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadSuccess, setDownloadSuccess] = useState(false)
  const [commentError, setCommentError] = useState('')

  useEffect(() => {
    // Tìm kiếm tài liệu
    const foundDoc = MOCK_DOCUMENTS.find(item => item.id === id)
    if (foundDoc) {
      setDoc(foundDoc)
    }

    // Đọc user đăng nhập
    const storedUser = localStorage.getItem('edu_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [id])

  const handleDownload = () => {
    setIsDownloading(true)
    setTimeout(() => {
      setIsDownloading(false)
      setDownloadSuccess(true)
      
      // Tăng lượt tải giả lập
      if (doc) {
        setDoc({
          ...doc,
          downloads: doc.downloads + 1
        })
      }

      // Tải file giả lập (tạo file text giả để tải xuống)
      const element = document.createElement("a");
      const file = new Blob([`Tài liệu: ${doc?.title}\nĐược tải miễn phí từ nền tảng EduShare.`], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = `${doc?.title || 'tailieu'}.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);

      setTimeout(() => setDownloadSuccess(false), 3000)
    }, 1500)
  }

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault()
    setCommentError('')

    if (!user) {
      setCommentError('Bạn cần đăng nhập để viết bình luận & đánh giá.')
      return
    }

    if (!newComment.trim()) {
      return
    }

    const commentObj = {
      id: `c-${Date.now()}`,
      user: user.name,
      content: newComment,
      rating: userRating,
      date: 'Hôm nay'
    }

    setComments([commentObj, ...comments])
    setNewComment('')
  }

  if (!doc) {
    return (
      <div className="min-h-screen pt-32 text-center text-slate-500">
        Đang tải tài liệu hoặc tài liệu không tồn tại...
      </div>
    )
  }

  return (
    <div className="bg-slate-50/50 min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-[13px] text-slate-400 mb-6 font-medium">
          <Link href="/" className="hover:text-brand-600">Trang chủ</Link>
          <span>/</span>
          <Link href="/documents" className="hover:text-brand-600">Tài liệu</Link>
          <span>/</span>
          <span className="text-slate-600 truncate max-w-[250px] sm:max-w-md">{doc.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* CỘT TRÁI (LỚN): Chi tiết tài liệu, Preview PDF và Bình luận */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* 1. Phần tiêu đề & Mô tả */}
            <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 bg-brand-50 text-brand-700 text-[11px] font-bold rounded-md">{doc.subject}</span>
                <span className="px-2.5 py-0.5 bg-slate-100 text-slate-600 text-[11px] font-bold rounded-md">{doc.grade}</span>
                <span className="px-2.5 py-0.5 bg-red-50 text-red-700 text-[11px] font-bold rounded-md">{doc.fileType}</span>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
                {doc.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-[13px] text-slate-400 font-medium">
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-1 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  Đăng ngày: {doc.createdAt}
                </span>
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-1 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  Lượt xem: {doc.views.toLocaleString()}
                </span>
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-1 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  Lượt tải: {doc.downloads.toLocaleString()}
                </span>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <h4 className="font-bold text-slate-800 text-[14px] mb-2 uppercase tracking-wide">Mô tả học liệu</h4>
                <p className="text-[14px] text-slate-600 leading-relaxed whitespace-pre-line">
                  {doc.description}
                </p>
              </div>
            </div>

            {/* 2. Preview PDF - Bộ khung giả lập Premium thu hút Đăng ký */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden shadow-lg">
              {/* Header của PDF Viewer */}
              <div className="bg-slate-900 px-4 py-3 flex items-center justify-between border-b border-slate-800 text-slate-400">
                <span className="text-[12px] font-semibold tracking-wider flex items-center">
                  <svg className="w-4 h-4 text-brand-400 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  XEM TRƯỚC HỌC LIỆU (PREVIEW)
                </span>
                <span className="text-[11px] bg-slate-800 px-2 py-0.5 rounded text-slate-300">Trang 1 / 10</span>
              </div>

              {/* Khung nội dung tài liệu */}
              <div className="p-4 bg-slate-700 flex flex-col items-center space-y-6 max-h-[600px] overflow-y-auto relative">
                
                {/* Trang 1: Rõ nét */}
                <div className="bg-white p-8 w-full max-w-[500px] aspect-[1/1.4] shadow-md border border-slate-300 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="text-center font-bold text-slate-800 text-[14px]">TRƯỜNG CHUYÊN HÀ NỘI - AMSTERDAM</div>
                    <div className="text-center font-bold text-slate-700 text-[12px] border-b pb-2">ĐỀ THI KHẢO SÁT CHẤT LƯỢNG THPT QUỐC GIA 2026</div>
                    <div className="text-center font-black font-serif text-[18px] text-slate-900 my-4">MÔN THI: TOÁN HỌC</div>
                    <div className="space-y-3 pt-4 text-[12px] text-slate-600">
                      <p><b>Câu 1:</b> Cho hàm số y = f(x) có bảng biến thiên như sau. Tìm số điểm cực trị của hàm số?</p>
                      <p><b>Câu 2:</b> Tìm tập xác định của hàm số y = log3(x - 2)?</p>
                      <p><b>Câu 3:</b> Cho khối chóp S.ABC có thể tích bằng V. Gọi M là trung điểm SA. Tính thể tích khối chóp M.ABC?</p>
                      <p><b>Câu 4:</b> Đồ thị hàm số nào sau đây có tiệm cận đứng?</p>
                    </div>
                  </div>
                  <div className="text-center text-slate-300 text-[10px]">Trang 1 / EduShare</div>
                </div>

                {/* Trang 2: Bắt đầu bị mờ nhẹ ở dưới */}
                <div className="bg-white p-8 w-full max-w-[500px] aspect-[1/1.4] shadow-md border border-slate-300 flex flex-col justify-between relative opacity-80">
                  <div className="space-y-4">
                    <div className="text-center font-bold text-slate-700 text-[12px] border-b pb-2">HƯỚNG DẪN GIẢI CHI TIẾT</div>
                    <div className="space-y-3 pt-4 text-[12px] text-slate-600">
                      <p><b>Câu 1:</b> Dựa vào bảng biến thiên, đạo hàm đổi dấu 3 lần khi qua các điểm x1, x2, x3. Do đó hàm số có 3 điểm cực trị. Chọn đáp án A.</p>
                      <p><b>Câu 2:</b> Điều kiện xác định: x - 2 &gt; 0 &lt;=&gt; x &gt; 2. Tập xác định D = (2; +vô cùng). Chọn B.</p>
                    </div>
                  </div>
                  <div className="text-center text-slate-300 text-[10px]">Trang 2 / EduShare</div>
                </div>

                {/* Trang 3: BỊ MỜ HOÀN TOÀN + LOCK MASK */}
                <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 z-20">
                  <svg className="w-12 h-12 text-accent-500 mb-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <h3 className="text-white font-serif text-xl font-bold mb-2">Đăng nhập để xem tiếp tài liệu</h3>
                  <p className="text-slate-300 text-[14px] max-w-sm mb-6">
                    Để tôn trọng bản quyền của tác giả và duy trì máy chủ, vui lòng đăng nhập thành viên (miễn phí) để xem tiếp 8 trang còn lại và tải file trọn bộ.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3">
                    <Link href="/auth/login" className="px-6 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-[13px] font-bold rounded-md shadow-md">
                      Đăng nhập ngay
                    </Link>
                    <Link href="/auth/register" className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white text-[13px] font-bold rounded-md">
                      Đăng ký tài khoản
                    </Link>
                  </div>
                </div>

              </div>
            </div>

            {/* 3. Phần Bình luận & Đánh giá */}
            <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-sm space-y-6">
              <h3 className="font-serif text-2xl font-black text-slate-900">Bình luận & Đánh giá</h3>
              
              {/* Form bình luận */}
              <form onSubmit={handleAddComment} className="space-y-4">
                {commentError && (
                  <div className="bg-red-50 border-l-2 border-red-500 p-3 rounded-r-md text-[13px] text-red-700 font-medium">
                    {commentError}
                  </div>
                )}
                
                {/* Chọn sao */}
                <div className="flex items-center space-x-2">
                  <span className="text-[13px] font-bold text-slate-700">Đánh giá của bạn:</span>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setUserRating(star)}
                        className={`text-xl transition-all ${star <= userRating ? 'text-yellow-500' : 'text-slate-200'}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <textarea 
                    rows={4} 
                    placeholder="Viết bình luận, phản hồi hoặc đặt câu hỏi về tài liệu này cho tác giả..." 
                    className="w-full px-4 py-3 text-[14px] border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                  />
                </div>

                <div className="flex justify-end">
                  <button 
                    type="submit" 
                    className="px-5 py-2 bg-brand-500 hover:bg-brand-600 text-white text-[13px] font-bold rounded-md hover-lift transition-all"
                  >
                    Gửi bình luận
                  </button>
                </div>
              </form>

              {/* Danh sách bình luận */}
              <div className="space-y-4 pt-6 border-t border-slate-100">
                {comments.map((c) => (
                  <div key={c.id} className="p-4 bg-slate-50/50 rounded-lg border border-slate-100 flex flex-col space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-7 h-7 bg-brand-100 text-brand-700 font-bold rounded-full flex items-center justify-center text-[11px]">
                          {c.user.split(' ').pop()?.[0]}
                        </div>
                        <span className="text-[13px] font-bold text-slate-800">{c.user}</span>
                      </div>
                      <span className="text-[11px] text-slate-400 font-medium">{c.date}</span>
                    </div>
                    
                    <div className="flex text-yellow-500 text-xs">
                      {'★'.repeat(c.rating)}{'☆'.repeat(5 - c.rating)}
                    </div>

                    <p className="text-[13px] text-slate-600 leading-relaxed">
                      {c.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* CỘT PHẢI (SIDEBAR): Tải file, Tác giả & Tài liệu liên quan */}
          <div className="space-y-6">
            
            {/* 1. Khối Tải file chính (Màu cam nổi bật) */}
            <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm space-y-4">
              <h4 className="font-serif text-[18px] font-black text-slate-900">Tải tài liệu học tập</h4>
              
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 space-y-2.5 text-[13px] text-slate-500">
                <div className="flex justify-between"><span>Định dạng file:</span><b className="text-slate-800">{doc.fileType}</b></div>
                <div className="flex justify-between"><span>Dung lượng:</span><b className="text-slate-800">{doc.fileSize}</b></div>
                <div className="flex justify-between"><span>Lượt tải:</span><b className="text-slate-800">{doc.downloads.toLocaleString()}</b></div>
                <div className="flex justify-between"><span>Bản quyền:</span><b className="text-brand-600 font-bold">Miễn phí</b></div>
              </div>

              {/* Nút hành động chính - TẢI VỀ MIỄN PHÍ */}
              <button 
                onClick={handleDownload}
                disabled={isDownloading}
                className="w-full py-3.5 bg-accent-500 hover:bg-accent-600 disabled:bg-slate-300 text-white font-bold text-[14px] rounded-md shadow-md hover-lift transition-all flex items-center justify-center space-x-2"
              >
                {isDownloading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    <span>Đang chuẩn bị file...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    <span>TẢI VỀ MIỄN PHÍ</span>
                  </>
                )}
              </button>

              {downloadSuccess && (
                <div className="bg-brand-50 border border-brand-200 text-brand-800 text-[12px] text-center p-2 rounded-md font-semibold">
                  Tải file thành công! Cảm ơn bạn.
                </div>
              )}
            </div>

            {/* 2. Khối Tác giả */}
            <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm space-y-4">
              <h4 className="font-serif text-[16px] font-black text-slate-900 border-b pb-2 border-slate-100">Người chia sẻ</h4>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-brand-500 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                  {doc.author.split(' ').pop()?.[0]}
                </div>
                <div>
                  <h5 className="text-[14px] font-bold text-slate-800">{doc.author}</h5>
                  <p className="text-[12px] text-slate-400 font-medium">Giáo viên THPT chuyên</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[12px] text-slate-500 pt-2 text-center">
                <div className="bg-slate-50 p-2 rounded">
                  <b className="text-slate-800 block text-[13px]">42</b> tài liệu đã đăng
                </div>
                <div className="bg-slate-50 p-2 rounded">
                  <b className="text-slate-800 block text-[13px]">12.5k</b> lượt tải về
                </div>
              </div>
            </div>

            {/* 3. Tài liệu liên quan */}
            <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm space-y-4">
              <h4 className="font-serif text-[16px] font-black text-slate-900 border-b pb-2 border-slate-100">Tài liệu liên quan</h4>
              <div className="space-y-3.5">
                {MOCK_DOCUMENTS.filter(item => item.id !== doc.id && item.subject === doc.subject).slice(0, 3).map((item) => (
                  <Link key={item.id} href={`/documents/${item.id}`} className="block group">
                    <h5 className="text-[13px] font-bold text-slate-700 group-hover:text-brand-600 line-clamp-2 transition-colors">
                      {item.title}
                    </h5>
                    <span className="text-[11px] text-slate-400 mt-1 block">{item.fileType} &bull; {item.downloads.toLocaleString()} lượt tải</span>
                  </Link>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  )
}
