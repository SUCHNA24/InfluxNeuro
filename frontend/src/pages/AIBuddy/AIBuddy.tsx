import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowUp,
  ChevronDown,
  Heart,
  Image as ImageIcon,
  PhoneCall,
  Pin,
  Plus,
  Settings2,
  Share2,
  ShieldAlert,
  User,
} from 'lucide-react';
import buddyPortrait from '../../assets/synqora-ai-buddy.jpg';
import { DippyCat } from '../../components/DippyCat/DippyCat';
import type { DippyGlasses, DippyMood } from '../../components/DippyCat/DippyCat';
import './AIBuddy.css';

type ChatLanguage = 'en' | 'hi' | 'hinglish';
type BuddyMode = 'Just Listen' | 'Study' | 'Motivation' | 'Reflection' | 'Action';

type ChatMessage = {
  id: string;
  sender: 'buddy' | 'user';
  text: string;
  italic?: boolean;
  isSafety?: boolean;
};

type CompanionCharacter = {
  id: 'dippy' | 'synqora';
  category: string;
  name: string;
  modelLabel: string;
};

const CHARACTERS: CompanionCharacter[] = [
  { id: 'dippy', category: 'wisdom', name: 'Dippy', modelLabel: '5-Mode Companion' },
  { id: 'synqora', category: 'calm', name: 'InfluxNeuro', modelLabel: 'Wellness Companion' },
];

const BUDDY_MODES: BuddyMode[] = ['Just Listen', 'Study', 'Motivation', 'Reflection', 'Action'];

const MODE_DATA: Record<
  BuddyMode,
  {
    replies: Record<ChatLanguage, string[]>;
    prompts: Record<ChatLanguage, string[]>;
  }
