'use client'

import { useState } from 'react'
import Link from 'next/link'

// Sử dụng chung mock data chất lượng cao
const MOCK_DOCUMENTS = [
  { id: 'doc-1', title: 'Đề thi thử THPT Quốc Gia môn Toán năm 2026 - Trường Chuyên Amsterdam', subject: 'Toán học', grade: 'Lớp 12', fileType: 'PDF', fileSize: '1.2 MB', downloads: 3420, views: 8900, author: 'Thầy Trần Quốc Tuấn', rating: 5, createdAt: '15/07/2026' },
  { id: 'doc-2', title: 'Trọn bộ Giáo án Ngữ Văn 11 - Kết nối tri thức (Học kỳ 1 & 2)', subject: 'Ngữ văn', grade: 'Lớp 11', fileType: 'DOCX', fileSize: '4.8 MB', downloads: 1890, views: 5200, author: 'Cô Nguyễn Mai Hoa', rating: 5, createdAt: '12/07/2026' },
  { id: 'doc-3', title: 'Bài giảng Slide Powerpoint Vật Lý 10: Động học chất điểm', subject: 'Vật lý', grade: 'Lớp 10', fileType: 'PPTX', fileSize: '12.5 MB', downloads: 980, views: 3100, author: 'Thầy Lê Hoàng Nam', rating: 4, createdAt: '10/07/2026' },
  { id: 'doc-4', title: 'Tổng hợp từ vựng Tiếng Anh ôn thi THPTQG theo chủ đề nâng cao', subject: 'Tiếng Anh', grade: 'Lớp 12', fileType: 'PDF', fileSize: '2.5 MB', downloads: 4120, views: 11000, author: 'Cô Phạm Thị Thu', rating: 5, createdAt: '08/07/2026' },
  { id: 'doc-5', title: 'Sổ tay tóm tắt công thức Hóa học cấp ba (Lớp 10, 11, 12)', subject: 'Hóa học', grade: 'Lớp 12', fileType: 'PDF', fileSize: '3.1 MB', downloads: 2750, views: 7900, author: 'Thầy Nguyễn Minh Triết', rating: 4, createdAt: '05/07/2026' },
  { id: 'doc-6', title: 'Đề khảo sát chất lượng Sinh học 12 lần 1 - Sở GD&ĐT Hà Nội', subject: 'Sinh học', grade: 'Lớp 12', fileType: 'PDF', fileSize: '950 KB', downloads: 1430, views: 4000, author: 'Cô Vũ Hải Yến', rating: 5, createdAt: '03/07/2026' }
]

import { ALL_SUBJECTS, ALL_GRADES } from '@/constants/education'

const SUBJECTS = ALL_SUBJECTS
const GRADES = ALL_GRADES
const FILE_TYPES = ['Tất cả', 'PDF', 'DOCX', 'PPTX']
const SORTS = [
  { label: 'Tải nhiều nhất', value: 'downloads' },
  { label: 'Mới cập nhật', value: 'date' },
  { label: 'Xem nhiều nhất', value: 'views' }
]

