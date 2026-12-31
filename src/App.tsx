import { useEffect, useMemo, useState } from 'react';
import { LayoutShell, type Theme } from './components/LayoutShell';
import { BackgroundScreen } from './components/screens/BackgroundScreen';
import { BiasScreen } from './components/screens/BiasScreen';
import { CameraScreen } from './components/screens/CameraScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { ReviewScreen } from './components/screens/ReviewScreen';
import { SaveScreen } from './components/screens/SaveScreen';
import { DEFAULT_BACKGROUND_ID, STRIP_BACKGROUNDS } from './data/backgrounds';
import { TRANSLATIONS, type Language } from './i18n/translations';
import type { Member, Screen, StripBackground } from './types';

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem('bias-frame-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem('bias-frame-lang');
    if (saved === 'km' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [userShots, setUserShots] = useState<string[]>([]);
  const [background, setBackground] = useState<StripBackground>(
    () =>
      STRIP_BACKGROUNDS.find((b) => b.id === DEFAULT_BACKGROUND_ID) ??
      STRIP_BACKGROUNDS[0]
  );
  const [showCaption, setShowCaption] = useState(true);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('bias-frame-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem('bias-frame-lang', language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  const t = TRANSLATIONS[language];

  const dateLabel = useMemo(
    () =>
      new Date().toLocaleDateString(language === 'km' ? 'km-KH' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
      }),
    [language]
  );

  const hasCompleteShots = userShots.length === 4;

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (target: Screen) => {
    if (target === 'home') {
      setScreen('home');
      scrollTop();
      return;
    }
    if (target === 'bias') {
      setScreen('bias');
      scrollTop();
      return;
    }
    if (target === 'camera' && selectedMember) {
      setScreen('camera');
      scrollTop();
      return;
    }
    if (
      (target === 'review' || target === 'background' || target === 'save') &&
      selectedMember &&
      hasCompleteShots
    ) {
      setScreen(target);
      scrollTop();
    }
  };

  const handleSelectMember = (member: Member) => {
    setSelectedMember(member);
    setUserShots([]);
    setScreen('camera');
    scrollTop();
  };

  const handleCaptureComplete = (shots: string[]) => {
    setUserShots(shots);
    setScreen('review');
    scrollTop();
  };

  const handleRetake = () => {
    setUserShots([]);
    setScreen('camera');
    scrollTop();
  };

  const handleGoHome = () => {
    setScreen('home');
    setUserShots([]);
    scrollTop();
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <LayoutShell
      currentScreen={screen}
      hasBias={selectedMember !== null}
      hasCompleteShots={hasCompleteShots}
      language={language}
      theme={theme}
      t={t}
      onNavigate={handleNavigate}
      onChangeLanguage={setLanguage}
      onToggleTheme={handleToggleTheme}
    >
      {screen === 'home' && (
        <HomeScreen t={t} onTakePhoto={() => handleNavigate('bias')} />
      )}

      {screen === 'bias' && (
        <BiasScreen
          selectedMember={selectedMember}
          t={t}
          onSelect={handleSelectMember}
          onBack={() => handleNavigate('home')}
        />
      )}

      {screen === 'camera' && selectedMember && (
        <CameraScreen
          member={selectedMember}
          t={t}
          onBack={() => handleNavigate('bias')}
          onComplete={handleCaptureComplete}
        />
      )}

      {screen === 'review' && selectedMember && hasCompleteShots && (
        <ReviewScreen
          member={selectedMember}
          userShots={userShots}
          t={t}
          onRetake={handleRetake}
          onView={() => handleNavigate('background')}
          onChangeBias={() => handleNavigate('bias')}
        />
      )}

      {screen === 'background' && selectedMember && hasCompleteShots && (
        <BackgroundScreen
          member={selectedMember}
          userShots={userShots}
          selectedBackground={background}
          showCaption={showCaption}
          dateLabel={dateLabel}
          t={t}
          onSelectBackground={setBackground}
          onToggleCaption={setShowCaption}
          onBack={() => handleNavigate('review')}
          onContinue={() => handleNavigate('save')}
        />
      )}

      {screen === 'save' && selectedMember && hasCompleteShots && (
        <SaveScreen
          member={selectedMember}
          userShots={userShots}
          background={background}
          showCaption={showCaption}
          dateLabel={dateLabel}
          t={t}
          onChangeBackground={() => handleNavigate('background')}
          onRetake={handleRetake}
          onHome={handleGoHome}
        />
      )}
    </LayoutShell>
  );
}