> = {
  'Just Listen': {
    replies: {
      en: [
        "I'm right here. Take your time—what's been weighing on you most today?",
        'That sounds like a lot to carry. Do you want to share a little more about it?',
        "Thanks for telling me. I'm still listening—no rush at all.",
      ],
      hi: [
        'मैं यहीं हूँ और सुन रहा हूँ। आराम से बताइए, आज मन पर क्या भारी लग रहा है?',
        'यह काफी भारी लग सकता है। क्या आप थोड़ा और साझा करना चाहेंगे?',
        'बताने के लिए धन्यवाद। मैं सुन रहा हूँ, कोई जल्दी नहीं है।',
      ],
      hinglish: [
        'Main yahin hoon. Aaram se batao—aaj sabse zyada kya mind mein chal raha hai?',
        'Yeh kaafi heavy feel ho sakta hai. Kya thoda aur share karna chahoge?',
        'Batane ke liye thanks. Main sun raha hoon, bilkul rush mat karo.',
      ],
    },
    prompts: {
      en: ['I keep forgetting everything', 'I feel stressed today'],
      hi: ['मुझे सब कुछ भूलने जैसा लग रहा है', 'आज तनाव महसूस हो रहा है'],
      hinglish: ['Mujhe lagta hai sab bhool raha hoon', 'Aaj kaafi stress lag raha hai'],
    },
  },
  Study: {
    replies: {
      en: [
        'Does that forgetting happen while studying at home, or mostly under exam time pressure?',
        'Have you tried recalling key points without looking at notes? Would a 5-minute active recall round help?',
        'How was your sleep before your last study block or test?',
      ],
      hi: [
        'क्या यह पढ़ाई करते समय होता है, या खासकर परीक्षा के समय के दबाव में?',
        'क्या आपने बिना नोट्स देखे मुख्य बातें दोहराने (active recall) की कोशिश की है?',
        'पिछले टेस्ट या पढ़ाई से पहले आपकी नींद कैसी रही थी?',
      ],
      hinglish: [
        'Kya yeh padhte waqt hota hai ya mostly exam time pressure mein?',
        'Kya notes dekhe bina 5-minute active recall try karna chahoge?',
        'Last study block ya test se pehle sleep kaisi rahi thi?',
      ],
    },
    prompts: {
      en: ['I blank in exams', "I can't focus while studying"],
      hi: ['परीक्षा में सब भूल जाता हूँ', 'पढ़ाई में ध्यान नहीं लगता'],
      hinglish: ['Exam mein blank ho jata hoon', 'Padhte waqt focus nahi banta'],
    },
  },
  Motivation: {
    replies: {
      en: [
        'One honest step still counts. Want to try a calm 3-minute Memory Sequence round today?',
        "Progress isn't a straight line. What is one small thing you handled well this week?",
        "You don't need a perfect day—just a gentle start.",
      ],
      hi: [
        'एक छोटा ईमानदार कदम भी मायने रखता है। क्या आज 3 मिनट का अभ्यास शुरू करें?',
        'प्रगति सीधी रेखा नहीं होती। इस हफ्ते आपने कौन-सी एक छोटी चीज़ अच्छी की?',
        'परफेक्ट दिन की ज़रूरत नहीं—बस एक शांत शुरुआत काफी है।',
      ],
      hinglish: [
        'Ek chhota honest step bhi count hota hai. Aaj 3-minute warm-up try karein?',
        'Progress straight line nahi hoti. Is week kaunsa ek chhota kaam achha kiya?',
        'Perfect day zaroori nahi, bas ek gentle start kaafi hai.',
      ],
    },
    prompts: {
      en: ['I lost motivation', 'I keep breaking my routine'],
      hi: ['मेरा मन नहीं लग रहा', 'मेरी दिनचर्या टूट जाती है'],
      hinglish: ['Motivation kam lag rahi hai', 'Routine break ho jata hai'],
    },
  },
  Reflection: {
    replies: {
      en: [
        'When did you last feel steady and calm? What felt different then?',
        'What do you think might be sitting underneath that feeling right now?',
        'If a close friend told you this exact thing, what gentle advice would you offer them?',
      ],
      hi: [
        'पिछली बार आप कब शांत और स्थिर महसूस कर रहे थे? तब क्या अलग था?',
        'आपको क्या लगता है कि इस भावना के पीछे क्या वजह हो सकती है?',
        'अगर कोई करीबी दोस्त आपसे यही कहता, तो आप उसे क्या कहते?',
      ],
      hinglish: [
        'Last time kab calm aur steady feel hua tha? Tab kya alag tha?',
        'Tumhare hisaab se is feeling ke peeche kya chal raha ho sakta hai?',
        'Agar koi close friend yeh bolta, toh tum use kya gentle advice dete?',
      ],
    },
    prompts: {
      en: ['I feel low today', 'I am overthinking'],
      hi: ['आज मन थोड़ा उदास है', 'मैं बहुत ज़्यादा सोच रहा हूँ'],
      hinglish: ['Aaj thoda low feel ho raha hai', 'Bahut overthinking ho rahi hai'],
    },
  },
  Action: {
    replies: {
      en: [
        "Let's keep it tiny: 3 minutes of Memory Sequence, then a glass of water. Ready?",
        'Pick one small step: a 2-minute 4-7-8 breathing break or a quick Mind Check?',
        'Great—start with one small action right now, and skip anything that feels heavy.',
      ],
      hi: [
        'आइए छोटा रखें: 3 मिनट Memory Sequence और एक गिलास पानी। तैयार हैं?',
        'एक छोटा कदम चुनें: 2 मिनट की गहरी सांसें या Mind Check?',
        'बहुत बढ़िया—अभी एक छोटा कदम लें, और बाकी दबाव छोड़ दें।',
      ],
      hinglish: [
        'Chalo simple rakhte hain: 3 min Memory Sequence, phir ek glass paani. Ready?',
        'Ek chhota step choose karo: 2-min breathing pause ya quick Mind Check?',
        'Great—abhi ek small step lo, baaki jo heavy lage use skip kar sakte ho.',
      ],
    },
    prompts: {
      en: ['I want to do something small', 'Help me plan my evening'],
      hi: ['मैं कुछ छोटा करना चाहता हूँ', 'शाम की योजना बनाने में मदद करें'],
      hinglish: ['Kuch chhota productive karna hai', 'Evening plan karne mein help karo'],
    },
  },
};