export default function DocumentsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGrade, setSelectedGrade] = useState('Tất cả')
  const [selectedSubject, setSelectedSubject] = useState('Tất cả')
  const [selectedFileType, setSelectedFileType] = useState('Tất cả')
  const [sortBy, setSortBy] = useState('downloads')

  // Lọc tài liệu
  const filteredDocs = MOCK_DOCUMENTS.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesGrade = selectedGrade === 'Tất cả' || doc.grade === selectedGrade
    const matchesSubject = selectedSubject === 'Tất cả' || doc.subject === selectedSubject
    const matchesFileType = selectedFileType === 'Tất cả' || doc.fileType === selectedFileType
    return matchesSearch && matchesGrade && matchesSubject && matchesFileType
  })

  // Sắp xếp tài liệu
  const sortedDocs = [...filteredDocs].sort((a, b) => {
    if (sortBy === 'downloads') return b.downloads - a.downloads
    if (sortBy === 'views') return b.views - a.views
    // Giả lập sắp xếp ngày (id lớn hơn coi như mới hơn)
    return b.id.localeCompare(a.id)
  })

  return (
    <div className="bg-slate-50/50 min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner tiêu đề */}
        <div className="mb-8">
          <span className="text-[12px] text-brand-600 font-bold uppercase tracking-wider">Thư viện tài liệu</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-black text-slate-900 mt-1">Khám phá học liệu mở</h1>
          <p className="text-[14px] text-slate-500 mt-1">Tìm kiếm và tải về tài liệu giảng dạy và học tập hoàn toàn miễn phí</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* 1. Thanh bộ lọc bên trái (Sidebar) */}
          <div className="lg:col-span-1 bg-white border border-slate-200 rounded-lg p-6 h-fit space-y-6 shadow-sm">
            <h3 className="font-serif text-[18px] font-black text-slate-900 pb-3 border-b border-slate-100 flex items-center justify-between">
              <span>Bộ lọc tìm kiếm</span>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedGrade('Tất cả'); setSelectedSubject('Tất cả'); setSelectedFileType('Tất cả'); }}
                className="text-[12px] text-brand-600 font-semibold hover:underline"
              >
                Xóa tất cả
              </button>
            </h3>

            {/* Tìm kiếm văn bản */}
            <div>
              <label className="block text-[12px] font-bold text-slate-700 uppercase tracking-wider mb-2">Từ khóa</label>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Tìm kiếm tài liệu..." 
                  className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 text-[13px]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <svg className="w-4 h-4 text-slate-400 absolute left-2.5 top-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Bộ lọc môn học */}
            <div>
              <label className="block text-[12px] font-bold text-slate-700 uppercase tracking-wider mb-2">Môn học</label>
              <select 
                className="w-full px-3 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 text-[13px] bg-white"
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
              >
                {SUBJECTS.map((sub) => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>
            </div>

            {/* Bộ lọc khối lớp */}
            <div>
              <label className="block text-[12px] font-bold text-slate-700 uppercase tracking-wider mb-2">Khối lớp</label>
              <select 
                className="w-full px-3 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 text-[13px] bg-white"
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
              >
                {GRADES.map((grade) => (
                  <option key={grade} value={grade}>{grade}</option>
                ))}
              </select>
            </div>

            {/* Bộ lọc định dạng file */}
            <div>
              <label className="block text-[12px] font-bold text-slate-700 uppercase tracking-wider mb-2">Định dạng file</label>
              <div className="flex flex-wrap gap-2">
                {FILE_TYPES.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedFileType(type)}
                    className={`px-3 py-1 rounded border text-[12px] font-semibold transition-all ${
                      selectedFileType === type
                        ? 'border-brand-500 bg-brand-50 text-brand-700'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Danh sách tài liệu bên phải */}
          <div className="lg:col-span-3 space-y-6">
            {/* Header danh sách & Sắp xếp */}
            <div className="bg-white border border-slate-200 rounded-lg px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between shadow-sm">
              <span className="text-[13px] text-slate-500 font-medium">
                Tìm thấy <b className="text-slate-800">{sortedDocs.length}</b> tài liệu phù hợp
              </span>

              <div className="flex items-center space-x-2 mt-2 sm:mt-0">
                <span className="text-[12px] text-slate-400 font-semibold uppercase tracking-wider">Sắp xếp:</span>
                <div className="flex space-x-1">
                  {SORTS.map((sort) => (
                    <button
                      key={sort.value}
                      onClick={() => setSortBy(sort.value)}
                      className={`px-3 py-1 rounded text-[12px] font-bold transition-all ${
                        sortBy === sort.value
                          ? 'bg-brand-500 text-white'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                      }`}
                    >
                      {sort.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Grid tài liệu */}
            {sortedDocs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sortedDocs.map((doc) => (
                  <div 
                    key={doc.id} 
                    className="bg-white border border-slate-200 rounded-lg p-6 hover-lift flex flex-col justify-between shadow-sm"
                  >
                    <div>
                      {/* Badge trên cùng */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="inline-block px-2.5 py-0.5 bg-brand-50 text-brand-700 text-[11px] font-bold rounded-md">
                          {doc.subject}
                        </span>
                        <span className={`inline-block px-2 py-0.5 text-[11px] font-bold rounded-md ${
                          doc.fileType === 'PDF' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'
                        }`}>
                          {doc.fileType} ({doc.fileSize})
                        </span>
                      </div>

                      {/* Tiêu đề */}
                      <Link href={`/documents/${doc.id}`} className="block group">
                        <h3 className="font-serif text-[18px] font-black text-slate-900 line-clamp-2 group-hover:text-brand-600 transition-colors mb-2">
                          {doc.title}
                        </h3>
                      </Link>

                      <p className="text-[13px] text-slate-500 line-clamp-3 mb-4 leading-relaxed">
                        {doc.description}
                      </p>
                    </div>

                    <div>
                      {/* Tác giả */}
                      <div className="flex items-center justify-between pt-4 border-t border-slate-100 mb-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 bg-slate-100 flex items-center justify-center rounded-full font-bold text-brand-700 text-[10px]">
                            {doc.author.split(' ').pop()?.[0]}
                          </div>
                          <span className="text-[12px] font-medium text-slate-600">{doc.author}</span>
                        </div>
                        <span className="text-[11px] text-slate-400 font-semibold">{doc.createdAt}</span>
                      </div>

                      {/* Thống kê & nút chi tiết */}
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
                          className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white text-[13px] font-bold rounded-md hover-lift transition-all"
                        >
                          Chi tiết & Tải về
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white border border-slate-200 rounded-lg">
                <svg className="w-12 h-12 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-[15px] font-bold text-slate-700">Không tìm thấy tài liệu</p>
                <p className="text-[13px] text-slate-400 mt-1">Vui lòng thay đổi các bộ lọc ở cột bên trái hoặc từ khóa tìm kiếm.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
