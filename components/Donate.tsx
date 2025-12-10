
import React, { useState, useEffect } from 'react';
import { DonationItem } from '../types';

interface DonateProps {
  onDonate: (item: DonationItem) => void;
}

const DONATION_ITEMS: DonationItem[] = [
  {
    id: 'redbull',
    name: 'Redbull',
    // Combining Can + Energy + Bull to represent "Lon Bò Húc"
    icon: '🥫⚡', 
    // Redbull colors: Dark Blue -> Silver
    color: 'from-blue-900 via-blue-700 to-slate-400',
    price: '20.000đ',
    amount: 20000,
    description: 'Bật mood tỉnh táo ngay lập tức.',
    message: 'Đã donate 1 lon Bò húc! Đôi cánh năng lượng.'
  },
  {
    id: 'cafe',
    name: 'Cafe Đen Đá',
    icon: '☕',
    color: 'from-stone-900 to-stone-600',
    price: '30.000đ',
    amount: 30000,
    description: 'Code mượt, không bug.',
    message: 'Đã donate 1 ly Cafe! Tập trung cao độ.'
  },
  {
    id: 'pho',
    name: 'Phở Đặc Biệt',
    icon: '🍜',
    color: 'from-orange-600 to-amber-500',
    price: '50.000đ',
    amount: 50000,
    description: 'Full topping, full năng lượng.',
    message: 'Đã donate 1 tô Phở! Hồi máu cực nhanh.'
  },
  {
    id: 'pizza',
    name: 'Pizza Size L',
    icon: '🍕',
    color: 'from-red-600 to-yellow-500',
    price: '150.000đ',
    amount: 150000,
    description: 'Ăn mừng deploy thành công.',
    message: 'Đã donate 1 cái Pizza! No nê code tiếp.'
  }
];

const Donate: React.FC<DonateProps> = ({ onDonate }) => {
  const [selectedItem, setSelectedItem] = useState<DonationItem>(DONATION_ITEMS[0]);
  const [qrLoading, setQrLoading] = useState(false);

  useEffect(() => {
    setQrLoading(true);
    const timer = setTimeout(() => setQrLoading(false), 300);
    return () => clearTimeout(timer);
  }, [selectedItem]);

  const handleItemClick = (item: DonationItem) => {
    setSelectedItem(item);
  };

  const handleConfirm = () => {
    onDonate(selectedItem);
  };

  const getQrUrl = (amount: number, content: string) => {
    const bankId = 'TPB';
    const accountNo = '04245461701';
    const accountName = 'PHAM THANH HUNG';
    const addInfo = encodeURIComponent(content);
    return `https://img.vietqr.io/image/${bankId}-${accountNo}-compact2.jpg?amount=${amount}&addInfo=${addInfo}&accountName=${encodeURIComponent(accountName)}`;
  };

  return (
    <section id="donate" className="py-20 relative overflow-hidden bg-primary">
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 w-full h-[500px] bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
            Menu Tiếp Sức
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
            Chọn một món quà để "bơm" năng lượng cho dev
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-stretch justify-center">
          
          {/* Left Column: Big Grid Options */}
          <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4 md:gap-6">
            {DONATION_ITEMS.map((item) => (
              <div 
                key={item.id}
                onClick={() => handleItemClick(item)}
                className={`
                  relative group cursor-pointer rounded-3xl p-6 flex flex-col items-center justify-center text-center transition-all duration-300 border-2
                  ${selectedItem.id === item.id 
                    ? `bg-gradient-to-br ${item.color} border-white/20 shadow-[0_10px_40px_-10px_rgba(255,255,255,0.3)] scale-[1.02] z-10` 
                    : 'bg-secondary border-white/5 hover:bg-white/5 hover:border-white/10 hover:-translate-y-1'
                  }
                `}
              >
                {/* Visual Icon Container */}
                <div className={`
                  text-5xl md:text-6xl mb-4 transition-transform duration-300
                  ${selectedItem.id === item.id ? 'scale-110 drop-shadow-lg' : 'grayscale-[0.5] group-hover:grayscale-0'}
                `}>
                  {item.icon}
                </div>

                <h3 className={`text-lg md:text-xl font-bold mb-1 ${selectedItem.id === item.id ? 'text-white' : 'text-gray-300'}`}>
                  {item.name}
                </h3>
                
                <p className={`text-2xl font-display font-bold mb-2 ${selectedItem.id === item.id ? 'text-white' : 'text-accent'}`}>
                  {item.price}
                </p>
                
                <p className={`text-xs md:text-sm line-clamp-2 ${selectedItem.id === item.id ? 'text-white/90' : 'text-gray-500'}`}>
                  {item.description}
                </p>

                {/* Selection Indicator */}
                {selectedItem.id === item.id && (
                  <div className="absolute top-4 right-4 bg-white/20 rounded-full p-1 backdrop-blur-sm">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Column: QR Code (Matches Height) */}
          <div className="w-full lg:w-5/12 xl:w-1/3 flex flex-col">
            <div className="flex-1 bg-white rounded-3xl p-6 md:p-8 shadow-2xl border-4 border-white/10 relative overflow-hidden flex flex-col items-center justify-center min-h-[500px]">
               
               {/* Header within QR Card */}
               <div className="w-full flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                 <div>
                   <h3 className="text-2xl font-bold text-gray-800">Quét Mã QR</h3>
                   <span className="text-sm text-gray-500">TPBank - Pham Thanh Hung</span>
                 </div>
                 <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs">TPB</div>
               </div>

               {/* The QR Image */}
               <div className="relative w-full max-w-[280px] aspect-square bg-white rounded-xl shadow-inner border border-gray-200 p-2 mb-6">
                 {qrLoading ? (
                   <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50 rounded-lg z-10">
                      <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mb-3"></div>
                      <span className="text-gray-400 text-sm font-medium">Đang tạo mã...</span>
                   </div>
                 ) : (
                   <img 
                    src={getQrUrl(selectedItem.amount, `Donate ${selectedItem.name}`)}
                    alt="VietQR Code"
                    className="w-full h-full object-contain rounded-lg animate-fade-in"
                   />
                 )}
               </div>

               {/* Summary info */}
               <div className="w-full bg-gray-50 rounded-xl p-4 space-y-3 mb-6">
                 <div className="flex justify-between items-center text-sm">
                   <span className="text-gray-500">Món quà:</span>
                   <span className="font-bold text-gray-800">{selectedItem.name}</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="text-gray-500">Thành tiền:</span>
                   <span className="text-2xl font-bold text-accent">{selectedItem.price}</span>
                 </div>
               </div>

               {/* Action Button */}
               <button
                onClick={handleConfirm}
                className="w-full py-4 rounded-xl bg-gray-900 text-white font-bold hover:bg-black transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Xác nhận đã chuyển</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </button>

            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Donate;
