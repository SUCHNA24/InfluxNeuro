import { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  HeartHandshake,
  PhoneCall,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import './Support.css';

type TrustedContact = {
  id: string;
  name: string;
  relation: string;
  phone: string;
};

const CONTACTS_STORAGE_KEY = 'synqora-trusted-contacts-v1';

function loadTrustedContacts(): TrustedContact[] {
  try {
    const raw = localStorage.getItem(CONTACTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed)) return parsed as TrustedContact[];
    }
  } catch {
    // ignore storage read error
  }
  return [
    { id: 'c1', name: 'Trusted Friend / Roommate', relation: 'Friend', phone: '' },
    { id: 'c2', name: 'Family Member / Guardian', relation: 'Family', phone: '' },
  ];
}

const HELPLINE_DIRECTORY = [
  {
    name: 'Tele-MANAS (Government of India)',
    badge: '24×7 • Toll-Free • India',
    number: '14416',
    altNumber: '1-800-891-4416',
    desc: 'Free mental health support available 24 hours a day, connecting callers with trained counsellors and referring for specialist support when needed.',
    url: 'https://telemanas.mohfw.gov.in/about/tele-manas',
  },
  {
    name: 'Emergency Response Support System (India)',
    badge: '24×7 Immediate Danger',
    number: '112',
    altNumber: '',
    desc: 'Call 112 immediately if someone is in physical danger or at immediate risk of self-harm.',
    url: '',
  },
  {
    name: 'Campus Wellness & Student Counselling',
    badge: 'Students • College Support',
    number: '',
    altNumber: '',
    desc: 'Most universities provide free confidential sessions through their Student Wellness / Dean of Student Affairs counselling cell.',
    url: '',
  },
  {
    name: 'Primary Care / Licensed Psychologist or Psychiatrist',
    badge: 'Clinical Diagnosis & Care',
    number: '',
    altNumber: '',
    desc: 'Qualified professionals can evaluate persistent distress, sleep disorders, or cognitive symptoms and offer evidence-based treatment.',
    url: '',
  },
];

const WHEN_TO_SEEK_HELP = [
  'Feelings of sadness, panic, or emptiness persist for more than two weeks and interfere with daily classes, work, or sleep.',
  'Memory trouble comes with disorientation, sudden personality changes, or difficulty managing everyday routines.',
  'You are having thoughts of self-harm, hopelessness, or feeling unsafe on your own.',
  'Stress or anxiety makes eating, sleeping, or leaving home feel overwhelming.',
];

const STARTER_MESSAGES = [
  "Hey, I'm having a really heavy day. Could we talk for 5 minutes or just sit together?",
  "I'm feeling overwhelmed right now and could use some company — no need to fix anything.",
  'Could you help me make a quick call to a counsellor or sit with me while I do?',
];

