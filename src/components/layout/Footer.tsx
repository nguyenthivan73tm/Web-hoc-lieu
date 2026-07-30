import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Cột 1: Giới thiệu */}
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <svg className="w-6 h-6 text-brand-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5z" />
              </svg>
              <span className="font-serif text-xl font-extrabold text-brand-800 tracking-tight">EduShare</span>
            </Link>
            <p className="text-[14px] text-slate-500 leading-relaxed">
              Nền tảng chia sẻ học liệu miễn phí lớn nhất dành cho giáo viên và học sinh Việt Nam. Sứ mệnh của chúng tôi là bình đẳng hóa tiếp cận giáo dục chất lượng.
            </p>
          </div>

          {/* Cột 2: Danh mục tài liệu */}
          <div className="space-y-4">
            <h4 className="text-[15px] font-bold text-slate-900 tracking-wide uppercase">Học liệu theo cấp học</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/documents?grade=thpt" className="text-[14px] text-slate-500 hover:text-brand-600 transition-colors">
                  Tài liệu THPT (Lớp 10 - 12)
                </Link>
              </li>
              <li>
                <Link href="/documents?grade=thcs" className="text-[14px] text-slate-500 hover:text-brand-600 transition-colors">
                  Tài liệu THCS (Lớp 6 - 9)
                </Link>
              </li>
              <li>
                <Link href="/documents?grade=tieuhoc" className="text-[14px] text-slate-500 hover:text-brand-600 transition-colors">
                  Tài liệu Tiểu học (Lớp 1 - 5)
                </Link>
              </li>
              <li>
                <Link href="/documents?grade=daihoc" className="text-[14px] text-slate-500 hover:text-brand-600 transition-colors">
                  Tài liệu Cao đẳng / Đại học
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 3: Liên kết hữu ích */}
          <div className="space-y-4">
            <h4 className="text-[15px] font-bold text-slate-900 tracking-wide uppercase">Liên kết nhanh</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/documents" className="text-[14px] text-slate-500 hover:text-brand-600 transition-colors">
                  Tất cả tài liệu
                </Link>
              </li>
              <li>
                <Link href="/ranking" className="text-[14px] text-slate-500 hover:text-brand-600 transition-colors">
                  Tác giả đóng góp nhiều nhất
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-[14px] text-slate-500 hover:text-brand-600 transition-colors">
                  Điều khoản sử dụng
                </Link>
              </li>
              <li>
                <Link href="/dmca" className="text-[14px] text-slate-500 hover:text-brand-600 transition-colors">
                  Báo cáo bản quyền (DMCA)
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 4: Đăng ký bản tin */}
          <div className="space-y-4">
            <h4 className="text-[15px] font-bold text-slate-900 tracking-wide uppercase">Nhận học liệu mới</h4>
            <p className="text-[14px] text-slate-500">
              Đăng ký để nhận thông báo khi có tài liệu, đề thi thử mới nhất theo môn học của bạn.
            </p>
            <form className="flex space-x-2">
              <input 
                type="email" 
                placeholder="Email của bạn..." 
                className="flex-grow px-3 py-2 text-[14px] border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
                required
              />
              <button 
                type="submit" 
                className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white text-[14px] font-semibold rounded-md transition-colors"
              >
                Gửi
              </button>
            </form>
          </div>
        </div>

        {/* Bản quyền */}
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between">
          <p className="text-[13px] text-slate-400">
            &copy; {new Date().getFullYear()} EduShare. Thiết kế và phát triển bởi Antigravity Agent.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-slate-400 hover:text-brand-500 transition-colors">
              <span className="sr-only">Facebook</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1V12h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/></svg>
            </a>
            <a href="#" className="text-slate-400 hover:text-brand-500 transition-colors">
              <span className="sr-only">GitHub</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.193 22 16.44 22 12.017 22 6.484 17.522 2 12 2z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
