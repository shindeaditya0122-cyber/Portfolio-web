import React, { useState, useEffect } from 'react';

interface PortfolioModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialTab?: string;
}

const PortfolioModal: React.FC<PortfolioModalProps> = ({
    isOpen,
    onClose,
    initialTab = 'about',
}) => {
    const [activeTab, setActiveTab] = useState<string>(initialTab);

    useEffect(() => {
        if (initialTab) {
            setActiveTab(initialTab);
        }
    }, [initialTab]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            id="portfolio-modal"
            className="portfolio-modal-wrapper"
            style={modalStyles.backdrop}
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    onClose();
                }
            }}
        >
            <div style={modalStyles.container} id="prevent-click">
                {/* Header with Title and Close Button */}
                <div style={modalStyles.header}>
                    <div style={modalStyles.headerLeft}>
                        <div style={modalStyles.statusDot} />
                        <span style={modalStyles.headerTitle}>
                            ADITYA SHINDE &bull; PORTFOLIO &amp; INTRODUCTION
                        </span>
                    </div>
                    <button
                        style={modalStyles.closeButton}
                        onClick={onClose}
                        title="Close (Esc)"
                    >
                        &times;
                    </button>
                </div>

                {/* Profile Banner */}
                <div style={modalStyles.profileBanner}>
                    <img
                        src="./images/aditya-profile.png"
                        alt="Aditya Shinde"
                        style={modalStyles.avatar}
                    />
                    <div style={modalStyles.bannerInfo}>
                        <div style={modalStyles.nameRow}>
                            <h1 style={modalStyles.nameText}>Aditya Sominath Shinde</h1>
                            <span style={modalStyles.badgeAvailable}>Available for Hire</span>
                        </div>
                        <p style={modalStyles.roleText}>
                            Frontend Developer &bull; React.js &bull; JavaScript &bull; HTML5/CSS3
                        </p>
                        <div style={modalStyles.quickContactRow}>
                            <a
                                href="mailto:shindeaditya0122@gmail.com"
                                style={modalStyles.contactPill}
                            >
                                ✉️ shindeaditya0122@gmail.com
                            </a>
                            <a
                                href="tel:+917350730965"
                                style={modalStyles.contactPill}
                            >
                                📞 +91 7350730965
                            </a>
                            <a
                                href="https://linkedin.com/in/aditya-shinde-072b463a2"
                                target="_blank"
                                rel="noreferrer"
                                style={modalStyles.contactPill}
                            >
                                🔗 LinkedIn
                            </a>
                            <a
                                href="./Aditya_Shinde_Resume.pdf"
                                download="Aditya_Shinde_Resume.pdf"
                                style={Object.assign({}, modalStyles.contactPill, modalStyles.resumePill)}
                            >
                                📥 Download Resume
                            </a>
                        </div>
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div style={modalStyles.navTabs}>
                    <button
                        style={Object.assign(
                            {},
                            modalStyles.tabButton,
                            activeTab === 'about' ? modalStyles.tabButtonActive : {}
                        )}
                        onClick={() => setActiveTab('about')}
                    >
                        📝 Total Introduction
                    </button>
                    <button
                        style={Object.assign(
                            {},
                            modalStyles.tabButton,
                            activeTab === 'skills' ? modalStyles.tabButtonActive : {}
                        )}
                        onClick={() => setActiveTab('skills')}
                    >
                        ⚡ Technical Skills
                    </button>
                    <button
                        style={Object.assign(
                            {},
                            modalStyles.tabButton,
                            activeTab === 'projects' ? modalStyles.tabButtonActive : {}
                        )}
                        onClick={() => setActiveTab('projects')}
                    >
                        🚀 Featured Projects
                    </button>
                    <button
                        style={Object.assign(
                            {},
                            modalStyles.tabButton,
                            activeTab === 'education' ? modalStyles.tabButtonActive : {}
                        )}
                        onClick={() => setActiveTab('education')}
                    >
                        🎓 Education &amp; Experience
                    </button>
                    <button
                        style={Object.assign(
                            {},
                            modalStyles.tabButton,
                            activeTab === 'contact' ? modalStyles.tabButtonActive : {}
                        )}
                        onClick={() => setActiveTab('contact')}
                    >
                        📬 Contact &amp; Connect
                    </button>
                </div>

                {/* Content Area */}
                <div style={modalStyles.contentArea}>
                    {/* TAB 1: TOTAL INTRODUCTION */}
                    {activeTab === 'about' && (
                        <div>
                            <div style={modalStyles.sectionCard}>
                                <h2 style={modalStyles.sectionHeading}>🌟 Professional Summary</h2>
                                <p style={modalStyles.paragraph}>
                                    I am a motivated and detail-oriented <b>Frontend Developer</b> with hands-on experience in <b>HTML5, CSS3, JavaScript (ES6+), React.js, and Bootstrap</b>. Skilled in building responsive, user-friendly, and interactive web applications using reusable components and modern development practices.
                                </p>
                                <p style={modalStyles.paragraph}>
                                    I possess a strong understanding of <b>JavaScript fundamentals, React component architecture, React Hooks, React Router, DOM manipulation, responsive web design, and RESTful API integration</b>. I take pride in translating visual concepts into pixel-perfect, accessible, and high-performance user interfaces that work seamlessly across desktop, tablet, and mobile browsers.
                                </p>
                                <p style={modalStyles.paragraph}>
                                    As a quick learner with strong problem-solving and teamwork skills, I am actively seeking an opportunity to contribute to real-world projects and grow as a professional Frontend Developer.
                                </p>
                            </div>

                            <div style={modalStyles.gridTwoCol}>
                                <div style={modalStyles.infoBox}>
                                    <h3 style={modalStyles.subHeading}>📍 Personal Details</h3>
                                    <ul style={modalStyles.bulletList}>
                                        <li><b>Full Name:</b> Aditya Sominath Shinde</li>
                                        <li><b>Current Location:</b> Pune, Maharashtra, India</li>
                                        <li><b>Permanent Address:</b> Ashti, Beed, Maharashtra 414203</li>
                                        <li><b>Email:</b> shindeaditya0122@gmail.com</li>
                                        <li><b>Phone:</b> +91 7350730965</li>
                                        <li><b>Languages:</b> Marathi, Hindi, English</li>
                                    </ul>
                                </div>
                                <div style={modalStyles.infoBox}>
                                    <h3 style={modalStyles.subHeading}>🎯 Core Competencies</h3>
                                    <ul style={modalStyles.bulletList}>
                                        <li>Single Page Application (SPA) development with React.js</li>
                                        <li>Reusable &amp; modular component design</li>
                                        <li>Responsive &amp; Mobile-First web development</li>
                                        <li>State management using React Hooks (useState, useEffect, custom hooks)</li>
                                        <li>RESTful API integration &amp; dynamic data rendering</li>
                                        <li>Interactive 3D &amp; modern UI integration</li>
                                    </ul>
                                </div>
                            </div>

                            <div style={modalStyles.ctaCard}>
                                <div>
                                    <h3 style={{ color: '#ffffff', marginBottom: 4, fontSize: 16 }}>
                                        Looking for a skilled Frontend Developer?
                                    </h3>
                                    <p style={{ color: '#ffffff', fontSize: 13 }}>
                                        Let's build something exceptional together! Download my resume or reach out directly.
                                    </p>
                                </div>
                                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                                    <a
                                        href="./Aditya_Shinde_Resume.pdf"
                                        download="Aditya_Shinde_Resume.pdf"
                                        style={modalStyles.btnPrimary}
                                    >
                                        📥 Download Resume PDF
                                    </a>
                                    <button
                                        onClick={() => setActiveTab('contact')}
                                        style={modalStyles.btnSecondary}
                                    >
                                        ✉️ Contact Aditya
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 2: TECHNICAL SKILLS */}
                    {activeTab === 'skills' && (
                        <div>
                            <div style={modalStyles.sectionCard}>
                                <h2 style={modalStyles.sectionHeading}>💻 Technical Proficiencies</h2>
                                <p style={modalStyles.paragraph}>
                                    Here is a breakdown of the languages, frameworks, libraries, databases, and tools I use to create modern web applications:
                                </p>

                                <div style={{ marginTop: 16 }}>
                                    <h3 style={modalStyles.skillsCategoryTitle}>🎨 Frontend Development</h3>
                                    <div style={modalStyles.tagContainer}>
                                        <span style={modalStyles.skillTag}>React.js</span>
                                        <span style={modalStyles.skillTag}>JavaScript (ES6+)</span>
                                        <span style={modalStyles.skillTag}>HTML5</span>
                                        <span style={modalStyles.skillTag}>CSS3</span>
                                        <span style={modalStyles.skillTag}>React Hooks</span>
                                        <span style={modalStyles.skillTag}>React Router</span>
                                        <span style={modalStyles.skillTag}>Bootstrap</span>
                                        <span style={modalStyles.skillTag}>Responsive Web Design</span>
                                        <span style={modalStyles.skillTag}>DOM Manipulation</span>
                                        <span style={modalStyles.skillTag}>Flexbox &amp; CSS Grid</span>
                                    </div>
                                </div>

                                <div style={{ marginTop: 20 }}>
                                    <h3 style={modalStyles.skillsCategoryTitle}>🗄️ Database &amp; Data Handling</h3>
                                    <div style={modalStyles.tagContainer}>
                                        <span style={Object.assign({}, modalStyles.skillTag, modalStyles.skillTagCyan)}>
                                            SQL (Basic Knowledge)
                                        </span>
                                        <span style={Object.assign({}, modalStyles.skillTag, modalStyles.skillTagCyan)}>
                                            JSON &amp; RESTful APIs
                                        </span>
                                        <span style={Object.assign({}, modalStyles.skillTag, modalStyles.skillTagCyan)}>
                                            Local / Session Storage
                                        </span>
                                    </div>
                                </div>

                                <div style={{ marginTop: 20 }}>
                                    <h3 style={modalStyles.skillsCategoryTitle}>🛠️ Tools &amp; Build Ecosystem</h3>
                                    <div style={modalStyles.tagContainer}>
                                        <span style={modalStyles.skillTag}>Git</span>
                                        <span style={modalStyles.skillTag}>GitHub</span>
                                        <span style={modalStyles.skillTag}>Visual Studio Code</span>
                                        <span style={modalStyles.skillTag}>Webpack</span>
                                        <span style={modalStyles.skillTag}>Babel</span>
                                        <span style={modalStyles.skillTag}>npm / Node.js</span>
                                    </div>
                                </div>

                                <div style={{ marginTop: 20 }}>
                                    <h3 style={modalStyles.skillsCategoryTitle}>🤝 Professional &amp; Soft Skills</h3>
                                    <div style={modalStyles.tagContainer}>
                                        <span style={Object.assign({}, modalStyles.skillTag, modalStyles.skillTagGreen)}>
                                            Quick Learner
                                        </span>
                                        <span style={Object.assign({}, modalStyles.skillTag, modalStyles.skillTagGreen)}>
                                            Problem Solving
                                        </span>
                                        <span style={Object.assign({}, modalStyles.skillTag, modalStyles.skillTagGreen)}>
                                            Team Collaboration
                                        </span>
                                        <span style={Object.assign({}, modalStyles.skillTag, modalStyles.skillTagGreen)}>
                                            Attention to Detail
                                        </span>
                                        <span style={Object.assign({}, modalStyles.skillTag, modalStyles.skillTagGreen)}>
                                            Effective Communication
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 3: FEATURED PROJECTS */}
                    {activeTab === 'projects' && (
                        <div>
                            {/* Project 1 */}
                            <div style={modalStyles.projectCard}>
                                <div style={modalStyles.projectHeader}>
                                    <div>
                                        <h2 style={modalStyles.projectTitle}>
                                            🛒 ShopKart – E-Commerce Web Application
                                        </h2>
                                        <span style={modalStyles.projectDuration}>Aug 2026 – Oct 2026</span>
                                    </div>
                                    <span style={modalStyles.roleBadge}>Frontend Developer</span>
                                </div>
                                <div style={modalStyles.techPills}>
                                    <span style={modalStyles.pill}>React.js</span>
                                    <span style={modalStyles.pill}>JavaScript</span>
                                    <span style={modalStyles.pill}>HTML5</span>
                                    <span style={modalStyles.pill}>CSS3</span>
                                    <span style={modalStyles.pill}>Bootstrap</span>
                                </div>
                                <p style={modalStyles.paragraph}>
                                    <b>Description:</b> Developed a modern, responsive e-commerce web application using React.js. The platform allows users to browse an extensive catalog of products, search and filter items by category, view comprehensive product specifications, and seamlessly manage their cart.
                                </p>
                                <h3 style={modalStyles.projectSubheading}>Key Features:</h3>
                                <ul style={modalStyles.bulletList}>
                                    <li>Responsive and user-friendly interface optimized for mobile and desktop screens.</li>
                                    <li>Interactive product listing with real-time search and multi-category filtering.</li>
                                    <li>Dedicated product detail view with pricing, description, and availability.</li>
                                    <li>Dynamic shopping cart: add, remove, and adjust quantities with live total price calculations.</li>
                                    <li>Wishlist functionality allowing users to bookmark favorite items for later.</li>
                                    <li>Engineered with modular, reusable React components and React Hooks for clean state management.</li>
                                </ul>
                                <p style={{ marginTop: 8, fontSize: 13, color: '#ffffff' }}>
                                    <b>Role:</b> Designed and developed the entire user interface and implemented frontend state and interaction logic.
                                </p>
                            </div>

                            {/* Project 2 */}
                            <div style={modalStyles.projectCard}>
                                <div style={modalStyles.projectHeader}>
                                    <div>
                                        <h2 style={modalStyles.projectTitle}>
                                            🩸 BloodBank Management System
                                        </h2>
                                        <span style={modalStyles.projectDuration}>May 2026 – Jul 2026</span>
                                    </div>
                                    <span style={modalStyles.roleBadge}>Frontend Developer</span>
                                </div>
                                <div style={modalStyles.techPills}>
                                    <span style={modalStyles.pill}>React.js</span>
                                    <span style={modalStyles.pill}>HTML5</span>
                                    <span style={modalStyles.pill}>CSS3</span>
                                    <span style={modalStyles.pill}>JavaScript</span>
                                    <span style={modalStyles.pill}>Bootstrap</span>
                                </div>
                                <p style={modalStyles.paragraph}>
                                    <b>Description:</b> Developed an intuitive Blood Bank Management System frontend to bridge donors, recipients, and medical centers. The portal facilitates finding blood donors by group and location, and monitoring blood stock quantities.
                                </p>
                                <h3 style={modalStyles.projectSubheading}>Key Features:</h3>
                                <ul style={modalStyles.bulletList}>
                                    <li>Secure user authentication: login and registration interfaces.</li>
                                    <li>Comprehensive Donor Registration form with client-side validation.</li>
                                    <li>Search and filter donors quickly by blood group and city.</li>
                                    <li>Real-time blood availability and stock dashboard.</li>
                                    <li>Full donor record management (view, add, update, and remove records).</li>
                                    <li>Clean, accessible, and responsive design ensuring quick access in emergencies.</li>
                                </ul>
                                <p style={{ marginTop: 8, fontSize: 13, color: '#ffffff' }}>
                                    <b>Role:</b> Designed and developed website pages, forms, tables, and interactive frontend features.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* TAB 4: EDUCATION & EXPERIENCE */}
                    {activeTab === 'education' && (
                        <div>
                            {/* Experience Section */}
                            <div style={modalStyles.sectionCard}>
                                <h2 style={modalStyles.sectionHeading}>💼 Professional Experience</h2>
                                <div style={modalStyles.timelineItem}>
                                    <div style={modalStyles.timelineHeader}>
                                        <div>
                                            <h3 style={modalStyles.timelineTitle}>
                                                Frontend Developer Intern
                                            </h3>
                                            <p style={modalStyles.timelineCompany}>YessInfotech &bull; Pune, India</p>
                                        </div>
                                        <span style={modalStyles.badgeCyan}>Internship</span>
                                    </div>
                                    <ul style={modalStyles.bulletList}>
                                        <li>Developed responsive user interface components using React.js, JavaScript, HTML5, and CSS3.</li>
                                        <li>Implemented clean, reusable frontend components adhering to web standards and design specifications.</li>
                                        <li>Participated in code reviews, bug fixes, and cross-browser testing for responsive layouts.</li>
                                    </ul>
                                </div>
                            </div>

                            {/* Education Section */}
                            <div style={modalStyles.sectionCard}>
                                <h2 style={modalStyles.sectionHeading}>🎓 Educational Background</h2>

                                {/* Degree */}
                                <div style={modalStyles.timelineItem}>
                                    <div style={modalStyles.timelineHeader}>
                                        <div>
                                            <h3 style={modalStyles.timelineTitle}>
                                                Bachelor of Computer Science (B.Sc Computer Science)
                                            </h3>
                                            <p style={modalStyles.timelineCompany}>
                                                Nalanda College of BCS &bull; BAMU University Chhatrapati Sambhajinagar
                                            </p>
                                        </div>
                                        <span style={modalStyles.timelineScore}>CGPA: 7.36 / 10</span>
                                    </div>
                                    <p style={{ color: '#ffffff', fontSize: 12 }}>
                                        Duration: Aug 2023 – Sep 2026 &bull; Location: Ashti, Beed, Maharashtra
                                    </p>
                                </div>

                                {/* HSC */}
                                <div style={modalStyles.timelineItem}>
                                    <div style={modalStyles.timelineHeader}>
                                        <div>
                                            <h3 style={modalStyles.timelineTitle}>
                                                Higher Secondary Certificate (HSC)
                                            </h3>
                                            <p style={modalStyles.timelineCompany}>
                                                Mahatma Gandhi Jr College, Karjat &bull; Savitribai Phule Pune University
                                            </p>
                                        </div>
                                        <span style={modalStyles.timelineScore}>80.81%</span>
                                    </div>
                                    <p style={{ color: '#ffffff', fontSize: 12 }}>
                                        Duration: Mar 2020 – Mar 2021 &bull; Location: Karjat, Ahilyanagar, Maharashtra
                                    </p>
                                </div>

                                {/* SSC */}
                                <div style={modalStyles.timelineItem}>
                                    <div style={modalStyles.timelineHeader}>
                                        <div>
                                            <h3 style={modalStyles.timelineTitle}>
                                                Secondary School Certificate (SSC)
                                            </h3>
                                            <p style={modalStyles.timelineCompany}>
                                                Chhatrapati Shivaji Vidyalaya, Takalshing &bull; BAMU University
                                            </p>
                                        </div>
                                        <span style={modalStyles.timelineScore}>78.00%</span>
                                    </div>
                                    <p style={{ color: '#ffffff', fontSize: 12 }}>
                                        Duration: Mar 2018 – Mar 2019 &bull; Location: Takalshing, Maharashtra
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 5: CONTACT & CONNECT */}
                    {activeTab === 'contact' && (
                        <div>
                            <div style={modalStyles.sectionCard}>
                                <h2 style={modalStyles.sectionHeading}>📬 Get In Touch With Aditya</h2>
                                <p style={modalStyles.paragraph}>
                                    I am actively seeking Frontend Developer opportunities, internships, and collaborative projects. Feel free to contact me via any of the channels below:
                                </p>

                                <div style={modalStyles.contactGrid}>
                                    <div style={modalStyles.contactCard}>
                                        <div style={modalStyles.contactIcon}>📧</div>
                                        <h3 style={modalStyles.contactLabel}>Email</h3>
                                        <a
                                            href="mailto:shindeaditya0122@gmail.com"
                                            style={modalStyles.contactLink}
                                        >
                                            shindeaditya0122@gmail.com
                                        </a>
                                        <p style={modalStyles.contactSub}>Fastest way to reach me</p>
                                    </div>

                                    <div style={modalStyles.contactCard}>
                                        <div style={modalStyles.contactIcon}>📞</div>
                                        <h3 style={modalStyles.contactLabel}>Phone / WhatsApp</h3>
                                        <a
                                            href="tel:+917350730965"
                                            style={modalStyles.contactLink}
                                        >
                                            +91 7350730965
                                        </a>
                                        <p style={modalStyles.contactSub}>Available for calls &amp; WhatsApp</p>
                                    </div>

                                    <div style={modalStyles.contactCard}>
                                        <div style={modalStyles.contactIcon}>💼</div>
                                        <h3 style={modalStyles.contactLabel}>LinkedIn</h3>
                                        <a
                                            href="https://linkedin.com/in/aditya-shinde-072b463a2"
                                            target="_blank"
                                            rel="noreferrer"
                                            style={modalStyles.contactLink}
                                        >
                                            aditya-shinde-072b463a2
                                        </a>
                                        <p style={modalStyles.contactSub}>Connect on LinkedIn</p>
                                    </div>

                                    <div style={modalStyles.contactCard}>
                                        <div style={modalStyles.contactIcon}>📍</div>
                                        <h3 style={modalStyles.contactLabel}>Location</h3>
                                        <p style={modalStyles.contactLink}>Pune, Maharashtra, India</p>
                                        <p style={modalStyles.contactSub}>Open to onsite &amp; remote roles</p>
                                    </div>
                                </div>

                                <div style={{ marginTop: 24, textAlign: 'center' }}>
                                    <a
                                        href="./Aditya_Shinde_Resume.pdf"
                                        download="Aditya_Shinde_Resume.pdf"
                                        style={Object.assign({}, modalStyles.btnPrimary, {
                                            display: 'inline-flex',
                                            padding: '12px 24px',
                                            fontSize: 15,
                                        })}
                                    >
                                        📥 Download Official Resume (PDF)
                                    </a>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div style={modalStyles.footer}>
                    <p style={{ color: '#ffffff', fontSize: 12 }}>
                        Aditya Shinde &bull; Frontend Developer &bull; Crafted with React &amp; Three.js
                    </p>
                    <button style={modalStyles.btnSecondary} onClick={onClose}>
                        Close Window
                    </button>
                </div>
            </div>
        </div>
    );
};

const modalStyles: { [key: string]: React.CSSProperties } = {
    backdrop: {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 99999,
        padding: '16px',
        boxSizing: 'border-box',
        overflowY: 'auto',
    },
    container: {
        backgroundColor: '#000000',
        border: '1px solid #ffffff',
        borderRadius: 12,
        width: '100%',
        maxWidth: 820,
        maxHeight: '92vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.95), 0 0 24px rgba(255, 255, 255, 0.12)',
        overflow: 'hidden',
        color: '#ffffff',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 20px',
        background: '#000000',
        borderBottom: '1px solid rgba(255, 255, 255, 0.25)',
    },
    headerLeft: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
    },
    statusDot: {
        width: 10,
        height: 10,
        borderRadius: '50%',
        backgroundColor: '#ffffff',
        boxShadow: '0 0 8px rgba(255, 255, 255, 0.8)',
    },
    headerTitle: {
        fontSize: 13,
        fontWeight: 'bold',
        letterSpacing: 1.5,
        color: '#ffffff',
        fontFamily: 'monospace',
    },
    closeButton: {
        background: 'none',
        border: 'none',
        color: '#ffffff',
        fontSize: 24,
        fontWeight: 'bold',
        cursor: 'pointer',
        padding: '0 8px',
        lineHeight: 1,
        transition: 'color 0.2s',
    },
    profileBanner: {
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        padding: '20px',
        background: '#000000',
        borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
        flexWrap: 'wrap',
    },
    avatar: {
        width: 88,
        height: 88,
        borderRadius: '50%',
        objectFit: 'cover',
        border: '2px solid #ffffff',
        boxShadow: '0 0 12px rgba(255, 255, 255, 0.25)',
    },
    bannerInfo: {
        flex: 1,
        minWidth: 260,
    },
    nameRow: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        flexWrap: 'wrap',
    },
    nameText: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#ffffff',
        margin: 0,
        letterSpacing: 0.5,
    },
    badgeAvailable: {
        background: '#000000',
        color: '#ffffff',
        border: '1px solid #ffffff',
        borderRadius: 16,
        padding: '2px 10px',
        fontSize: 11,
        fontWeight: 'bold',
    },
    roleText: {
        fontSize: 14,
        color: '#ffffff',
        marginTop: 4,
        marginBottom: 10,
        fontWeight: 500,
    },
    quickContactRow: {
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap',
    },
    contactPill: {
        background: '#000000',
        color: '#ffffff',
        padding: '4px 10px',
        borderRadius: 6,
        fontSize: 11,
        textDecoration: 'none',
        border: '1px solid rgba(255, 255, 255, 0.4)',
        transition: 'all 0.2s',
    },
    resumePill: {
        background: '#000000',
        color: '#ffffff',
        fontWeight: 'bold',
        border: '1px solid #ffffff',
    },
    navTabs: {
        display: 'flex',
        overflowX: 'auto',
        background: '#000000',
        borderBottom: '1px solid rgba(255, 255, 255, 0.25)',
        padding: '4px 16px 0 16px',
        gap: 4,
    },
    tabButton: {
        background: 'none',
        border: 'none',
        color: '#ffffff',
        opacity: 0.7,
        padding: '10px 16px',
        fontSize: 13,
        fontWeight: 600,
        cursor: 'pointer',
        borderBottom: '2px solid transparent',
        transition: 'all 0.2s',
        whiteSpace: 'nowrap',
    },
    tabButtonActive: {
        color: '#ffffff',
        opacity: 1,
        borderBottom: '2px solid #ffffff',
        background: '#000000',
    },
    contentArea: {
        padding: '20px',
        overflowY: 'auto',
        flex: 1,
        backgroundColor: '#000000',
        color: '#ffffff',
    },
    sectionCard: {
        background: '#000000',
        border: '1px solid rgba(255, 255, 255, 0.25)',
        borderRadius: 8,
        padding: '18px',
        marginBottom: 16,
    },
    sectionHeading: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#ffffff',
        marginBottom: 12,
        letterSpacing: 0.5,
    },
    paragraph: {
        fontSize: 14,
        lineHeight: 1.6,
        color: '#ffffff',
        marginBottom: 10,
    },
    gridTwoCol: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 16,
        marginBottom: 16,
    },
    infoBox: {
        background: '#000000',
        border: '1px solid rgba(255, 255, 255, 0.25)',
        borderRadius: 8,
        padding: '16px',
    },
    subHeading: {
        fontSize: 15,
        color: '#ffffff',
        marginBottom: 10,
        fontWeight: 600,
    },
    bulletList: {
        marginLeft: 20,
        fontSize: 13,
        lineHeight: 1.7,
        color: '#ffffff',
    },
    ctaCard: {
        background: '#000000',
        border: '1px solid rgba(255, 255, 255, 0.35)',
        borderRadius: 8,
        padding: '18px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 12,
    },
    btnPrimary: {
        background: '#000000',
        color: '#ffffff',
        fontWeight: 'bold',
        padding: '8px 18px',
        borderRadius: 6,
        border: '1px solid #ffffff',
        cursor: 'pointer',
        fontSize: 13,
        textDecoration: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
    },
    btnSecondary: {
        background: '#000000',
        color: '#ffffff',
        fontWeight: 600,
        padding: '8px 16px',
        borderRadius: 6,
        border: '1px solid rgba(255, 255, 255, 0.5)',
        cursor: 'pointer',
        fontSize: 13,
    },
    skillsCategoryTitle: {
        fontSize: 14,
        color: '#ffffff',
        marginBottom: 8,
        fontWeight: 600,
    },
    tagContainer: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8,
    },
    skillTag: {
        background: '#000000',
        color: '#ffffff',
        border: '1px solid rgba(255, 255, 255, 0.4)',
        padding: '5px 12px',
        borderRadius: 6,
        fontSize: 12,
        fontWeight: 500,
    },
    skillTagCyan: {
        background: '#000000',
        color: '#ffffff',
        borderColor: 'rgba(255, 255, 255, 0.5)',
    },
    skillTagGreen: {
        background: '#000000',
        color: '#ffffff',
        borderColor: 'rgba(255, 255, 255, 0.5)',
    },
    projectCard: {
        background: '#000000',
        border: '1px solid rgba(255, 255, 255, 0.25)',
        borderRadius: 8,
        padding: '18px',
        marginBottom: 16,
    },
    projectHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 8,
    },
    projectTitle: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#ffffff',
        margin: 0,
    },
    projectDuration: {
        fontSize: 12,
        color: '#ffffff',
        fontStyle: 'italic',
    },
    roleBadge: {
        background: '#000000',
        color: '#ffffff',
        border: '1px solid rgba(255, 255, 255, 0.5)',
        padding: '3px 10px',
        borderRadius: 12,
        fontSize: 11,
        fontWeight: 'bold',
    },
    techPills: {
        display: 'flex',
        gap: 6,
        flexWrap: 'wrap',
        marginBottom: 10,
    },
    pill: {
        background: '#000000',
        color: '#ffffff',
        border: '1px solid rgba(255, 255, 255, 0.35)',
        padding: '2px 8px',
        borderRadius: 4,
        fontSize: 11,
        fontFamily: 'monospace',
    },
    projectSubheading: {
        fontSize: 13,
        color: '#ffffff',
        marginTop: 10,
        marginBottom: 6,
    },
    timelineItem: {
        borderLeft: '2px solid #ffffff',
        paddingLeft: 14,
        marginBottom: 18,
    },
    timelineHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: 6,
        marginBottom: 4,
    },
    timelineTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#ffffff',
        margin: 0,
    },
    timelineCompany: {
        fontSize: 13,
        color: '#ffffff',
        marginTop: 2,
    },
    timelineScore: {
        background: '#000000',
        color: '#ffffff',
        border: '1px solid rgba(255, 255, 255, 0.5)',
        padding: '2px 8px',
        borderRadius: 6,
        fontSize: 12,
        fontWeight: 'bold',
    },
    badgeCyan: {
        background: '#000000',
        color: '#ffffff',
        border: '1px solid rgba(255, 255, 255, 0.5)',
        padding: '2px 8px',
        borderRadius: 6,
        fontSize: 12,
        fontWeight: 'bold',
    },
    contactGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: 14,
        marginTop: 14,
    },
    contactCard: {
        background: '#000000',
        border: '1px solid rgba(255, 255, 255, 0.25)',
        borderRadius: 8,
        padding: '16px',
        textAlign: 'center',
    },
    contactIcon: {
        fontSize: 28,
        marginBottom: 8,
    },
    contactLabel: {
        fontSize: 14,
        color: '#ffffff',
        marginBottom: 4,
    },
    contactLink: {
        fontSize: 13,
        color: '#ffffff',
        fontWeight: 'bold',
        textDecoration: 'none',
        wordBreak: 'break-all',
    },
    contactSub: {
        fontSize: 11,
        color: '#ffffff',
        marginTop: 4,
    },
    footer: {
        padding: '12px 20px',
        background: '#000000',
        borderTop: '1px solid rgba(255, 255, 255, 0.25)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 8,
    },
};

export default PortfolioModal;