export function Support() {
  const [contacts, setContacts] = useState<TrustedContact[]>(loadTrustedContacts);
  const [nameInput, setNameInput] = useState('');
  const [relationInput, setRelationInput] = useState('Friend');
  const [phoneInput, setPhoneInput] = useState('');
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleAddContact = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = nameInput.trim();
    if (!cleanName) return;
    const next: TrustedContact[] = [
      {
        id: `tc-${Date.now()}`,
        name: cleanName,
        relation: relationInput.trim() || 'Trusted Person',
        phone: phoneInput.trim(),
      },
      ...contacts,
    ];
    setContacts(next);
    setNameInput('');
    setPhoneInput('');
    try {
      localStorage.setItem(CONTACTS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage error
    }
  };

  const handleCopyStarter = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      window.setTimeout(() => setCopiedIdx(null), 2000);
    } catch {
      setCopiedIdx(idx);
    }
  };

  return (
    <div className="page-container sup-page">
      <header className="sup-header">
        <span className="sup-eyebrow">PROFESSIONAL SUPPORT &amp; CRISIS ASSISTANCE</span>
        <h1>
          Real Help &amp; Support Directory <span aria-hidden="true">🤝</span>
        </h1>
        <p className="page-description sup-sub">
          InfluxNeuro supports everyday cognitive habits — never serious crises alone. Connect directly
          with trained counsellors, emergency services, and trusted people here.
        </p>
      </header>

      {/* Immediate Crisis Banner + Tele-MANAS 14416 Spotlight */}
      <section className="sup-telemanas-grid" aria-label="Crisis support and Tele-MANAS">
        <article className="sup-tele-card">
          <div className="sup-tele-top">
            <span className="sup-tele-badge">🇮🇳 INDIA NATIONAL SERVICE • 24×7 FREE</span>
            <span className="sup-tele-number">14416</span>
          </div>

          <h2>Tele-MANAS — Ministry of Health &amp; Family Welfare</h2>
          <p>
            India’s national mental health support helpline offering free, confidential counselling
            24 hours a day and specialist referrals when needed.
          </p>

          <ul className="sup-tele-points">
            <li>Free mental health support across India</li>
            <li>Available 24 hours a day, 7 days a week</li>
            <li>Connects callers directly with trained counsellors</li>
            <li>Can refer people for specialist care when needed</li>
          </ul>

          <div className="sup-tele-actions">
            <a href="tel:14416" className="sup-btn-call">
              <PhoneCall size={16} aria-hidden="true" />
              <span>Call 14416</span>
            </a>
            <a href="tel:18008914416" className="sup-btn-outline">
              <span>Alt: 1-800-891-4416</span>
            </a>
            <a
              href="https://telemanas.mohfw.gov.in/about/tele-manas"
              target="_blank"
              rel="noopener noreferrer"
              className="sup-btn-outline"
            >
              <span>Official Tele-MANAS Site</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </article>

        <article className="sup-emergency-card">
          <div className="sup-emg-head">
            <AlertTriangle size={20} aria-hidden="true" />
            <h2>Immediate Risk or Self-Harm</h2>
          </div>
          <p>
            If you or someone near you is in immediate danger, thinking of self-harm, or feels
            unsafe alone, please stop using self-guided apps and connect with immediate human help:
          </p>
          <div className="sup-emg-nums">
            <a href="tel:112" className="sup-emg-btn">
              <PhoneCall size={16} aria-hidden="true" />
              <span>India Emergency: 112</span>
            </a>
            <a href="tel:14416" className="sup-emg-btn is-tele">
              <PhoneCall size={16} aria-hidden="true" />
              <span>Tele-MANAS: 14416</span>
            </a>
          </div>
          <p className="sup-emg-note">
            Outside India? Call your local emergency number (e.g., <strong>988</strong> in the
            US/Canada, <strong>999 / 111</strong> in the UK, <strong>000</strong> in Australia) or
            go to the nearest hospital emergency department.
          </p>
        </article>
      </section>

      {/* Counselling & Professional Directory */}
      <section className="sup-section" aria-labelledby="sup-dir-title">
        <div className="sup-section-head">
          <Stethoscope size={19} aria-hidden="true" />
          <h2 id="sup-dir-title">Professional Help &amp; Counselling Directory</h2>
        </div>

        <div className="sup-dir-grid">
          {HELPLINE_DIRECTORY.map((item) => (
            <article className="sup-dir-card" key={item.name}>
              <span className="sup-dir-badge">{item.badge}</span>
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
              <div className="sup-dir-foot">
                {item.number && (
                  <a href={`tel:${item.number}`} className="sup-dir-call">
                    <PhoneCall size={14} aria-hidden="true" />
                    <span>Call {item.number}</span>
                  </a>
                )}
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sup-dir-link"
                  >
                    <span>Website</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Two-Column: Contact Trusted People + When Professional Help Is Needed */}
      <section className="sup-two-col">
        <article className="sup-panel" aria-labelledby="sup-trusted-title">
          <div className="sup-section-head">
            <Users size={18} aria-hidden="true" />
            <h2 id="sup-trusted-title">Contact Trusted People</h2>
          </div>
          <p className="sup-panel-sub">
            Save a trusted friend, sibling, or mentor locally on this device so reaching out takes
            one tap on tough days.
          </p>

          <form className="sup-contact-form" onSubmit={handleAddContact}>
            <input
              type="text"
              placeholder="Name (e.g., Priya, Mom)"
              aria-label="Trusted contact name"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
            />
            <input
              type="text"
              placeholder="Relation"
              aria-label="Relationship"
              value={relationInput}
              onChange={(e) => setRelationInput(e.target.value)}
            />
            <input
              type="tel"
              placeholder="Phone (optional)"
              aria-label="Phone number"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
            />
            <button type="submit" className="sup-add-btn">
              Add Contact
            </button>
          </form>

          <div className="sup-contacts-list">
            {contacts.map((c) => (
              <div className="sup-contact-row" key={c.id}>
                <div>
                  <strong>{c.name}</strong>
                  <span>{c.relation}</span>
                </div>
                {c.phone ? (
                  <a href={`tel:${c.phone}`} className="sup-contact-call">
                    <PhoneCall size={13} aria-hidden="true" />
                    <span>{c.phone}</span>
                  </a>
                ) : (
                  <span className="sup-contact-hint">Add phone above for 1-tap call</span>
                )}
              </div>
            ))}
          </div>

          <div className="sup-starters">
            <h3>Easy conversation starters (tap to copy)</h3>
            {STARTER_MESSAGES.map((msg, idx) => (
              <button
                key={msg}
                type="button"
                className="sup-starter-btn"
                onClick={() => void handleCopyStarter(msg, idx)}
              >
                <span>“{msg}”</span>
                {copiedIdx === idx ? (
                  <Check size={14} className="is-copied" aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
              </button>
            ))}
          </div>
        </article>

        <article className="sup-panel" aria-labelledby="sup-when-title">
          <div className="sup-section-head">
            <BookOpen size={18} aria-hidden="true" />
            <h2 id="sup-when-title">When Professional Help May Be Needed</h2>
          </div>
          <p className="sup-panel-sub">
            Digital wellness tools support everyday habits and reflection. Seeking licensed care is
            recommended when you notice any of these signs:
          </p>

          <ul className="sup-when-list">
            {WHEN_TO_SEEK_HELP.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>

          <div className="sup-edu-box">
            <div className="sup-edu-head">
              <HeartHandshake size={18} aria-hidden="true" />
              <h3>Mental Health Education Note</h3>
            </div>
            <p>
              Memory slips, trouble concentrating, or feeling overwhelmed can stem from sleep loss,
              academic stress, workload, grief, or health factors — never assume a diagnosis from a
              self-report app. Speaking with a qualified professional brings clarity and real care.
            </p>
          </div>

          <div className="sup-safe-foot">
            <ShieldCheck size={16} aria-hidden="true" />
            <span>
              Trusted contacts and notes saved here stay in your local browser only.
            </span>
          </div>
        </article>
      </section>
    </div>
  );
}
