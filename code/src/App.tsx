import { useEffect, useRef, useState } from 'react'

const heroSlides = [
  { src: '/assets/slide-1.jpg', alt: '跨越時代腳步不停，雙11限定極淨控油組', cta: 'Shop now', action: 'shop' },
  { src: '/assets/double11-bundle.jpg', alt: '雙11狂歡限定優惠，輕鬆入手組與跨時代陪伴組', cta: 'Shop now', action: 'shop' },
  { src: '/assets/design-competition.jpg', alt: '畫出你的耐斯記憶，耐斯洗髮粉新裝設計大賽', cta: 'SEE MORE', action: 'competition' },
]

const productSlides = [
  { src: '/assets/slide-2.jpg', alt: '告別油塌髮，洗後髮根立體蓬鬆' },
  { src: '/assets/slide-3.jpg', alt: '極輕包裝隨帶隨走，戶外露營與出差的極簡洗沐神隊友' },
  { src: '/assets/slide-4.jpg', alt: '純粹安心溫和清潔，零矽靈、零防腐劑、零色素' },
  { src: '/assets/slide-5.jpg', alt: '三秒極速起泡，簡單三步驟重現髮根清爽' },
]

const Icon = ({ name }: { name: 'menu' | 'bag' | 'truck' | 'gift' | 'cart' | 'up' | 'play' | 'pause' | 'close' | 'instagram' }) => {
  const paths = {
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    bag: <><path d="M7 9h10l1 11H6L7 9Z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/><path d="M12 12v5M10.5 14h3"/></>,
    truck: <><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></>,
    gift: <><path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13"/><path d="M12 7c-1-4-6-4-6-1 0 2 3 1 6 1Zm0 0c1-4 6-4 6-1 0 2-3 1-6 1Z"/></>,
    cart: <><path d="M3 5h2l2 10h10l3-7H6"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/></>,
    up: <path d="m6 15 6-6 6 6"/>, play: <path fill="currentColor" stroke="none" d="m9 6 10 6-10 6z"/>,
    pause: <><path d="M9 7v10M15 7v10"/></>, close: <path d="m6 6 12 12M18 6 6 18"/>,
    instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.7"/><circle cx="17.4" cy="6.8" r=".7" fill="currentColor" stroke="none"/></>
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>
}

function CompetitionPage({ onBack }: { onBack: () => void }) {
  return <main className="competition-page">
    <header className="competition-header">
      <button onClick={onBack} className="back-button">← 返回主頁</button>
      <img src="/assets/intro-logo.png" alt="NICE GROUP 耐斯企業" />
      <span>新商品視覺設計比賽</span>
    </header>
    <section className="competition-hero">
      <img src="/assets/design-competition.jpg" alt="畫出你的耐斯記憶，耐斯洗髮粉新裝設計大賽" />
    </section>
    <div className="competition-content">
      <section className="competition-intro">
        <p className="eyebrow">NICE DESIGN AWARD 2027</p>
        <h1>畫出你的「耐斯」記憶！</h1>
        <p>跨越時代、腳步不停，耐斯洗髮粉一直陪伴在你我身邊。從阿嬤的梳妝台到現代人的旅行背包，耐斯洗髮粉承載了無數個溫暖的日常。這一次，我們邀請你以「陪伴」為靈感，親自設計包裝上的圖案，讓經典品牌穿上你的專屬新衣。</p>
        <p>獲獎作品不僅有豐富獎金，還將為你客製化專屬實體包裝，讓你的設計陪伴更多人前進！</p>
        <div className="competition-highlights"><div><strong>$59,000</strong><span>總獎金</span></div><div><strong>9/1–9/30</strong><span>徵件期間</span></div><div><strong>不限資格</strong><span>全民皆可參加</span></div></div>
      </section>

      <section className="detail-section"><span className="section-number">01</span><div><h2>徵件主題</h2><h3>「畫出你的『耐斯』記憶」</h3><p>請下載官方標準包裝刀模，將耐斯洗髮粉最經典的元素與現代生活情境結合，設計出全新的包裝視覺。</p></div></section>
      <section className="detail-section"><span className="section-number">02</span><div><h2>參賽資格</h2><p>不限國籍、年齡，不分專業設計師或一般大眾，凡對品牌有感、喜愛發揮創意之個人皆可報名參加。</p></div></section>
      <section className="detail-section"><span className="section-number">03</span><div><h2>活動時程</h2><div className="timeline">
        <p><time>2027.08.01–08.31</time><strong>專案前置期</strong></p>
        <p><time>2027.09.01–09.30 23:59</time><strong>作品徵件</strong></p>
        <p><time>2027.10.10</time><strong>初選入圍名單公布</strong></p>
        <p><time>2027.10.11–10.24 23:59</time><strong>決選網路人氣投票</strong><small>參與投票即可解鎖雙十一專屬折扣碼</small></p>
        <p><time>2027.10.25</time><strong>最終得獎名單公布</strong></p>
      </div></div></section>
      <section className="detail-section"><span className="section-number">04</span><div><h2>作品規格與繳交方式</h2><ul>
        <li><strong>視覺設計稿（必填）</strong>套用官方提供之耐斯洗髮粉標準包裝刀模，完成正面與背面視覺。格式為 PDF、JPG 或 PNG，解析度須達 300dpi 以上。</li>
        <li><strong>設計理念（必填）</strong>簡述包裝圖案的設計切入點與視覺構想。</li>
        <li><strong>耐斯記憶／陪伴故事（選填加分）</strong>150 字以內分享專屬記憶，將納入主題共鳴度綜合評估。</li>
        <li><strong>原始檔聲明</strong>獲獎作品於決選後須提供 AI 或 PSD 等原始可編輯檔。</li>
      </ul><button className="entry-button" disabled>線上報名即將開放</button></div></section>
      <section className="detail-section awards-section"><span className="section-number">05</span><div><h2>獎項與獎金</h2><p>所有獎項皆以精美包裹郵寄實體獎狀與專屬包裝。</p><div className="award-grid">
        <article><em>金獎 1名</em><strong>NT$20,000</strong><p>專屬實體包裝 10 份、官方實體獎狀；作品將優先評估量產。</p></article>
        <article><em>銀獎 1名</em><strong>NT$10,000</strong><p>專屬實體包裝 5 份、官方實體獎狀。</p></article>
        <article><em>銅獎 1名</em><strong>NT$5,000</strong><p>專屬實體包裝 5 份、官方實體獎狀。</p></article>
        <article><em>優選 3名</em><strong>NT$3,000</strong><p>專屬實體包裝 3 份、官方實體獎狀。</p></article>
        <article><em>粉耐斯人氣獎 3名</em><strong>NT$1,000</strong><p>網路投票前三名，專屬實體包裝 3 份、官方實體獎狀。</p></article>
      </div></div></section>
      <section className="detail-section"><span className="section-number">06</span><div><h2>評審標準</h2><div className="criteria"><p><strong>40%</strong><span>視覺創意與美感</span></p><p><strong>40%</strong><span>主題共鳴度</span></p><p><strong>20%</strong><span>品牌契合度</span></p></div></div></section>
      <section className="detail-section notice"><span className="section-number">07</span><div><h2>注意事項</h2><ul>
        <li>參賽作品必須為未曾發表之原創作品，嚴禁抄襲、仿冒或使用 AI 生成圖作假，違者取消資格。</li>
        <li>得獎作品之著作財產權歸主辦單位所有，得應用於產品包裝、行銷宣傳與展覽。</li>
        <li>為確保量產與印刷品質，品牌團隊得在保留原創概念與核心圖像下進行視覺優化與排版微調。</li>
        <li>主辦單位保留修改、變更、暫停或終止活動之權利，並以官方網站公告為準。</li>
      </ul><div className="contact-box"><strong>主辦單位：耐斯企業</strong><span>聯絡信箱：nice@gmail.com</span><span>活動網站：www.nice.com.tw</span></div></div></section>
    </div>
  </main>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [introVisible, setIntroVisible] = useState(true)
  const [playing, setPlaying] = useState(true)
  const [activeSlide, setActiveSlide] = useState(0)
  const [competitionOpen, setCompetitionOpen] = useState(false)
  const [openPromo, setOpenPromo] = useState<number | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const productTrackRef = useRef<HTMLDivElement>(null)
  useEffect(() => { const close = () => setMenuOpen(false); window.addEventListener('resize', close); return () => window.removeEventListener('resize', close) }, [])
  useEffect(() => {
    setActiveSlide(0)
    if (introVisible) return
    const timer = window.setInterval(() => setActiveSlide((slide) => (slide + 1) % heroSlides.length), 4800)
    return () => window.clearInterval(timer)
  }, [introVisible])
  const toggleVideo = () => { if (!videoRef.current) return; if (playing) videoRef.current.pause(); else videoRef.current.play(); setPlaying(!playing) }
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false) }
  const openCompetition = () => { setCompetitionOpen(true); window.scrollTo({ top: 0 }) }
  const closeCompetition = () => { setCompetitionOpen(false); window.scrollTo({ top: 0 }) }

  if (competitionOpen) return <CompetitionPage onBack={closeCompetition} />

  return <main>
    {introVisible && <section className="intro" aria-label="耐斯品牌前導影片">
      <video ref={videoRef} autoPlay muted playsInline loop={false} src="/assets/brand-film.mp4" onEnded={() => setIntroVisible(false)} />
      <img src="/assets/intro-logo.png" className="intro-logo" alt="NICE GROUP" />
      <button className="intro-skip" onClick={() => setIntroVisible(false)}>進入網站</button>
      <button className="film-control" onClick={toggleVideo} aria-label={playing ? '暫停影片' : '播放影片'}><Icon name={playing ? 'pause' : 'play'} /></button>
    </section>}
    <header className="site-header" id="top">
      <div className="welcome">
        <div className="welcome-track">
          <span>雙11 驚喜優惠!!!</span><span aria-hidden="true">雙11 驚喜優惠!!!</span><span aria-hidden="true">雙11 驚喜優惠!!!</span><span aria-hidden="true">雙11 驚喜優惠!!!</span>
          <span aria-hidden="true">雙11 驚喜優惠!!!</span><span aria-hidden="true">雙11 驚喜優惠!!!</span><span aria-hidden="true">雙11 驚喜優惠!!!</span><span aria-hidden="true">雙11 驚喜優惠!!!</span>
        </div>
      </div>
      <div className="nav-wrap">
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="開啟選單"><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        <img src="/assets/logo.jpg" className="logo" alt="NICE GROUP 耐斯企業" />
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="主要選單">
          <button onClick={() => scrollTo('about')}>最新消息</button><button onClick={() => scrollTo('business')}>商品情報</button>
          <button onClick={() => scrollTo('product')}>廣告專區</button><button onClick={() => scrollTo('news')}>線上商店</button>
          <button onClick={() => scrollTo('contact')}>聯絡我們</button>
        </nav>
        <button className="language">English</button>
      </div>
    </header>

    <section className="hero carousel" id="about" aria-label="耐斯洗髮粉特色輪播">
      {heroSlides.map((slide, index) => <div className={index === activeSlide ? 'carousel-slide active' : 'carousel-slide'} aria-hidden={index !== activeSlide} key={slide.src}>
        <img src={slide.src} alt={slide.alt} />
        <button className={slide.action === 'competition' ? 'shop-now embedded-cta' : 'shop-now'} onClick={slide.action === 'competition' ? openCompetition : () => scrollTo('product')}>{slide.cta}</button>
      </div>)}
      <button className="carousel-arrow previous" onClick={() => setActiveSlide((activeSlide - 1 + heroSlides.length) % heroSlides.length)} aria-label="上一張">‹</button>
      <button className="carousel-arrow next" onClick={() => setActiveSlide((activeSlide + 1) % heroSlides.length)} aria-label="下一張">›</button>
      <div className="carousel-dots" aria-label="選擇輪播圖片">
        {heroSlides.map((slide, index) => <button className={index === activeSlide ? 'active' : ''} onClick={() => setActiveSlide(index)} aria-label={`第 ${index + 1} 張`} aria-current={index === activeSlide ? 'true' : undefined} key={slide.src} />)}
      </div>
    </section>

    <section className="services" id="business">
      <p className="eyebrow">LIMITED OFFERS</p><h1>雙11驚喜優惠</h1>
      <div className="promo-grid">
        <article className={openPromo === 0 ? 'promo-card open' : 'promo-card'}>
          <i className="unfold-effect" aria-hidden="true"><b /><b /><b /></i>
          <h2>滿額直接折</h2><p className="promo-summary">最高現折 $111，<br />滿 $599 再享全館免運</p>
          <div className="promo-details"><p>滿 $399 <strong>折 $40</strong></p><p>滿 $599 <strong>折 $70＋免運</strong></p><p>滿 $899 <strong>折 $111</strong></p></div>
          <button className="promo-more" onClick={() => setOpenPromo(openPromo === 0 ? null : 0)} aria-expanded={openPromo === 0}>SEE MORE &gt;</button>
        </article>
        <article className={openPromo === 1 ? 'promo-card open' : 'promo-card'}>
          <i className="unfold-effect" aria-hidden="true"><b /><b /><b /></i>
          <h2>滿額拿好禮</h2><p className="promo-summary">滿 $499 送復古洗髮刷，<br />滿 $799 送快乾頭巾</p>
          <div className="promo-details"><p>不限金額 <strong>贈 1 包試用包</strong></p><p>滿 $499 <strong>贈洗髮刷／起泡網</strong></p><p>滿 $799 <strong>贈輕量快乾頭巾</strong></p></div>
          <button className="promo-more" onClick={() => setOpenPromo(openPromo === 1 ? null : 1)} aria-expanded={openPromo === 1}>SEE MORE &gt;</button>
        </article>
        <article className={openPromo === 2 ? 'promo-card open' : 'promo-card'}>
          <i className="unfold-effect" aria-hidden="true"><b /><b /><b /></i>
          <h2>超值加價購</h2><p className="promo-summary">結帳加價 $11，<br />帶走洗髮粉試用盒</p>
          <div className="promo-details single"><p>加 $11 <strong>購洗髮粉試用盒</strong></p><p>試用盒 <strong>附實用收納夾</strong></p></div>
          <button className="promo-more" onClick={() => setOpenPromo(openPromo === 2 ? null : 2)} aria-expanded={openPromo === 2}>SEE MORE &gt;</button>
        </article>
      </div>
    </section>

    <section className="product-section" id="product">
      <div className="product-image"><img src="/assets/product.jpg" alt="耐斯洗髮粉產品" /></div>
      <div className="product-copy"><p className="eyebrow">NICE SHAMPOO</p><h2>耐斯洗髮粉</h2><p className="product-description"><span>跨越時代，腳步不停！</span><span>經典國民洗髮粉進化為當代最潮的極簡洗髮神物。</span><span>我們堅持無色素與無防腐劑的純淨配方，</span><span>溫和洗去悶熱油膩，讓你一秒重現蓬鬆空氣感。</span><span>輕巧好攜帶的粉狀設計，不僅是外宿旅行的神隊友，超親民價錢更能讓你自由搭配最愛的專屬潤髮品。</span><span>拋開沉重的瓶瓶罐罐，用最純粹的洗淨力，陪你輕裝上陣每一天！</span></p><button className="primary">Shop now</button></div>
    </section>

    <section className="product-gallery" aria-labelledby="product-gallery-title">
      <div className="gallery-heading">
        <div><p className="eyebrow">WHY NICE</p><h2 id="product-gallery-title">我們的產品，有什麼不一樣？</h2></div>
        <div className="gallery-controls">
          <button onClick={() => productTrackRef.current?.scrollBy({ left: -640, behavior: 'smooth' })} aria-label="往前查看更多">‹</button>
          <button onClick={() => productTrackRef.current?.scrollBy({ left: 640, behavior: 'smooth' })} aria-label="往後查看更多">›</button>
        </div>
      </div>
      <div className="product-track" ref={productTrackRef}>
        {productSlides.map((slide) => <article className="product-card" key={slide.src}><img src={slide.src} alt={slide.alt} /></article>)}
      </div>
      <p className="swipe-hint">左右滑動，查看更多產品特色</p>
    </section>

    <footer id="contact"><img src="/assets/logo.jpg" alt="耐斯企業" /><div><strong>耐斯企業股份有限公司</strong><p>嘉義縣民雄工業區中山路21號　｜　服務專線 0800-000-123</p><small>Copyright © Nice Group. All rights reserved.</small></div></footer>

    <aside className="hashtag-float" aria-label="品牌標籤">
      <span>#極致控油</span><span>#蓬鬆空氣</span><span>#輕巧便攜</span><span>#純粹溫和</span><span>#超高CP值</span>
    </aside>
    <aside className="right-float" aria-label="快速功能"><button className="line" aria-label="LINE">L</button><button className="facebook" aria-label="Facebook">f</button><button className="youtube" aria-label="YouTube">▶</button><button className="instagram" aria-label="Instagram"><Icon name="instagram" /></button><span className="float-separator"/><button className="cart" onClick={() => scrollTo('product')} aria-label="購物車"><Icon name="cart" /></button><button className="up" onClick={() => scrollTo('top')} aria-label="回到頂端"><Icon name="up" /></button></aside>
  </main>
}
