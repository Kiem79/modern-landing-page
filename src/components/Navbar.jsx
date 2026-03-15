"use client";

import { useState, useEffect } from "react";
import { Menu, X, Rocket, Sun, Moon } from "lucide-react";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  
  // 1. Thêm biến để kiểm tra web đã tải xong chưa
  const [mounted, setMounted] = useState(false);

  // 2. Chờ web tải xong mới đổi biến thành true
  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = [
    { name: "Trang chủ", to: "hero" },
    { name: "Tính năng", to: "features" },
    { name: "Khách hàng", to: "testimonials" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          <div className="flex items-center gap-2 cursor-pointer">
            <Rocket className="text-indigo-600 dark:text-indigo-400" size={32} />
            <span className="font-bold text-2xl text-gray-900 dark:text-white">NextGen</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link key={link.name} to={link.to} smooth={true} duration={500} offset={-80} className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 font-medium cursor-pointer transition-colors">
                {link.name}
              </Link>
            ))}
            
            {/* 3. Chỉ hiện nút khi web đã tải xong (fix lỗi Hydration) */}
            {mounted ? (
              <button 
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")} 
                className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
              >
                {theme === "dark" ? <Sun size={24} /> : <Moon size={24} />}
              </button>
            ) : (
              <div className="w-10 h-10"></div> /* Ô trống giữ chỗ để web không bị giật */
            )}

            <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-full hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/30">
              Bắt đầu ngay
            </button>
          </div>

          <div className="md:hidden flex items-center gap-2">
            {/* 4. Fix lỗi Hydration cho cả nút trên điện thoại */}
            {mounted ? (
              <button 
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")} 
                className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
              >
                {theme === "dark" ? <Sun size={24} /> : <Moon size={24} />}
              </button>
            ) : (
              <div className="w-10 h-10"></div>
            )}
            
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-900 dark:text-white p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 overflow-hidden">
            <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col">
              {navLinks.map((link) => (
                <Link key={link.name} to={link.to} smooth={true} duration={500} offset={-80} onClick={() => setIsOpen(false)} className="block px-3 py-2 text-lg font-medium text-gray-900 dark:text-gray-200 cursor-pointer">
                  {link.name}
                </Link>
              ))}
              <button className="w-full bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold">Bắt đầu ngay</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}