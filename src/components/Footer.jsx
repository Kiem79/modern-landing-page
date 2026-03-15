import { Rocket, Facebook, Twitter, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 py-12 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Rocket className="text-indigo-600 dark:text-indigo-400" size={28} />
            <span className="font-bold text-xl dark:text-white">NextGen</span>
          </div>
          <p className="text-gray-500 text-sm">Nền tảng tạo Landing Page nhanh nhất.</p>
        </div>

        <div>
          <h3 className="font-bold mb-4 dark:text-white">Liên kết</h3>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li className="cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400">Trang chủ</li>
            <li className="cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400">Tính năng</li>
            <li className="cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400">Bảng giá</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4 dark:text-white">Kết nối</h3>
          <div className="flex gap-4 text-gray-500">
            <Facebook className="cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400" />
            <Twitter className="cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400" />
            <Instagram className="cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400" />
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-4 dark:text-white">Nhận bản tin</h3>
          <div className="flex">
            <input type="email" placeholder="Email của bạn" className="px-4 py-2 rounded-l-lg border dark:bg-gray-800 dark:border-gray-700 w-full outline-none dark:text-white" />
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-r-lg hover:bg-indigo-700">Gửi</button>
          </div>
        </div>

      </div>
    </footer>
  );
}