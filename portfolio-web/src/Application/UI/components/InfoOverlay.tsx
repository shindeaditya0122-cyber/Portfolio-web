import React, { useEffect, useRef, useState } from 'react';
import FreeCamToggle from './FreeCamToggle';
import MuteToggle from './MuteToggle';

interface InfoOverlayProps {
    visible: boolean;
    onOpenModal?: (tab: string) => void;
}

const NAME_TEXT = 'Aditya Shinde';
const TITLE_TEXT = 'Frontend Developer';
const INTRO_TEXT =
    'Motivated Frontend Developer skilled in React.js, JavaScript, HTML5, and CSS3. Building responsive, interactive, and user-friendly web applications.';
const MULTIPLIER = 1;

const InfoOverlay: React.FC<InfoOverlayProps> = ({ visible, onOpenModal }) => {
    const visRef = useRef(visible);
    const [nameText, setNameText] = useState('');
    const [titleText, setTitleText] = useState('');
    const [introText, setIntroText] = useState('');
    const [time, setTime] = useState(new Date().toLocaleTimeString());
    const timeRef = useRef(time);
    const [timeText, setTimeText] = useState('');
    const [textDone, setTextDone] = useState(false);
    const [volumeVisible, setVolumeVisible] = useState(false);
    const [freeCamVisible, setFreeCamVisible] = useState(false);

    const typeText = (
        i: number,
        curText: string,
        text: string,
        setText: React.Dispatch<React.SetStateAction<string>>,
        callback: () => void,
        refOverride?: React.MutableRefObject<string>,
        speedMultiplier: number = 1
    ) => {
        if (refOverride) {
            text = refOverride.current;
        }
        if (i < text.length) {
            setTimeout(() => {
                if (visRef.current === true)
                    window.postMessage(
                        { type: 'keydown', key: `_AUTO_${text[i]}` },
                        '*'
                    );

                setText(curText + text[i]);
                typeText(
                    i + 1,
                    curText + text[i],
                    text,
                    setText,
                    callback,
                    refOverride,
                    speedMultiplier
                );
            }, (Math.random() * 50 + 50 * MULTIPLIER) * speedMultiplier);
        } else {
            callback();
        }
    };

    useEffect(() => {
        if (visible && nameText == '') {
            setTimeout(() => {
                typeText(0, '', NAME_TEXT, setNameText, () => {
                    typeText(0, '', TITLE_TEXT, setTitleText, () => {
                        typeText(
                            0,
                            '',
                            INTRO_TEXT,
                            setIntroText,
                            () => {
                                typeText(
                                    0,
                                    '',
                                    time,
                                    setTimeText,
                                    () => {
                                        setTextDone(true);
                                    },
                                    timeRef
                                );
                            },
                            undefined,
                            0.35
                        );
                    });
                });
            }, 400);
        }
        visRef.current = visible;
    }, [visible]);

    useEffect(() => {
        if (textDone) {
            setTimeout(() => {
                setVolumeVisible(true);
                setTimeout(() => {
                    setFreeCamVisible(true);
                }, 250);
            }, 250);
        }
    }, [textDone]);

    useEffect(() => {
        window.postMessage({ type: 'keydown', key: `_AUTO_` }, '*');
    }, [freeCamVisible, volumeVisible]);

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        timeRef.current = time;
        textDone && setTimeText(time);
    }, [time]);

    return (
        <div style={styles.wrapper}>
            {nameText !== '' && (
                <div style={styles.container}>
                    <p>{nameText}</p>
                </div>
            )}
            {titleText !== '' && (
                <div style={styles.container}>
                    <p>{titleText}</p>
                </div>
            )}
            {introText !== '' && (
                <div style={styles.introContainer}>
                    <p style={styles.introText}>{introText}</p>
                </div>
            )}
            {timeText !== '' && (
                <div style={styles.lastRow}>
                    <div
                        style={Object.assign(
                            {},
                            styles.container,
                            styles.lastRowChild
                        )}
                    >
                        <p>{timeText}</p>
                    </div>
                    {volumeVisible && (
                        <div style={styles.lastRowChild}>
                            <MuteToggle />
                        </div>
                    )}
                    {freeCamVisible && (
                        <div style={styles.lastRowChild}>
                            <FreeCamToggle />
                        </div>
                    )}
                </div>
            )}
            {textDone && (
                <div style={styles.actionRow} id="prevent-click">
                    <button
                        style={styles.actionBtnPrimary}
                        onClick={() => onOpenModal && onOpenModal('about')}
                        id="prevent-click"
                    >
                        👤 Full Intro &amp; Bio
                    </button>
                    <button
                        style={styles.actionBtn}
                        onClick={() => onOpenModal && onOpenModal('projects')}
                        id="prevent-click"
                    >
                        🚀 Projects
                    </button>
                    <button
                        style={styles.actionBtn}
                        onClick={() => onOpenModal && onOpenModal('skills')}
                        id="prevent-click"
                    >
                        ⚡ Skills
                    </button>
                    <button
                        style={styles.actionBtn}
                        onClick={() => onOpenModal && onOpenModal('education')}
                        id="prevent-click"
                    >
                        🎓 Education
                    </button>
                    <a
                        style={styles.actionBtn}
                        href="./Aditya_Shinde_Resume.pdf"
                        download="Aditya_Shinde_Resume.pdf"
                        id="prevent-click"
                    >
                        📄 Resume
                    </a>
                    <button
                        style={styles.actionBtn}
                        onClick={() => onOpenModal && onOpenModal('contact')}
                        id="prevent-click"
                    >
                        ✉️ Contact
                    </button>
                </div>
            )}
        </div>
    );
};

const styles: StyleSheetCSS = {
    actionRow: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 4,
        marginTop: 6,
        maxWidth: 380,
    },
    actionBtn: {
        background: '#000000',
        color: '#ffffff',
        border: '1px solid #ffffff',
        padding: '5px 10px',
        fontSize: 11,
        fontFamily: 'monospace',
        cursor: 'pointer',
        textDecoration: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        boxSizing: 'border-box',
    },
    actionBtnPrimary: {
        background: '#000000',
        color: '#ffffff',
        border: '1px solid #ffffff',
        fontWeight: 'bold',
        padding: '5px 10px',
        fontSize: 11,
        fontFamily: 'monospace',
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        boxSizing: 'border-box',
    },
    container: {
        background: 'black',
        padding: 4,
        paddingLeft: 16,
        paddingRight: 16,
        textAlign: 'center',
        display: 'flex',
        marginBottom: 4,
        boxSizing: 'border-box',
    },
    introContainer: {
        background: 'black',
        padding: '6px 16px',
        textAlign: 'left',
        display: 'flex',
        marginBottom: 4,
        boxSizing: 'border-box',
        maxWidth: 380,
    },
    introText: {
        fontSize: 13,
        lineHeight: '1.4',
    },
    wrapper: {
        position: 'absolute',
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
    },
    blinkingContainer: {
        // width: 100,
        // height: 100,
        marginLeft: 8,
        paddingBottom: 2,
        paddingRight: 4,
    },
    lastRow: {
        display: 'flex',
        flexDirection: 'row',
    },
    lastRowChild: {
        marginRight: 4,
    },
};

export default InfoOverlay;