const CRISIS_REGEX =
  /\b(suicide|kill myself|end my life|self[-\s]?harm|want to die|hurt myself|marna)\b/i;

const CRISIS_MESSAGE =
  "I'm really glad you told me. Please know you don't have to carry this alone—you deserve real, caring human support right now. Please reach out to a trusted friend, family member, or your local emergency / crisis helpline (such as 988 in the US/Canada, 112/Tele-MANAS 14416 in India, or your local emergency number). I can't continue normal chat here while you're hurting, so please connect with someone safe.";

function buildGreeting(name: string, mode: BuddyMode, lang: ChatLanguage): ChatMessage[] {
  const actionLine =
    lang === 'hi'
      ? `${name} शांत मुस्कान के साथ पास आता है (${mode} मोड)`
      : lang === 'hinglish'
        ? `${name} aaram se paas aata hai (${mode} mode)`
        : `${name} hops up, purring softly (${mode} mode)`;

  const askLine =
    lang === 'hi'
      ? 'आज आपके मन में क्या चल रहा है? आप कुछ भी साझा कर सकते हैं।'
      : lang === 'hinglish'
        ? 'Aaj kya chal raha hai? Padhai, mood, ya bas baat karni ho toh batao.'
        : "Want to talk about anything exciting or maybe something that's on your mind?";

  return [
    { id: `g1-${Date.now()}`, sender: 'buddy', text: actionLine, italic: true },
    { id: `g2-${Date.now() + 1}`, sender: 'buddy', text: askLine },
  ];
}

