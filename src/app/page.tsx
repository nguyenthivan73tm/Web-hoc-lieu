'use client'

import { useState } from 'react'
import Link from 'next/link'

// Dữ liệu học liệu giả lập (mock data) chất lượng cao
const MOCK_DOCUMENTS = [
  {
    id: 'doc-1',
    title: 'Đề thi thử THPT Quốc Gia môn Toán năm 2026 - Trường Chuyên Amsterdam',
    description: 'Đề thi thử chất lượng cao bám sát cấu trúc đề minh họa của Bộ Giáo dục & Đào tạo, có đáp án và lời giải chi tiết từng câu.',
    subject: 'Toán học',
    grade: 'Lớp 12',
    fileType: 'PDF',
    fileSize: '1.2 MB',
    downloads: 3420,
    views: 8900,
    author: 'Thầy Trần Quốc Tuấn',
    rating: 5,
    createdAt: '15/07/2026'
  },
  {
    id: 'doc-2',
    title: 'Trọn bộ Giáo án Ngữ Văn 11 - Kết nối tri thức (Học kỳ 1 & 2)',
    description: 'Giáo án soạn thảo chi tiết theo định hướng phát triển năng lực học sinh, đầy đủ các hoạt động khởi động, hình thành kiến thức và luyện tập.',
    subject: 'Ngữ văn',
    grade: 'Lớp 11',
    fileType: 'DOCX',
    fileSize: '4.8 MB',
    downloads: 1890,
    views: 5200,
    author: 'Cô Nguyễn Mai Hoa',
    rating: 5,
    createdAt: '12/07/2026'
  },
  {
    id: 'doc-3',
    title: 'Bài giảng Slide Powerpoint Vật Lý 10: Động học chất điểm',
    description: 'Slide bài giảng thiết kế trực quan, sinh động, tích hợp nhiều thí nghiệm vật lý mô phỏng và câu hỏi trắc nghiệm tương tác.',
    subject: 'Vật lý',
    grade: 'Lớp 10',
    fileType: 'PPTX',
    fileSize: '12.5 MB',
    downloads: 980,
    views: 3100,
    author: 'Thầy Lê Hoàng Nam',
    rating: 4,
    createdAt: '10/07/2026'
  },
  {
    id: 'doc-4',
    title: 'Tổng hợp từ vựng Tiếng Anh ôn thi THPTQG theo chủ đề nâng cao',
    description: 'Tài liệu hệ thống hóa toàn bộ từ vựng cốt lõi và nâng cao kèm ví dụ minh họa, collocations và bài tập thực hành áp dụng.',
    subject: 'Tiếng Anh',
    grade: 'Lớp 12',
    fileType: 'PDF',
    fileSize: '2.5 MB',
    downloads: 4120,
    views: 11000,
    author: 'Cô Phạm Thị Thu',
    rating: 5,
    createdAt: '08/07/2026'
  },
  {
    id: 'doc-5',
    title: 'Sổ tay tóm tắt công thức Hóa học cấp ba (Lớp 10, 11, 12)',
    description: 'Sổ tay thiết kế dạng infographic nhỏ gọn, hệ thống hóa toàn bộ công thức tính toán và tính chất hóa học đặc trưng của các chất.',
    subject: 'Hóa học',
    grade: 'Lớp 12',
    fileType: 'PDF',
    fileSize: '3.1 MB',
    downloads: 2750,
    views: 7900,
    author: 'Thầy Nguyễn Minh Triết',
    rating: 4,
    createdAt: '05/07/2026'
  },
  {
    id: 'doc-6',
    title: 'Đề khảo sát chất lượng Sinh học 12 lần 1 - Sở GD&ĐT Hà Nội',
    description: 'Đề thi chính thức đợt khảo sát chất lượng môn Sinh học, có bảng đáp án đính kèm ở trang cuối.',
    subject: 'Sinh học',
    grade: 'Lớp 12',
    fileType: 'PDF',
    fileSize: '950 KB',
    downloads: 1430,
    views: 4000,
    author: 'Cô Vũ Hải Yến',
    rating: 5,
    createdAt: '03/07/2026'
  }
]

