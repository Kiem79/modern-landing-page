export default function Testimonials() {
  const reviews = [
    { name: "Nguyễn Văn A", text: "Sản phẩm tuyệt vời, giúp tôi tạo web siêu nhanh!" },
    { name: "Trần Thị B", text: "Giao diện đẹp, dễ dùng. Hỗ trợ khách hàng rất tốt." },
    { name: "Lê Minh C", text: "Tính năng Dark mode hoạt động rất mượt mà. Đáng tiền!" }
  ];

  return (
    <section id="testimonials" className="py-24 bg-indigo-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-12 text-gray-900 dark:text-white">Khách hàng nói gì?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((item, index) => (
            <div key={index} className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:-translate-y-2 transition-transform">
              <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg italic">&quot;{item.text}&quot;</p>
              <h4 className="font-bold text-indigo-600 dark:text-indigo-400">{item.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}