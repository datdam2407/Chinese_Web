import {
  Banknote,
  Briefcase,
  Building2,
  Car,
  ChevronRight,
  Hand,
  MapPin,
  Plane,
  Play,
  Square,
  Stethoscope,
  Tag,
  Users,
  Utensils,
  Volume1,
  Volume2,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { DIALOGUE_TOPICS } from '../../data/dialogueData';
import type { DialogueTopic, DialogueTopicId } from '../../types/learning';
import { speakChinese, stopSpeech } from '../../utils/speech';

interface DialogueSectionProps {
  activeId: DialogueTopicId;
  onChangeTopic: (id: DialogueTopicId) => void;
  onSpeak: (text: string) => void;
  onSpeakError: () => void;
  pinyinVisible: boolean;
  onTogglePinyin: () => void;
}

const TOPIC_ICONS: Record<DialogueTopic['icon'], typeof Hand> = {
  hand: Hand,
  users: Users,
  building: Building2,
  plane: Plane,
  utensils: Utensils,
  'map-pin': MapPin,
  tag: Tag,
  banknote: Banknote,
  car: Car,
  stethoscope: Stethoscope,
  briefcase: Briefcase,
};

export function DialogueSection({
  activeId,
  onChangeTopic,
  onSpeak,
  onSpeakError,
  pinyinVisible,
  onTogglePinyin,
}: DialogueSectionProps) {
  const [playingLineIdx, setPlayingLineIdx] = useState<number | null>(null);
  const isSequenceActiveRef = useRef(false);

  const activeTopic =
    DIALOGUE_TOPICS.find((t) => t.id === activeId) ?? DIALOGUE_TOPICS[0];

  const stopSequence = useCallback(() => {
    isSequenceActiveRef.current = false;
    setPlayingLineIdx(null);
    stopSpeech();
  }, []);

  useEffect(() => {
    stopSequence();
  }, [activeId, stopSequence]);

  useEffect(() => {
    return () => {
      isSequenceActiveRef.current = false;
      stopSpeech();
    };
  }, []);

  const handleSelectTopic = (id: DialogueTopicId) => {
    stopSequence();
    onChangeTopic(id);
  };

  const playFullDialogue = () => {
    if (playingLineIdx !== null) {
      stopSequence();
      return;
    }

    const lines = activeTopic.lines;
    if (lines.length === 0) return;

    isSequenceActiveRef.current = true;

    const playStep = (idx: number) => {
      const currentLine = lines[idx];
      if (!isSequenceActiveRef.current || !currentLine) {
        isSequenceActiveRef.current = false;
        setPlayingLineIdx(null);
        return;
      }

      setPlayingLineIdx(idx);
      const started = speakChinese(currentLine.cn, {
        onEnd: () => {
          if (isSequenceActiveRef.current) {
            playStep(idx + 1);
          }
        },
        onError: () => {
          isSequenceActiveRef.current = false;
          setPlayingLineIdx(null);
          onSpeakError();
        },
      });

      if (!started) {
        isSequenceActiveRef.current = false;
        setPlayingLineIdx(null);
        onSpeakError();
      }
    };

    playStep(0);
  };

  return (
    <section className="py-10 md:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div>
        <p className="text-xs font-semibold text-emerald-800">
          Phản xạ giao tiếp thực tế · {DIALOGUE_TOPICS.length} chủ đề
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
          Chủ đề giao tiếp tiếng Trung thông dụng
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Chọn tình huống bên trái (Giao tiếp hằng ngày, Xã giao WeChat, Khách
          sạn, Sân bay, Ăn uống, Hỏi đường, Gọi Taxi, Hỏi giá, Đổi tiền, Khám
          bệnh, Phỏng vấn) để luyện nghe hội thoại và từ vựng.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Topic Selector */}
        <div className="lg:col-span-4 space-y-2.5">
          {DIALOGUE_TOPICS.map((topic) => {
            const isActive = topic.id === activeTopic.id;
            const Icon = TOPIC_ICONS[topic.icon];
            return (
              <button
                key={topic.id}
                type="button"
                aria-current={isActive ? 'true' : undefined}
                onClick={() => handleSelectTopic(topic.id)}
                className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  isActive
                    ? 'bg-emerald-800 text-white border-emerald-800'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-emerald-700'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    isActive
                      ? 'bg-white/15 text-white'
                      : 'bg-slate-100 text-emerald-800'
                  }`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm truncate">
                    {topic.title}
                  </div>
                  <div
                    className={`text-xs mt-0.5 ${
                      isActive ? 'text-emerald-100' : 'text-slate-500'
                    }`}
                  >
                    {topic.level}
                  </div>
                </div>
                <ChevronRight
                  aria-hidden="true"
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-white' : 'text-slate-400'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right Active Dialogue Viewer */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div>
              <p className="text-xs font-semibold text-emerald-800">
                {activeTopic.level}
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                {activeTopic.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={playingLineIdx !== null}
                onClick={playFullDialogue}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  playingLineIdx !== null
                    ? 'bg-amber-700 text-white hover:bg-amber-800'
                    : 'bg-emerald-800 text-white hover:bg-emerald-900'
                }`}
              >
                {playingLineIdx !== null ? (
                  <>
                    <Square className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Dừng phát</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Nghe cả đoạn</span>
                  </>
                )}
              </button>

              <button
                type="button"
                aria-pressed={pinyinVisible}
                onClick={onTogglePinyin}
                className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                {pinyinVisible ? 'Ẩn Pinyin' : 'Hiện Pinyin'}
              </button>
            </div>
          </div>

          <div className="space-y-3.5">
            {activeTopic.lines.map((line, index) => {
              const isPlaying = playingLineIdx === index;
              return (
                <div
                  key={`${activeTopic.id}-${index}`}
                  className={`p-4 rounded-xl flex items-start justify-between gap-4 transition-colors ${
                    isPlaying
                      ? 'bg-emerald-50 ring-1 ring-emerald-700'
                      : 'bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 ${
                        line.speaker === 'A'
                          ? 'bg-emerald-800 text-white'
                          : 'bg-amber-700 text-white'
                      }`}
                    >
                      {line.speaker}
                    </span>
                    <div className="space-y-1">
                      <div
                        lang="zh-Hans"
                        className="chinese-text text-base sm:text-lg font-bold text-slate-900"
                      >
                        {line.cn}
                      </div>
                      <div className="pinyin-text text-xs sm:text-sm font-medium text-amber-700">
                        {line.py}
                      </div>
                      <div className="text-xs sm:text-sm text-slate-600">
                        {line.vi}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      stopSequence();
                      onSpeak(line.cn);
                    }}
                    title="Nghe câu thoại"
                    aria-label={`Nghe câu ${line.cn}`}
                    className="p-2.5 rounded-lg bg-white hover:bg-emerald-800 text-emerald-800 hover:text-white border border-slate-200 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="pt-5 border-t border-slate-100">
            <h3 className="font-bold text-sm text-slate-800 mb-3">
              Từ vựng mở rộng trong chủ đề
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {activeTopic.vocab.map((v) => (
                <div
                  key={v.cn}
                  className="p-3 rounded-lg bg-slate-50 flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span
                        lang="zh-Hans"
                        className="chinese-text font-bold text-base text-slate-900"
                      >
                        {v.cn}
                      </span>
                      <span className="pinyin-text text-xs text-amber-700 font-medium">
                        {v.py}
                      </span>
                    </div>
                    <div className="text-xs text-slate-600">{v.vi}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      stopSequence();
                      onSpeak(v.cn);
                    }}
                    aria-label={`Nghe phát âm ${v.cn}`}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-800 hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <Volume1 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DialogueSection;
