import { useState, useEffect } from 'react';
import './Preloader.css';

const GREETINGS = [
  { word: 'Hello', lang: 'English', code: 'EN' },
  { word: 'Bonjour', lang: 'French', code: 'FR' },
  { word: 'Hola', lang: 'Spanish', code: 'ES' },
  { word: 'مرحبا', lang: 'Arabic', code: 'AR' },
  { word: 'Ciao', lang: 'Italian', code: 'IT' },
  { word: 'こんにちは', lang: 'Japanese', code: 'JA' },
  { word: 'Hallo', lang: 'German', code: 'DE' },
  { word: '안녕하세요', lang: 'Korean', code: 'KO' },
  { word: 'Olá', lang: 'Portuguese', code: 'PT' },
  { word: 'Привет', lang: 'Russian', code: 'RU' },
  // { word: '你好',         lang: 'Chinese',    code: 'ZH' },
  // { word: 'Merhaba',     lang: 'Turkish',    code: 'TR' },
  // { word: 'नमस्ते',      lang: 'Hindi',      code: 'HI' },
  // { word: 'Hej',         lang: 'Swedish',    code: 'SV' },
  // { word: 'Γεια σου',    lang: 'Greek',      code: 'EL' },
  // { word: 'Xin chào',    lang: 'Vietnamese', code: 'VI' },
  // { word: 'Sawubona',    lang: 'Zulu',       code: 'ZU' },
  // { word: 'Dzień dobry', lang: 'Polish',     code: 'PL' },
  // { word: 'Hallå',       lang: 'Norwegian',  code: 'NO' },
  // { word: 'Shalom',      lang: 'Hebrew',     code: 'HE' },
];

const STEP_DURATION = 180;
const EXIT_DELAY = 600;

export default function Preloader({ onDone }) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState('enter');
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (index < GREETINGS.length - 1) {
      const t = setTimeout(() => {
        setPhase('exit');
        setTimeout(() => {
          setIndex(i => i + 1);
          setPhase('enter');
        }, STEP_DURATION / 2);
      }, STEP_DURATION);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setLeaving(true);
        setTimeout(onDone, 800);
      }, EXIT_DELAY);
      return () => clearTimeout(t);
    }
  }, [index, onDone]);

  const current = GREETINGS[index];
  const progress = ((index + 1) / GREETINGS.length) * 100;
  const accentColors = ['#FACC15', '#FF006E', '#3AEE1E', '#00F5FF', '#8750F7'];
  const accent = accentColors[index % accentColors.length];

  return (
    <div className={`preloader-overlay${leaving ? ' preloader-leaving' : ''}`}>
      <div className="preloader-grid" />

      {/* <span className="preloader-corner preloader-corner--tl" style={{ borderColor: accent }} />
      <span className="preloader-corner preloader-corner--tr" style={{ borderColor: accent }} />
      <span className="preloader-corner preloader-corner--bl" style={{ borderColor: accent }} />
      <span className="preloader-corner preloader-corner--br" style={{ borderColor: accent }} /> */}

      {/* <div className="preloader-lang-code" style={{ background: accent }}>
        {current.code}
      </div> */}

      <div className="preloader-center">
        <p className={`preloader-greeting preloader-greeting--${phase}`} key={index}>
          {current.word}
        </p>
        <p className="preloader-lang-name">{current.lang}</p>
      </div>

      {/* <div className="preloader-progress-track">
        <div
          className="preloader-progress-fill"
          style={{ width: `${progress}%`, background: accent }}
        />
      </div> */}

      {/* <div className="preloader-counter">
        <span style={{ color: accent }}>{String(index + 1).padStart(2, '0')}</span>
        <span className="preloader-counter-sep"> / </span>
        <span>{String(GREETINGS.length).padStart(2, '0')}</span>
      </div> */}
    </div>
  );
}