const SUBJECTS = [
  { name: 'Toán học', icon: '📐', count: 1240 },
  { name: 'Ngữ văn', icon: '📚', count: 980 },
  { name: 'Tiếng Anh', icon: '🗣️', count: 1560 },
  { name: 'Vật lý', icon: '⚡', count: 750 },
  { name: 'Hóa học', icon: '🧪', count: 820 },
  { name: 'Sinh học', icon: '🌿', count: 540 },
  { name: 'Lịch sử', icon: '⏳', count: 410 },
  { name: 'Địa lý', icon: '🌍', count: 380 },
  { name: 'Tin học', icon: '💻', count: 620 },
  { name: 'Công nghệ', icon: '⚙️', count: 490 },
  { name: 'GDCD', icon: '⚖️', count: 350 },
  { name: 'GDKT & PL', icon: '📊', count: 310 },
  { name: 'KHTN (THCS)', icon: '🔬', count: 780 },
  { name: 'Sử & Địa', icon: '🗺️', count: 460 },
  { name: 'Tiếng Việt', icon: '📖', count: 890 },
  { name: 'TN & Xã hội', icon: '🌱', count: 520 },
  { name: 'Khoa học (TH)', icon: '💡', count: 430 },
  { name: 'Âm nhạc', icon: '🎵', count: 290 },
  { name: 'Mỹ thuật', icon: '🎨', count: 320 },
  { name: 'Thể dục', icon: '⚽', count: 210 },
  { name: 'GD Quốc phòng', icon: '🛡️', count: 280 },
  { name: 'HĐ Trải nghiệm', icon: '🚀', count: 390 },
  { name: 'GD Địa phương', icon: '🏫', count: 180 },
  { name: 'Ngoại ngữ khác', icon: '🌐', count: 250 }
]

import { ALL_GRADES } from '@/constants/education'