export function AIBuddy() {
  const navigate = useNavigate();
  const [lang, setLang] = useState<ChatLanguage>('en');
  const [mode, setMode] = useState<BuddyMode>('Just Listen');
  const [charIdx, setCharIdx] = useState(0);
  const [glasses, setGlasses] = useState<DippyGlasses>('plum');
  const [buddyMood, setBuddyMood] = useState<DippyMood>('happy');
  const [showOptions, setShowOptions] = useState(true);
  const [pinned, setPinned] = useState(false);
  const [crisisPaused, setCrisisPaused] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    buildGreeting(CHARACTERS[0].name, 'Just Listen', 'en')
  );
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sessionTime] = useState(() =>
    new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  );

  const streamRef = useRef<HTMLDivElement | null>(null);
  const replyIndexRef = useRef(0);
  const replyTimerRef = useRef<number | null>(null);
  const moodTimerRef = useRef<number | null>(null);

  const character = CHARACTERS[charIdx];

  useEffect(() => {
    if (streamRef.current) {
      streamRef.current.scrollTop = streamRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) window.clearTimeout(replyTimerRef.current);
      if (moodTimerRef.current !== null) window.clearTimeout(moodTimerRef.current);
    };
  }, []);

  const triggerHappyWave = () => {
    setBuddyMood('happy');
    if (moodTimerRef.current !== null) window.clearTimeout(moodTimerRef.current);
    moodTimerRef.current = window.setTimeout(() => setBuddyMood('idle'), 2400);
  };

  const resetWithContext = (nextCharName: string, nextMode: BuddyMode, nextLang: ChatLanguage) => {
    if (replyTimerRef.current !== null) window.clearTimeout(replyTimerRef.current);
    replyIndexRef.current = 0;
    setCrisisPaused(false);
    setIsTyping(false);
    setMessages(buildGreeting(nextCharName, nextMode, nextLang));
  };

  const handleModeChange = (nextMode: BuddyMode) => {
    setMode(nextMode);
    resetWithContext(character.name, nextMode, lang);
    triggerHappyWave();
  };

  const handleCycleLanguage = () => {
    const nextLang: ChatLanguage = lang === 'en' ? 'hinglish' : lang === 'hinglish' ? 'hi' : 'en';
    setLang(nextLang);
    resetWithContext(character.name, mode, nextLang);
  };

  const handleCycleCharacter = () => {
    const nextIdx = (charIdx + 1) % CHARACTERS.length;
    setCharIdx(nextIdx);
    resetWithContext(CHARACTERS[nextIdx].name, mode, lang);
    triggerHappyWave();
  };

  const handleCustomize = () => {
    setGlasses((prev) => (prev === 'plum' ? 'aqua' : prev === 'aqua' ? 'none' : 'plum'));
    triggerHappyWave();
  };

  const sendMessage = (rawText: string) => {
    const text = rawText.trim();
    if (!text || crisisPaused) return;

    if (replyTimerRef.current !== null) window.clearTimeout(replyTimerRef.current);

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, sender: 'user', text }]);
    setInput('');
    setIsTyping(true);
    setBuddyMood('thinking');

    const isCrisis = CRISIS_REGEX.test(text);
    const activeMode = mode;
    const activeLang = lang;

    replyTimerRef.current = window.setTimeout(() => {
      setIsTyping(false);
      if (isCrisis) {
        setCrisisPaused(true);
        setBuddyMood('idle');
        setMessages((prev) => [
          ...prev,
          { id: `safe-${Date.now()}`, sender: 'buddy', text: CRISIS_MESSAGE, isSafety: true },
        ]);
        return;
      }

      const pool = MODE_DATA[activeMode].replies[activeLang];
      const reply = pool[replyIndexRef.current % pool.length];
      replyIndexRef.current += 1;

      setBuddyMood('happy');
      setMessages((prev) => [...prev, { id: `b-${Date.now()}`, sender: 'buddy', text: reply }]);

      if (moodTimerRef.current !== null) window.clearTimeout(moodTimerRef.current);
      moodTimerRef.current = window.setTimeout(() => setBuddyMood('idle'), 2600);
    }, 520);
  };

  const langLabel = lang === 'en' ? 'English' : lang === 'hinglish' ? 'Hinglish' : 'हिन्दी';

  return (
    <div className="dippy-page-wrap">
      <div className="dippy-canvas">
        {/* Left Seamless Feathered Character Showcase */}
        <section className="dippy-left-pane" aria-labelledby="dippy-name">
          <div className="dippy-ambient-blur" aria-hidden="true" />
          <div className="dippy-edge-feather" aria-hidden="true" />

          <header className="dippy-title-stack">
            <span className="dippy-category">{character.category}</span>
            <h1 id="dippy-name">{character.name}</h1>
            <button
              type="button"
              className="dippy-model-pill"
              onClick={handleCycleLanguage}
              title="Switch between English, Hinglish, and Hindi"
            >
              <span>
                {character.modelLabel} · {langLabel}
              </span>
              <ChevronDown size={13} aria-hidden="true" />
            </button>
          </header>

          <div className="dippy-character-stage">
            {character.id === 'dippy' ? (
              <button
                type="button"
                className={`dippy-svg-trigger mood-${buddyMood}`}
                onClick={triggerHappyWave}
                aria-label="Tap Dippy to wave"
              >
                <DippyCat mood={buddyMood} glasses={glasses} />
              </button>
            ) : (
              <div className="dippy-synqora-orb" onClick={triggerHappyWave}>
                <img src={buddyPortrait} alt="InfluxNeuro 3D neural companion" />
              </div>
            )}
          </div>

          <div className="dippy-dock" role="toolbar" aria-label="Companion controls">
            <button type="button" className="dippy-dock-pill" onClick={handleCycleCharacter}>
              <User size={15} aria-hidden="true" />
              <span>Character</span>
            </button>
            <button type="button" className="dippy-dock-pill" onClick={handleCustomize}>
              <Heart size={15} className="dippy-teal-heart" fill="currentColor" aria-hidden="true" />
              <span>Customize</span>
            </button>
            <button
              type="button"
              className="dippy-dock-pill"
              aria-expanded={showOptions}
              onClick={() => setShowOptions((v) => !v)}
            >
              <Settings2 size={15} aria-hidden="true" />
              <span>Prompts</span>
            </button>
            <button
              type="button"
              className={`dippy-dock-icon ${pinned ? 'is-active' : ''}`}
              aria-label="Pin companion"
              aria-pressed={pinned}
              onClick={() => setPinned((p) => !p)}
            >
              <Pin size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="dippy-dock-icon"
              aria-label="Restart conversation"
              onClick={() => resetWithContext(character.name, mode, lang)}
            >
              <Share2 size={15} aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Right Pastel Chat Canvas with 5 Modes */}
        <section className="dippy-right-pane" aria-label="Companion chat">
          <div className="dippy-hearts-bg" aria-hidden="true">
            <Heart className="dh-1" size={160} fill="currentColor" strokeWidth={0} />
            <Heart className="dh-2" size={44} fill="currentColor" strokeWidth={0} />
            <Heart className="dh-3" size={28} fill="currentColor" strokeWidth={0} />
            <Heart className="dh-4" size={88} fill="currentColor" strokeWidth={0} />
          </div>

          <div className="dippy-top-modes">
            <div className="dippy-mode-strip" role="tablist" aria-label="Conversation modes">
              {BUDDY_MODES.map((m) => (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={mode === m}
                  className="dippy-mode-chip"
                  onClick={() => handleModeChange(m)}
                >
                  {m}
                </button>
              ))}
            </div>
            <div className="dippy-timestamp">Today, {sessionTime}</div>
          </div>

          <div className="dippy-messages" ref={streamRef} aria-live="polite">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`dippy-msg-row ${msg.sender === 'user' ? 'is-user' : 'is-buddy'}`}
              >
                <div
                  className={`dippy-bubble ${msg.sender === 'user' ? 'is-user' : 'is-buddy'} ${
                    msg.italic ? 'is-italic' : ''
                  } ${msg.isSafety ? 'is-safety' : ''}`}
                >
                  {msg.isSafety && (
                    <div className="dippy-safety-head">
                      <ShieldAlert size={15} aria-hidden="true" />
                      <span>Support &amp; Helpline Care</span>
                    </div>
                  )}
                  <p style={{ margin: 0 }}>{msg.text}</p>
                  {msg.isSafety && (
                    <div className="dippy-safety-actions">
                      <a href="tel:14416" className="dippy-safe-btn is-tele">
                        <PhoneCall size={13} aria-hidden="true" />
                        <span>Tele-MANAS: 14416</span>
                      </a>
                      <a href="tel:112" className="dippy-safe-btn is-emg">
                        <span>Emergency: 112</span>
                      </a>
                      <button
                        type="button"
                        className="dippy-safe-btn"
                        onClick={() => navigate('/support')}
                      >
                        <span>Support Directory</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="dippy-msg-row is-buddy">
                <div className="dippy-bubble is-buddy dippy-typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
          </div>

          <div className="dippy-footer-composer">
            {showOptions && !crisisPaused && (
              <div className="dippy-prompts-tray">
                {MODE_DATA[mode].prompts[lang].map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    className="dippy-prompt-chip"
                    onClick={() => sendMessage(prompt)}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <p className="dippy-disclaimer">
              AI wellness companion — not a human therapist or medical service. Conversation stays private.
            </p>

            <form
              className="dippy-composer-row"
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
            >
              <button
                type="button"
                className="dippy-circle-btn"
                aria-label="New chat"
                onClick={() => resetWithContext(character.name, mode, lang)}
              >
                <Plus size={18} aria-hidden="true" />
              </button>

              <div className="dippy-input-shell">
                <input
                  type="text"
                  disabled={crisisPaused}
                  placeholder={
                    crisisPaused
                      ? 'Please reach out to a trusted person or helpline. Click + to reset.'
                      : lang === 'hi'
                        ? `${character.name} को उत्तर दें...`
                        : `Reply to ${character.name}...`
                  }
                  aria-label={`Reply to ${character.name}`}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <button
                  type="button"
                  className="dippy-ask-btn"
                  onClick={handleCycleLanguage}
                >
                  <ImageIcon size={15} aria-hidden="true" />
                  <span>{langLabel}</span>
                  <ChevronDown size={13} aria-hidden="true" />
                </button>
              </div>

              <button
                type="submit"
                disabled={crisisPaused}
                className="dippy-send-btn"
                aria-label="Send message"
              >
                <ArrowUp size={18} aria-hidden="true" />
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
