import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import UIEventBus from '../EventBus';
import InfoOverlay from './InfoOverlay';
import PortfolioModal from './PortfolioModal';

interface InterfaceUIProps {}

const InterfaceUI: React.FC<InterfaceUIProps> = ({}) => {
    const [initLoad, setInitLoad] = useState(true);
    const [visible, setVisible] = useState(false);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalTab, setModalTab] = useState('about');
    const interfaceRef = useRef<HTMLDivElement>(null);

    const handleOpenModal = (tab: string = 'about') => {
        setModalTab(tab);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    useEffect(() => {
        UIEventBus.on('loadingScreenDone', () => {
            setLoading(false);
        });

        // find element by id and set ref
        const element = document.getElementById('ui-interactive');
        if (element) {
            // @ts-ignore
            interfaceRef.current = element;
        }

        const handleMessage = (e: MessageEvent) => {
            if (e.data && e.data.type === 'openModal') {
                handleOpenModal(e.data.tab || 'about');
            }
        };
        window.addEventListener('message', handleMessage);
        return () => window.removeEventListener('message', handleMessage);
    }, []);

    const initMouseDownHandler = () => {
        setVisible(true);
        setInitLoad(false);
    };

    useEffect(() => {
        if (!loading && initLoad) {
            document.addEventListener('mousedown', initMouseDownHandler);
            return () => {
                document.removeEventListener('mousedown', initMouseDownHandler);
            };
        }
    }, [loading, initLoad]);

    useEffect(() => {
        UIEventBus.on('enterMonitor', () => {
            setVisible(false);
            setInitLoad(false);
            if (interfaceRef.current) {
                interfaceRef.current.style.pointerEvents = 'none';
            }
        });
        UIEventBus.on('leftMonitor', () => {
            setVisible(true);
            if (interfaceRef.current) {
                interfaceRef.current.style.pointerEvents = 'auto';
            }
        });
    }, []);

    return !loading ? (
        <>
            <motion.div
                initial="hide"
                variants={vars}
                animate={visible ? 'visible' : 'hide'}
                style={styles.wrapper as any}
                className="interface-wrapper info-wrapper"
                id="prevent-click"
            >
                <InfoOverlay visible={visible} onOpenModal={handleOpenModal} />
            </motion.div>

            {/* Persistent Floating Quick Bar */}
            <div style={styles.floatingBar} id="prevent-click">
                <button
                    style={styles.floatingButton}
                    onClick={() => handleOpenModal('about')}
                    id="prevent-click"
                    title="View Aditya's Introduction, Skills, and Projects"
                >
                    <span style={{ fontSize: 16 }}>👤</span>
                    <span>Aditya Shinde &bull; Portfolio UI</span>
                </button>
            </div>

            {/* Full Portfolio & Introduction Modal */}
            <PortfolioModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                initialTab={modalTab}
            />
        </>
    ) : (
        <></>
    );
};

const vars = {
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.5,
            delay: 0.3,
            ease: 'easeOut',
        },
    },
    hide: {
        x: -32,
        opacity: 0,
        transition: {
            duration: 0.3,
            ease: 'easeOut',
        },
    },
};

interface StyleSheetCSS {
    [key: string]: React.CSSProperties;
}

const styles: StyleSheetCSS = {
    wrapper: {
        width: 380,
        maxWidth: 'calc(100vw - 32px)',
        display: 'flex',
        position: 'absolute',
        top: 64,
        left: 64,
        pointerEvents: 'auto',
        boxSizing: 'border-box',
        zIndex: 50,
    },
    floatingBar: {
        position: 'fixed',
        bottom: 24,
        right: 24,
        display: 'flex',
        gap: 8,
        zIndex: 9999,
        pointerEvents: 'auto',
    },
    floatingButton: {
        background: '#000000',
        border: '1px solid #ffffff',
        color: '#ffffff',
        padding: '10px 18px',
        borderRadius: 24,
        fontSize: 13,
        fontWeight: 'bold',
        fontFamily: 'monospace',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        boxShadow: '0 4px 20px rgba(255, 255, 255, 0.15)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        transition: 'transform 0.2s, box-shadow 0.2s',
    },
};

export default InterfaceUI;
