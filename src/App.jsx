import React, { useState } from 'react';

const WaitlistPage = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    
    // Formspree'ye mesajı gönderiyoruz (Senin linkin gömüldü)
    try {
      const response = await fetch("https://formspree.io/f/mwpgbdeb", {
        method: 'POST',
        body: JSON.stringify({ email }),
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        setStatus('success');
        setEmail(''); // Kutuyu temizle
      } else {
        alert("Bir hata oluştu, lütfen tekrar deneyin.");
        setStatus('idle');
      }
    } catch (error) {
      alert("Sunucuya ulaşılamadı.");
      setStatus('idle');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      
      {/* --- NAV --- */}
      <nav className="flex justify-between items-center p-6 max-w-6xl mx-auto w-full">
        <div className="text-2xl font-black tracking-tight text-blue-600">
          Beyond<span className="text-slate-900">Analytics</span>
        </div>
        <a href="mailto:ugur@beyondanalytics.com" className="text-sm font-medium text-slate-500 hover:text-slate-800">
          İletişim
        </a>
      </nav>

      {/* --- HERO SECTION --- */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 text-center mt-10 mb-20">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold mb-6 animate-pulse">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Erken Erişim Yakında Başlıyor
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 mb-6 max-w-4xl">
          Etsy Mağazanızı <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            Yapay Zeka ile Analiz Edin
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed">
          Kategori liderlerinin sırlarını çözün, LQS puanınızı yükseltin ve satışlarınızı artırın. 
          Sadece veri değil, <b>aksiyon üreten</b> ilk analiz aracı.
        </p>

        {/* --- FORM ALANI --- */}
        <div className="w-full max-w-md relative group">
          {/* Arka plandaki glow efekti */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          
          <form onSubmit={handleSubmit} className="relative flex flex-col sm:flex-row gap-2 bg-white p-2 rounded-lg shadow-xl">
            <input 
              type="email" 
              required
              placeholder="E-posta adresinizi girin..." 
              className="flex-1 bg-transparent px-4 py-3 outline-none text-slate-700 placeholder:text-slate-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === 'success'}
            />
            <button 
              type="submit" 
              disabled={status === 'loading' || status === 'success'}
              className={`px-6 py-3 rounded-md font-bold text-white transition-all transform active:scale-95 ${
                status === 'success' 
                  ? 'bg-green-500 hover:bg-green-600' 
                  : 'bg-slate-900 hover:bg-slate-800'
              }`}
            >
              {status === 'loading' ? '...' : status === 'success' ? 'Kaydoldunuz! 🎉' : 'Erken Erişim İste'}
            </button>
          </form>
          
          <p className="mt-3 text-xs text-slate-400">
            🔒 Spam yok. Sadece ürün açılışında 1 mail alacaksınız.
          </p>
        </div>

        {/* --- FEATURE HIGHLIGHTS (Mini Demo) --- */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full text-left">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 mb-4 text-xl">
              🚀
            </div>
            <h3 className="font-bold text-slate-800 mb-2">Listing Quality Score (LQS)</h3>
            <p className="text-sm text-slate-500">
              Ürünlerinizin SEO, Görsel ve Trend puanlarını tek bir metrikte görün.
            </p>
          </div>
          
          {/* Card 2 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-pink-50 rounded-lg flex items-center justify-center text-pink-600 mb-4 text-xl">
              🏆
            </div>
            <h3 className="font-bold text-slate-800 mb-2">Rakip Analizi</h3>
            <p className="text-sm text-slate-500">
              Kategori liderlerini tek tıkla inceleyin, neyi doğru yaptıklarını keşfedin.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-4 text-xl">
              ✨
            </div>
            <h3 className="font-bold text-slate-800 mb-2">Görsel Sihirbazı</h3>
            <p className="text-sm text-slate-500">
              Düşük puanlı görsellerinizi yapay zeka ile saniyeler içinde yenileyin.
            </p>
          </div>
        </div>

      </main>

      {/* --- FOOTER --- */}
      <footer className="py-6 text-center text-slate-400 text-sm">
        © 2025 Beyond Analytics. Tüm hakları saklıdır.
      </footer>
    </div>
  );
};

export default WaitlistPage;