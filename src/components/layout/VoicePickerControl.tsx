import { Check, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  formatSpeechSpeed,
  getSpeechSpeed,
  getVoiceProfile,
  setSpeechSpeed,
  setVoiceProfile,
  speakChinese,
  SPEECH_SPEED_OPTIONS,
  stopSpeech,
  VOICE_PROFILES,
  type SpeechSpeed,
  type VoiceProfileId,
} from '../../utils/speech';

const SAMPLE_SENTENCE = '你好，欢迎学习汉语！';

export function VoicePickerControl() {
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState<VoiceProfileId>(() =>
    getVoiceProfile()
  );
  const [speed, setSpeed] = useState<SpeechSpeed>(() => getSpeechSpeed());
  const [testing, setTesting] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handlePointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        e.target instanceof Node &&
        !containerRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [open]);

  const activeOption =
    VOICE_PROFILES.find((v) => v.id === profile) ?? VOICE_PROFILES[0];
  const speedLabel = formatSpeechSpeed(speed);

  const handlePreview = (
    nextProfile: VoiceProfileId = profile,
    nextSpeed: SpeechSpeed = speed
  ) => {
    setTesting(true);
    const ok = speakChinese(SAMPLE_SENTENCE, {
      profile: nextProfile,
      rate: nextSpeed,
      onEnd: () => setTesting(false),
      onError: () => setTesting(false),
    });
    if (!ok) {
      setTesting(false);
    }
  };

  const handleTogglePreview = () => {
    if (testing) {
      stopSpeech();
      setTesting(false);
      return;
    }
    handlePreview();
  };

  const handleSelectProfile = (next: VoiceProfileId) => {
    setProfile(next);
    setVoiceProfile(next);
    handlePreview(next, speed);
  };

  const handleSelectSpeed = (next: SpeechSpeed) => {
    setSpeed(next);
    setSpeechSpeed(next);
    handlePreview(profile, next);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls="voice-picker-popover"
        title="Chọn giọng đọc & tốc độ phát âm tiếng Trung"
        className={`p-2 sm:px-3 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
          open
            ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-200'
        }`}
      >
        <Volume2
          className="w-4 h-4 text-emerald-800 shrink-0"
          aria-hidden="true"
        />
        <span className="hidden 2xl:inline">{activeOption.shortLabel}</span>
        <span className="hidden sm:inline font-mono tabular-nums text-[11px] px-1.5 py-0.5 rounded bg-white border border-slate-200 text-amber-700">
          {speedLabel}
        </span>
      </button>

      {open && (
        <div
          id="voice-picker-popover"
          role="dialog"
          aria-label="Cài đặt giọng đọc tiếng Trung"
          className="fixed inset-x-3 top-[4.5rem] sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-96 max-w-[calc(100vw-1.5rem)] bg-white rounded-2xl border border-slate-200 shadow-2xl shadow-slate-900/10 p-4 space-y-4 z-50"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Chọn giọng đọc tiếng Trung
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Giọng thu âm chuẩn bản xứ (MP3) kết hợp tự động dự phòng offline
              </p>
            </div>
            <button
              type="button"
              onClick={handleTogglePreview}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                testing
                  ? 'bg-emerald-800 text-white hover:bg-emerald-900'
                  : 'bg-emerald-50 hover:bg-emerald-800 text-emerald-800 hover:text-white border border-emerald-200'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{testing ? 'Đang đọc…' : 'Nghe thử'}</span>
            </button>
          </div>

          {/* Voice Profile List */}
          <div
            className="space-y-1.5"
            role="radiogroup"
            aria-label="Loại giọng đọc"
          >
            {VOICE_PROFILES.map((item) => {
              const selected = item.id === profile;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => handleSelectProfile(item.id)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-colors flex items-start justify-between gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                    selected
                      ? 'bg-emerald-50/80 border-emerald-600'
                      : 'bg-slate-50/70 border-slate-200 hover:border-emerald-300 hover:bg-white'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900">
                        {item.label}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          selected
                            ? 'bg-emerald-800 text-white'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                      {item.description}
                    </p>
                  </div>
                  {selected && (
                    <Check
                      className="w-4 h-4 text-emerald-800 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Speed Selector */}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">
                Tốc độ phát âm
              </span>
              <span className="font-mono tabular-nums font-semibold text-amber-700">
                {speedLabel}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {SPEECH_SPEED_OPTIONS.map((opt) => {
                const active = speed === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectSpeed(opt.value)}
                    className={`py-2 px-2.5 rounded-lg text-xs font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                      active
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {formatSpeechSpeed(opt.value)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-[11px] text-slate-500">
            <span>
              Đang áp dụng:{' '}
              <strong className="text-emerald-800">
                {activeOption.shortLabel}
              </strong>{' '}
              · <strong className="font-mono text-amber-700">{speedLabel}</strong>
            </span>
            <span
              lang="zh-Hans"
              className="chinese-text text-slate-600 font-medium"
            >
              {SAMPLE_SENTENCE}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