const GRADES = ALL_GRADES

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGrade, setSelectedGrade] = useState('Tất cả')
  const [selectedSubject, setSelectedSubject] = useState('')
  const [isExamModalOpen, setIsExamModalOpen] = useState(false)
  const [selectedExamGrade, setSelectedExamGrade] = useState('Lớp 1')

  // Lọc danh sách tài liệu động
  const filteredDocs = MOCK_DOCUMENTS.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesGrade = selectedGrade === 'Tất cả' || doc.grade === selectedGrade
    const matchesSubject = !selectedSubject || doc.subject === selectedSubject
    return matchesSearch && matchesGrade && matchesSubject
  })

  return (
    <div className="pb-24 pt-20">
      {/* 1. Hero Section - Thiết kế Asymmetric lệch cực kỳ Premium */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-100/40 via-brand-50/10 to-transparent pt-16 pb-20 md:pt-24 md:pb-28">
        {/* Nền hoa văn hình học mờ học thuật */}
        <div className="absolute inset-0 -z-10 opacity-20">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0d9488" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            {/* Tag nhỏ phía trên */}
            <span className="inline-flex items-center px-3 py-1 bg-brand-100 text-brand-800 text-[12px] font-bold rounded-full uppercase tracking-wider mb-6">
              Nền tảng chia sẻ học liệu mở
            </span>
            
            {/* Tiêu đề Serif lớn */}
            <h1 className="font-serif text-4xl sm:text-6xl font-black text-slate-900 leading-[1.1] mb-6">
              Kho học liệu <span className="text-brand-500 underline decoration-accent-400 decoration-wavy">giáo dục</span>
            </h1>
            
            <p className="text-[17px] text-slate-600 max-w-2xl mb-8 leading-relaxed">
              Truy cập hàng ngàn giáo án, bài giảng trình chiếu, tài liệu ôn thi THPT Quốc Gia và đề thi học kỳ chọn lọc được đóng góp và kiểm duyệt bởi cộng đồng giáo viên uy tín.
            </p>

            {/* Thanh tìm kiếm chính & Bộ lọc nhanh */}
            <div className="bg-white p-2 rounded-lg shadow-xl border border-brand-100 max-w-3xl flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3">
              <div className="flex-grow w-full flex items-center px-3">
                <svg className="w-5 h-5 text-slate-400 mr-2" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input 
                  type="text" 
                  placeholder="Nhập tên tài liệu, môn học, giáo viên cần tìm..." 
                  className="w-full py-2 text-[15px] focus:outline-none text-slate-800"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Nút lọc môn học nhanh trên thanh tìm kiếm */}
              <div className="w-full sm:w-auto px-2 flex justify-end">
                <button 
                  onClick={() => { setSearchQuery(''); setSelectedGrade('Tất cả'); setSelectedSubject(''); }}
                  className="w-full sm:w-auto px-6 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold text-[14px] rounded-md transition-colors shadow-sm"
                >
                  Đặt lại
                </button>
              </div>
            </div>

            {/* Thống kê nhanh */}
            <div className="grid grid-cols-3 gap-4 mt-12 max-w-2xl">
              <div className="border-l-2 border-brand-400 pl-4">
                <div className="font-serif text-2xl sm:text-3xl font-black text-slate-900">50,000+</div>
                <div className="text-[13px] text-slate-500 font-medium mt-1">Học liệu tải lên</div>
              </div>
              <div className="border-l-2 border-brand-400 pl-4">
                <div className="font-serif text-2xl sm:text-3xl font-black text-slate-900">10,000+</div>
                <div className="text-[13px] text-slate-500 font-medium mt-1">Thầy cô đóng góp</div>
              </div>
              <div className="border-l-2 border-brand-400 pl-4">
                <div className="font-serif text-2xl sm:text-3xl font-black text-slate-900">100%</div>
                <div className="text-[13px] text-slate-500 font-medium mt-1">Miễn phí trọn đời</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Danh mục môn học - Grid phẳng sắc sảo */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <h2 className="font-serif text-3xl font-black text-slate-900">Tìm kiếm theo môn học</h2>
            <p className="text-[14px] text-slate-500 mt-1">Khám phá nhanh học liệu theo chuyên môn</p>
          </div>
          {selectedSubject && (
            <button 
              onClick={() => setSelectedSubject('')}
              className="mt-2 md:mt-0 text-brand-600 text-sm font-semibold hover:underline"
            >
              Xem tất cả môn học &rarr;
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {SUBJECTS.map((sub) => {
            const isSelected = selectedSubject === sub.name
            return (
              <button
                key={sub.name}
                onClick={() => setSelectedSubject(isSelected ? '' : sub.name)}
                className={`p-4 border rounded-lg text-center hover-lift transition-all ${
                  isSelected 
                    ? 'border-brand-500 bg-brand-50/50 shadow-md ring-1 ring-brand-500' 
                    : 'border-slate-200 bg-white'
                }`}
              >
                <span className="text-3xl block mb-2">{sub.icon}</span>
                <span className="text-[14px] font-bold text-slate-800 block">{sub.name}</span>
                <span className="text-[11px] text-slate-400 mt-1 block">{sub.count} tài liệu</span>
              </button>
            )
          })}
        </div>
      </section>

      {/* 3. Danh sách tài liệu chính + Bộ lọc Lớp học */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-100">
        <div className="flex flex-col space-y-6 mb-10">
          <div>
            <h2 className="font-serif text-3xl font-black text-slate-900">Kho học liệu mới cập nhật</h2>
            <p className="text-[14px] text-slate-500 mt-1">Duyệt tài liệu đã được ban kiểm duyệt phê duyệt công khai</p>
          </div>

          {/* Bộ lọc khối lớp dạng Tabs ngang */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {GRADES.map((grade) => (
              <button
                key={grade}
                onClick={() => setSelectedGrade(grade)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all whitespace-nowrap ${
                  selectedGrade === grade
                    ? 'bg-brand-500 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {grade}
              </button>
            ))}
          </div>
        </div>

        {/* Danh sách Grid tài liệu */}
        {filteredDocs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocs.map((doc) => (
              <div 
                key={doc.id} 
                className="bg-white border border-slate-200 rounded-lg p-6 hover-lift flex flex-col justify-between"
              >
                <div>
                  {/* Tag thông tin trên cùng */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-block px-2.5 py-0.5 bg-brand-50 text-brand-700 text-[11px] font-bold rounded-md">
                      {doc.subject}
                    </span>
                    <span className={`inline-block px-2 py-0.5 text-[11px] font-bold rounded-md ${
                      doc.fileType === 'PDF' 
                        ? 'bg-red-50 text-red-700' 
                        : doc.fileType === 'DOCX' 
                        ? 'bg-blue-50 text-blue-700' 
                        : 'bg-orange-50 text-orange-700'
                    }`}>
                      {doc.fileType} ({doc.fileSize})
                    </span>
                  </div>

                  {/* Tiêu đề tài liệu */}
                  <Link href={`/documents/${doc.id}`} className="block group">
                    <h3 className="font-serif text-[18px] font-black text-slate-900 line-clamp-2 group-hover:text-brand-600 transition-colors mb-2">
                      {doc.title}
                    </h3>
                  </Link>

                  {/* Mô tả ngắn */}
                  <p className="text-[13px] text-slate-500 line-clamp-3 mb-4 leading-relaxed">
                    {doc.description}
                  </p>
                </div>

                <div>
                  {/* Tác giả & Xếp hạng */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center font-bold text-brand-700 text-[10px]">
                        {doc.author.split(' ').pop()?.[0]}
                      </div>
                      <span className="text-[12px] font-medium text-slate-600">{doc.author}</span>
                    </div>
                    <div className="flex items-center text-yellow-500">
                      {'★'.repeat(doc.rating)}{'☆'.repeat(5 - doc.rating)}
                    </div>
                  </div>

                  {/* Tương tác: Lượt xem, Tải về & Nút tải nhanh */}
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-3 text-[12px] text-slate-400 font-medium">
                      <span className="flex items-center">
                        <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                        {doc.views.toLocaleString()}
                      </span>
                      <span className="flex items-center">
                        <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        {doc.downloads.toLocaleString()}
                      </span>
                    </div>

                    <Link 
                      href={`/documents/${doc.id}`} 
                      className="px-3.5 py-1.5 bg-brand-500 hover:bg-brand-600 text-white text-[12px] font-bold rounded-md hover-lift transition-all"
                    >
                      Chi tiết
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border border-dashed border-slate-200 rounded-lg">
            <svg className="w-12 h-12 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-[15px] font-bold text-slate-700">Không tìm thấy tài liệu phù hợp</p>
            <p className="text-[13px] text-slate-400 mt-1">Vui lòng thử tìm kiếm lại với từ khóa khác.</p>
          </div>
        )}
      </section>

      {/* 4. Banner kêu gọi cộng tác giáo viên - Nền Brand cực kỳ dễ chịu */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-brand-600 rounded-xl p-8 md:p-12 text-white relative overflow-hidden shadow-lg shadow-brand-500/10">
          {/* Vòng tròn decor */}
          <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-brand-500/30 -translate-x-12 translate-y-24 pointer-events-none"></div>
          
          <div className="max-w-3xl relative z-10 space-y-6">
            <span className="px-3 py-1 bg-white/20 text-[11px] font-bold rounded-full uppercase tracking-wider">
              Dành riêng cho Giáo viên
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-black text-white leading-tight">
              Đồng hành cùng EduShare gieo mầm tri thức Việt
            </h2>
            <p className="text-[15px] text-brand-100 leading-relaxed">
              Trở thành cộng tác viên đăng tải giáo án và tài liệu học tập của thầy cô. Không chỉ nhận sự trân trọng của cộng đồng học sinh toàn quốc, thầy cô còn được vinh danh trên bảng xếp hạng giảng dạy tích cực và có cơ hội nhận các phần quà ghi nhận từ EduShare.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <Link href="/auth/register?role=teacher" className="px-6 py-3 bg-accent-500 hover:bg-accent-600 text-white font-bold text-[14px] rounded-md text-center shadow-md hover-lift transition-all">
                Đăng ký tài khoản Giáo viên
              </Link>
              <button 
                onClick={() => setIsExamModalOpen(true)}
                className="px-6 py-3 border border-white/40 hover:border-white bg-white/10 hover:bg-white/20 text-white font-bold text-[14px] rounded-md text-center transition-all flex items-center justify-center space-x-2 shadow-sm cursor-pointer"
              >
                <svg className="w-4 h-4 text-brand-200" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <span>Tìm hiểu thêm chính sách & Đề kiểm tra</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Modal Lựa Chọn Bài Tập & Đề Kiểm Tra từ Lớp 1 đến Lớp 12 */}
      {isExamModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-brand-100 p-6 sm:p-8 relative">
            {/* Nút đóng X */}
            <button 
              onClick={() => setIsExamModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Header Modal */}
            <div className="mb-6">
              <span className="inline-block px-3 py-1 bg-brand-100 text-brand-800 text-[11px] font-bold rounded-full uppercase tracking-wider mb-2">
                Thư viện học liệu mở
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-black text-slate-900">
                Danh mục Bài tập & Đề kiểm tra (Lớp 1 đến Lớp 12)
              </h3>
              <p className="text-[14px] text-slate-500 mt-1">
                Vui lòng chọn khối lớp và loại đề kiểm tra / phiếu bài tập để truy cập kho học liệu:
              </p>
            </div>

            {/* Thanh chọn Khối lớp từ Lớp 1 đến Lớp 12 */}
            <div className="mb-6 bg-slate-50 p-4 rounded-lg border border-slate-200">
              <label className="block text-[12px] font-bold text-slate-700 uppercase tracking-wider mb-3">
                1. Chọn khối lớp:
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2">
                {Array.from({ length: 12 }, (_, i) => `Lớp ${i + 1}`).map((g) => (
                  <button
                    key={g}
                    onClick={() => setSelectedExamGrade(g)}
                    className={`py-2 text-[13px] font-bold rounded-md border text-center transition-all ${
                      selectedExamGrade === g
                        ? 'border-brand-500 bg-brand-500 text-white shadow-md'
                        : 'border-slate-200 bg-white hover:bg-brand-50 text-slate-700'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid 8 Lựa chọn Học liệu, Đề thi & Bài giảng */}
            <div>
              <label className="block text-[12px] font-bold text-slate-700 uppercase tracking-wider mb-3">
                2. Lựa chọn bài tập, đề kiểm tra & bài giảng cho <span className="text-brand-600 font-extrabold">{selectedExamGrade}</span>:
              </label>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: 'Phiếu bài tập hằng ngày', icon: '📝', desc: 'Bài tập ôn luyện ngắn theo ngày, củng cố kiến thức trên lớp' },
                  { title: 'Phiếu bài tập cuối tuần', icon: '📅', desc: 'Hệ thống bài tập tổng hợp rèn luyện kỹ năng dịp cuối tuần' },
                  { title: 'Đề kiểm tra giữa kì 1', icon: '📑', desc: 'Bộ đề thi chọn lọc có đáp án chi tiết đánh giá giữa HK1' },
                  { title: 'Đề kiểm tra cuối kì 1', icon: '🏆', desc: 'Đề thi tổng hợp kiến thức học kỳ 1 kèm ma trận đề' },
                  { title: 'Đề kiểm tra giữa kì 2', icon: '📑', desc: 'Bộ đề ôn tập giữa học kỳ 2 bám sát chương trình học' },
                  { title: 'Đề kiểm tra cuối kì 2', icon: '🏆', desc: 'Đề thi tổng kết toàn bộ năm học có bảng điểm và lời giải' },
                  { title: 'Trò chơi tương tác', icon: '🎮', desc: 'Game học tập, quiz trắc nghiệm sinh động giúp học sinh hào hứng' },
                  { title: 'Bài giảng E-Learning', icon: '💻', desc: 'Bài giảng điện tử tương tác chuẩn SCORM / Powerpoint nâng cao' },
                ].map((item) => (
                  <a
                    key={item.title}
                    href={`/documents?grade=${encodeURIComponent(selectedExamGrade)}&search=${encodeURIComponent(item.title)}`}
                    onClick={() => setIsExamModalOpen(false)}
                    className="p-5 border border-slate-200 hover:border-brand-500 rounded-lg hover:bg-brand-50/50 hover-lift transition-all flex flex-col justify-between group bg-white shadow-sm"
                  >
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="text-2xl">{item.icon}</span>
                        <h4 className="font-serif text-[15px] font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                          {item.title}
                        </h4>
                      </div>
                      <p className="text-[12px] text-slate-500 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[12px] font-bold text-brand-600 group-hover:translate-x-1 transition-transform">
                      <span>Khám phá bài tập {selectedExamGrade} &rarr;</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  )
}
