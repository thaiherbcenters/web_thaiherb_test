import React from 'react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import './Home.css';
import { products } from '../data/products';

const Home = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [showMourning, setShowMourning] = useState(false);

    const closeMourning = () => {
        setShowMourning(false);
    };

    // Scroll Animation for Herbal Inhaler
    const inhalerRef = React.useRef(null);
    const [isInhalerVisible, setIsInhalerVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInhalerVisible(true);
                    observer.disconnect(); // Animate once
                }
            },
            { threshold: 0.3 } // Trigger when 30% visible
        );

        if (inhalerRef.current) {
            observer.observe(inhalerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    // Hero slides - ใส่ภาพเองได้
    const heroSlides = [
        {
            id: 1,
            image: '', // ใส่ path รูปภาพ hero slide 1
            badge: 'Thai Herb Centers',
            title: 'จำหน่ายสมุนไพร',
            subtitle: 'ไทยเฮิร์บ เซ็นเตอร์',
            description: '100% Organic For Healthy Choices, Happy Living!'
        },
        {
            id: 2,
            image: '', // ใส่ path รูปภาพ hero slide 2
            badge: 'Thai Herb Centers',
            title: 'ผลิตภัณฑ์สมุนไพร',
            subtitle: 'มาตรฐานสากล',
            description: 'รับผลิต OEM ODM ครบวงจร'
        }
    ];

    // Auto slide
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [heroSlides.length]);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    };

    // Certificates
    const standards = [
        { id: 1, image: "/images/logocertificate/logo1.png", title: "Thailand Trust Mark", desc: "สัญลักษณ์แห่งความเป็นเลิศและความเชื่อมั่นในคุณภาพสินค้าไทย" },
        { id: 2, image: "/images/logocertificate/logo2.png", title: "GMP Certified", desc: "หลักเกณฑ์วิธีการที่ดีในการผลิตอาหารและยา ปลอดภัยตามมาตรฐานสากล" },
        { id: 3, image: "/images/logocertificate/logo3.png", title: "Green Industry", desc: "อุตสาหกรรมสีเขียว ระดับที่ 2 เป็นมิตรกับชุมชนและสิ่งแวดล้อม" },
        { id: 4, image: "/images/logocertificate/logo4.png", title: "TLS 8001", desc: "มาตรฐานแรงงานไทย (Thai Labour Standard)" },
        { id: 5, image: "/images/logocertificate/logo5.png", title: "Made in Thailand", desc: "สินค้ามาตรฐานที่ผลิตในประเทศไทย" },
        { id: 6, image: "/images/logocertificate/logo6.png", title: "OTOP 5 Stars", desc: "สินค้าหนึ่งตำบล หนึ่งผลิตภัณฑ์ ระดับ 5 ดาว" },
        { id: 7, image: "/images/logocertificate/logo7.png", title: "Halal Certified", desc: "ได้รับการรับรองมาตรฐานฮาลาล ถูกต้องตามหลักศาสนาอิสลาม" },
        { id: 8, image: "/images/logocertificate/logo8.png", title: "Premium Herbal Products", desc: "ผลิตภัณฑ์สมุนไพรคุณภาพ (Premium Herbal Products)" },
        { id: 9, image: "/images/logocertificate/logo9.png", title: "ISO 9001:2015", desc: "ระบบบริหารงานคุณภาพมาตรฐานสากล" },
        { id: 10, image: "/images/logocertificate/logo10.png", title: "ISO 14001:2015", desc: "มาตรฐานระบบการจัดการสิ่งแวดล้อม" }
    ];

    const certificates = [
        { id: 1, image: '/images/certificate/certificate_1.png', name: 'Certificate 1' },
        { id: 2, image: '/images/certificate/certificate_2.png', name: 'Certificate 2' },
        { id: 3, image: '/images/certificate/certificate_3.jpg', name: 'Certificate 3' },
        { id: 4, image: '/images/certificate/certificate_4.png', name: 'Certificate 4' },
        { id: 5, image: '/images/certificate/certificate_5.png', name: 'Certificate 5' },
        { id: 6, image: '/images/certificate/certificate_6.png', name: 'Certificate 6' },
        { id: 7, image: '/images/certificate/certificate_7.png', name: 'Certificate 7' },
        { id: 8, image: '/images/certificate/certificate_8.png', name: 'Certificate 8' },
        { id: 9, image: '/images/certificate/certificate_9.jpg', name: 'Certificate 9' },
        { id: 10, image: '/images/certificate/certificate_10.png', name: 'Certificate 10' },
        { id: 11, image: '/images/certificate/certificate_11.png', name: 'Certificate 11' },
        { id: 12, image: '/images/certificate/certificate_12.png', name: 'Certificate 12' },
        { id: 13, image: '/images/certificate/certificate_13.png', name: 'Certificate 13' },
        { id: 14, image: '/images/certificate/certificate_14.png', name: 'Certificate 14' },
        { id: 15, image: '/images/certificate/certificate_15.png', name: 'Certificate 15' },
        { id: 16, image: '/images/certificate/certificate_16.png', name: 'Certificate 16' },
        { id: 17, image: '/images/certificate/certificate_17.png', name: 'Certificate 17' },
        { id: 18, image: '/images/certificate/certificate_18.png', name: 'Certificate 18' },
        { id: 19, image: '/images/certificate/certificate_19.png', name: 'Certificate 19' },
        { id: 20, image: '/images/certificate/certificate_20.png', name: 'Certificate 20' },
        { id: 21, image: '/images/certificate/certificate_21.png', name: 'Certificate 21' },
        { id: 22, image: '/images/certificate/certificate_22.png', name: 'Certificate 22' },
        { id: 23, image: '/images/certificate/certificate_23.png', name: 'Certificate 23' },
        { id: 24, image: '/images/certificate/certificate_24.png', name: 'Certificate 24' },
        { id: 25, image: '/images/certificate/certificate_25.JPG', name: 'Certificate 25' },
        { id: 26, image: '/images/certificate/certificate_26.JPG', name: 'Certificate 26' },
        { id: 27, image: '/images/certificate/certificate_27.JPG', name: 'Certificate 27' },
        { id: 28, image: '/images/certificate/certificate_28.JPG', name: 'Certificate 28' },
        { id: 29, image: '/images/certificate/certificate_29.jpg', name: 'Certificate 29' },
        { id: 30, image: '/images/certificate/certificate_30.jpg', name: 'Certificate 30' },
        { id: 31, image: '/images/certificate/certificate_31.jpg', name: 'Certificate 31' },
    ];

    // Categories
    const categories = [
        { id: 1, image: '', title: 'ผลิตภัณฑ์อาหารเสริม', subtitle: 'ประเภทแคปซูล' },
        { id: 2, image: '', title: 'ผลิตภัณฑ์', subtitle: 'ดูแลผิวหน้า' },
    ];

    const getTagClass = (tag) => {
        if (tag === 'ขายดี') return 'tag-hot';
        if (tag === 'ใหม่') return 'tag-new';
        if (tag === 'แนะนำ') return 'tag-recommend';
        return '';
    };

    return (
        <div className="home-page">
            {/* ==================== Mourning Popup ==================== */}
            {showMourning && (
                <div className="mourning-overlay" onClick={closeMourning}>
                    <div className="mourning-container" onClick={(e) => e.stopPropagation()}>
                        <button className="mourning-close-btn" onClick={closeMourning}>&times;</button>
                        {/* Placeholder for Mourning Image - User to replace src */}
                        <img
                            src="/images/mourning.png"
                            alt="Mourning"
                            className="mourning-img"
                        />
                        <div className="mourning-footer-text">
                            เข้าสู่เว็บไซต์
                            <button className="enter-site-btn" onClick={closeMourning}>Enter Site</button>
                        </div>
                    </div>
                </div>
            )}

            {/* ==================== Hero Section (Split Layout) ==================== */}
            <section className="hero-section">
                <div className="hero-container">
                    {/* Left Side: Content */}
                    <div className="hero-left">
                        <div className="hero-badges">
                            <span className="hero-badge-pill">Thai Herb Centers</span>
                        </div>

                        <h1 className="hero-main-title">
                            วิสาหกิจชุมชน<br />
                            <span className="hero-sub-title">ไทย เฮิร์บ เซ็นเตอร์</span>
                        </h1>

                        <p className="hero-tagline">THAI HERB CENTERS</p>

                        <div className="hero-left-bottom">
                            {/* Product Showcase Image Group */}
                            {/* Removed Product Showcase and Box Placeholder from here */}
                        </div>
                    </div>

                    {/* Right Side: Sliding Image Grid (2 Rows) */}
                    <div className="hero-right">
                        <div className="sliding-grid-container">
                            {/* Row 1: Sliding Left (Images 1-4) */}
                            <div className="sliding-row row-top">
                                <div className="sliding-track track-left">
                                    {/* Set 1 */}
                                    <div className="grid-item item-1"></div>
                                    <div className="grid-item item-2"></div>
                                    <div className="grid-item item-3"></div>
                                    <div className="grid-item item-4"></div>
                                    {/* Set 2 (Duplicate) */}
                                    <div className="grid-item item-1"></div>
                                    <div className="grid-item item-2"></div>
                                    <div className="grid-item item-3"></div>
                                    <div className="grid-item item-4"></div>
                                </div>
                            </div>

                            {/* Row 2: Sliding Right (Images 5-8) */}
                            <div className="sliding-row row-bottom">
                                <div className="sliding-track track-right">
                                    {/* Set 1 */}
                                    <div className="grid-item item-5"></div>
                                    <div className="grid-item item-6"></div>
                                    <div className="grid-item item-7"></div>
                                    <div className="grid-item item-8"></div>
                                    {/* Set 2 (Duplicate) */}
                                    <div className="grid-item item-5"></div>
                                    <div className="grid-item item-6"></div>
                                    <div className="grid-item item-7"></div>
                                    <div className="grid-item item-8"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== OEM Banner ==================== */}
            <section className="oem-banner-strip">
                {/* Desktop View */}
                <div className="oem-desktop-only">
                    <div className="oem-image-container">
                        <img
                            src="/images/hero-products.png"
                            alt="Thai Herb Products"
                            className="hero-products-img-moved"
                        />
                    </div>
                    <div className="oem-content">
                        <span className="oem-label">OEM</span>
                        <span className="oem-message">
                            เริ่มต้น <strong>1,000 บาท</strong> ก็สามารถเป็นเจ้าของแบรนด์สินค้าสมุนไพรได้ง่ายๆ
                        </span>
                    </div>
                </div>

                {/* Mobile View */}
                <div className="oem-mobile-only">
                    <img src="/images/alloem.png" alt="OEM Services Mobile" className="oem-mobile-img" />
                </div>
            </section>

            {/* ==================== New Year 2026 Banner ==================== */}
            <section className="newyear-banner">
                <picture>
                    {/* รูปสำหรับมือถือ (หน้าจอ ≤768px) */}
                    <source
                        media="(max-width: 768px)"
                        srcSet="/images/newyear2026-mobile.png"
                    />
                    {/* รูปสำหรับ Desktop */}
                    <img
                        src="/images/newyear2026.png"
                        alt="Happy New Year 2026"
                        className="newyear-banner-img"
                    />
                </picture>
            </section>

            {/* ==================== Contact Footer Strip ==================== */}
            <section className="contact-footer-strip">
                <div className="scroll-internal-container">
                    <div className="scroll-track">
                        {/* Set 1 */}
                        <div className="contact-group">
                            <div className="contact-item">
                                <span className="contact-label">ติดต่อสั่งซื้อ</span>
                                <span className="contact-number">📞 086-899-8058</span>
                                <span className="contact-time">(เวลาทำการ 10.00-19.00น.)</span>
                            </div>
                            <span className="separator">•</span>
                            <div className="contact-item">
                                <span className="contact-label">ติดต่อสั่งซื้อ</span>
                                <span className="contact-number">📞 086-899-8058</span>
                                <span className="contact-time">(เวลาทำการ 10.00-19.00น.)</span>
                            </div>
                            <span className="separator">•</span>
                            <div className="contact-item">
                                <span className="contact-label">ติดต่อสั่งซื้อ</span>
                                <span className="contact-number">📞 086-899-8058</span>
                                <span className="contact-time">(เวลาทำการ 10.00-19.00น.)</span>
                            </div>
                            <span className="separator">•</span>
                        </div>
                        {/* Set 2 (Duplicate) */}
                        <div className="contact-group">
                            <div className="contact-item">
                                <span className="contact-label">ติดต่อสั่งซื้อ</span>
                                <span className="contact-number">📞 086-899-8058</span>
                                <span className="contact-time">(เวลาทำการ 10.00-19.00น.)</span>
                            </div>
                            <span className="separator">•</span>
                            <div className="contact-item">
                                <span className="contact-label">ติดต่อสั่งซื้อ</span>
                                <span className="contact-number">📞 086-899-8058</span>
                                <span className="contact-time">(เวลาทำการ 10.00-19.00น.)</span>
                            </div>
                            <span className="separator">•</span>
                            <div className="contact-item">
                                <span className="contact-label">ติดต่อสั่งซื้อ</span>
                                <span className="contact-number">📞 086-899-8058</span>
                                <span className="contact-time">(เวลาทำการ 10.00-19.00น.)</span>
                            </div>
                            <span className="separator">•</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== Welcome Bottom Strip ==================== */}
            <section className="welcome-strip welcome-strip-customer">
                <div className="scroll-internal-container">
                    <div className="scroll-track">
                        {/* Set 1 */}
                        <div className="welcome-text">
                            ยินดีต้อนรับลูกค้าทุกท่าน <span className="smile-icon">😊</span> ที่สนับสนุนเรา
                        </div>
                        {/* Set 2 */}
                        <div className="welcome-text">
                            ยินดีต้อนรับลูกค้าทุกท่าน <span className="smile-icon">😊</span> ที่สนับสนุนเรา
                        </div>
                        {/* Set 3 */}
                        <div className="welcome-text">
                            ยินดีต้อนรับลูกค้าทุกท่าน <span className="smile-icon">😊</span> ที่สนับสนุนเรา
                        </div>
                        {/* Set 4 */}
                        <div className="welcome-text">
                            ยินดีต้อนรับลูกค้าทุกท่าน <span className="smile-icon">😊</span> ที่สนับสนุนเรา
                        </div>
                        {/* Set 5 */}
                        <div className="welcome-text">
                            ยินดีต้อนรับลูกค้าทุกท่าน <span className="smile-icon">😊</span> ที่สนับสนุนเรา
                        </div>
                        {/* Set 6 */}
                        <div className="welcome-text">
                            ยินดีต้อนรับลูกค้าทุกท่าน <span className="smile-icon">😊</span> ที่สนับสนุนเรา
                        </div>
                        {/* Set 7 */}
                        <div className="welcome-text">
                            ยินดีต้อนรับลูกค้าทุกท่าน <span className="smile-icon">😊</span> ที่สนับสนุนเรา
                        </div>
                        {/* Set 8 */}
                        <div className="welcome-text">
                            ยินดีต้อนรับลูกค้าทุกท่าน <span className="smile-icon">😊</span> ที่สนับสนุนเรา
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== Herb Knowledge Section ==================== */}
            <section className="herb-knowledge">
                <div className="knowledge-container">
                    <div className="knowledge-content">
                        <span className="knowledge-tag">ไทย เฮิร์บ เซ็นเตอร์/</span>
                        <h2 className="knowledge-title">
                            " พัฒนาองค์ความรู้ <br />
                            เชิดชูสมุนไพรไทย <br />
                            ใส่ใจบริการมวลชน <br />
                            ก้าวสู่สากลอย่างยั่งยืน "
                        </h2>
                        <p className="knowledge-subtitle">ธวัช จรุงพิรวงศ์</p>
                        <p className="knowledge-desc">
                            ประธานวิสาหกิจชุมชนไทย เฮิร์บ เซ็นเตอร์ <br />
                            ที่ปรึกษาสถาบันการแพทย์แผนไทย <br />
                            กรรมการผลักดันสมุนไพรไทยไปสู่ตลาดโลก
                        </p>
                    </div>
                    <div className="knowledge-image">
                        {/* ใส่รูปสมุนไพร */}
                        <img src="/images/ceo_award.png" alt="CEO Award" className="knowledge-image-img" />
                    </div>
                </div>
            </section>

            {/* ==================== About & Standards Split Section ==================== */}
            <section className="about-standards-split">
                <div className="split-container">
                    {/* Left Side: About */}
                    <div className="split-left">
                        <div className="about-content">
                            <h2 className="about-title">
                                มาตรฐานโรงงาน ระดับสากล
                            </h2>
                            <p className="about-desc">
                                เรามุ่งมั่นพัฒนากระบวนการผลิตด้วยวิธีการที่สะอาด ปลอดภัย และได้มาตรฐานสากล เพื่อส่งมอบผลิตภัณฑ์สมุนไพรคุณภาพสูงให้กับผู้บริโภค
                            </p>
                        </div>
                    </div>

                    {/* Right Side: Standards Slider */}
                    <div className="split-right">
                        <div className="standards-slider-wrapper">
                            <Swiper
                                modules={[Autoplay]}
                                spaceBetween={25}
                                slidesPerView="auto"
                                loop={true}
                                speed={4000}
                                autoplay={{
                                    delay: 0,
                                    disableOnInteraction: false,
                                    pauseOnMouseEnter: true
                                }}
                                className="standards-swiper"
                            >
                                {standards.map((item) => (
                                    <SwiperSlide key={item.id} style={{ width: 'auto' }}>
                                        <div className="standard-item">
                                            <img src={item.image} alt={item.title} />
                                            <div className="standard-info">
                                                <h4 className="standard-title">{item.title}</h4>
                                                <p className="standard-desc">{item.desc}</p>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== Certificate Section ==================== */}
            <section className="certificate-section">
                <div className="split-container">
                    <div className="split-left">
                        <div className="certificate-header" style={{ textAlign: 'left', marginBottom: 0 }}>
                            <h2 className="about-title">
                                ใบรับรองมาตรฐาน
                            </h2>
                        </div>
                    </div>
                    <div className="split-right">
                        <div className="certificate-slider">
                            <Swiper
                                modules={[Autoplay]}
                                spaceBetween={25}
                                slidesPerView="auto"
                                loop={true}
                                speed={4000}
                                autoplay={{
                                    delay: 0,
                                    disableOnInteraction: false,
                                    pauseOnMouseEnter: true
                                }}
                                className="certificate-swiper"
                            >
                                {certificates.map((cert) => (
                                    <SwiperSlide key={cert.id} style={{ width: 'auto' }}>
                                        <div className="certificate-card">
                                            <img src={cert.image} alt={cert.name} className="certificate-img" />
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
            </section>
            {/* ==================== Herbal Inhaler Section ==================== */}
            <section
                ref={inhalerRef}
                className={`herbal-inhaler-section ${isInhalerVisible ? 'animate-visible' : ''}`}
            >
                <div className="herbal-inhaler-container">
                    <picture>
                        <source media="(max-width: 768px)" srcSet="/images/ยาดมสมุนไพร.png" />
                        <img src="/images/ยาดมสมุนไพรจอใหญ่.png" alt="Herbal Inhaler" className="herbal-inhaler-img" />
                    </picture>
                </div>
            </section>

            {/* ==================== Best Seller Section ==================== */}
            <section className="best-seller-section">
                <div className="best-seller-container">

                    {/* Hero Best Seller Banner (Separated Layers) */}
                    {products.length > 0 && (
                        <div className="best-seller-hero-wrapper">
                            {/* 1. Background Layer (Pink Strip) */}
                            <div className="pink-background-strip"></div>

                            {/* 2. Content Layer (Text + Image) */}
                            <div className="hero-content-container">
                                <div className="hero-text-side">
                                    <span className="hero-product-tag">The Best Seller</span>
                                    <h2 className="hero-product-title">{products[0].name}</h2>
                                    <p className="hero-product-desc">
                                        {products[0].description || "สุดยอดผลิตภัณฑ์ขายดีอันดับ 1 ที่ลูกค้าไว้วางใจ"}
                                    </p>
                                    <Link to={`/products`} className="hero-shop-btn">
                                        ดูรายละเอียด
                                    </Link>
                                </div>
                                <div className="hero-image-side">
                                    <img src="/images/products/hero-turmeric-special.png" alt={products[0].name} className="hero-product-img-large" />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Small Product Grid (Pill Style) */}
                    <div className="best-seller-grid-small">
                        {products.slice(1, 5).map((product) => (
                            <Link to={`/products`} key={product.id} className="small-product-card">
                                <div className="small-card-media">
                                    <div className="small-card-circle"></div>
                                    <img src={product.icon} alt={product.name} className="small-product-img" />
                                </div>
                                <div className="small-card-info">
                                    <h4 className="small-product-name">{product.name}</h4>
                                    <p className="small-product-category">{product.category}</p>
                                    <span className="small-shop-btn">ดูรายละเอียด</span>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="view-more-container">
                        <Link to="/products" className="view-more-btn">
                            ดูสินค้าทั้งหมด <span className="arrow-icon">→</span>
                        </Link>
                    </div>
                </div>
            </section>


            {/* ==================== Service Welcome Strip ==================== */}
            {/* ==================== Service Welcome Strip ==================== */}
            <section className="welcome-strip">
                <div className="scroll-internal-container">
                    <div className="scroll-track">
                        {/* Repeat text for scrolling effect */}
                        <div className="welcome-text">
                            บริการของเรา  รับทำ OEM , จำหน่าย , ขึ้นทะเบียน
                        </div>
                        <div className="welcome-text">
                            บริการของเรา  รับทำ OEM , จำหน่าย , ขึ้นทะเบียน
                        </div>
                        <div className="welcome-text">
                            บริการของเรา  รับทำ OEM , จำหน่าย , ขึ้นทะเบียน
                        </div>
                        <div className="welcome-text">
                            บริการของเรา  รับทำ OEM , จำหน่าย , ขึ้นทะเบียน
                        </div>
                        <div className="welcome-text">
                            บริการของเรา  รับทำ OEM , จำหน่าย , ขึ้นทะเบียน
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== OEM Page Image Section ==================== */}
            <section className="oem-page-image-section">
                <div className="oem-page-container">
                    <img src="/images/oempage.png" alt="OEM Services 1" className="oem-full-image" />
                    <img src="/images/OEMpage1.png" alt="OEM Services 2" className="oem-full-image" />
                    <img src="/images/OEMpage2.png" alt="OEM Services 3" className="oem-full-image" />
                </div>
            </section>

        </div>
    );
};

export default Home;
