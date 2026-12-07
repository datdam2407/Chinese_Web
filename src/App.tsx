import { ChevronRight, Home } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { DialogueSection } from './components/DialogueSection';
import { ExamModal } from './components/ExamModal';
import { ExamsSection } from './components/ExamsSection';
import { Footer } from './components/Footer';
import { GrammarSection } from './components/GrammarSection';
import { Header } from './components/Header';
import { HomeSection } from './components/HomeSection';
import { IntroSection } from './components/IntroSection';
import { PronunciationSection } from './components/PronunciationSection';
import { RadicalModal } from './components/RadicalModal';
import { RadicalsSection } from './components/RadicalsSection';
import { SelfStudyGuideSection } from './components/SelfStudyGuideSection';
import { StudyAbroadSection } from './components/StudyAbroadSection';
import { TextbooksSection } from './components/TextbooksSection';
import { ToastContainer } from './components/ToastContainer';
import { TravelSection } from './components/TravelSection';
import { VocabSection } from './components/VocabSection';
import type {
  DialogueTopicId,
  ExamItem,
  ExamLevel,
  GrammarLevel,
  GuideSubTab,
  PronunciationSubTab,
  RadicalItem,
  RadicalViewMode,
  RouteSelection,
  StudySubTab,
  TabId,
  TextbookId,
  TextbookItem,
  ToastMessage,
  TravelSubTab,
  VocabLevel,
} from './types/learning';
import { getBreadcrumbInfo, hashToRoute, routeToHash } from './utils/routing';
import {
  downloadExamPack,
  downloadTextbookSummary,
  speakChinese,
} from './utils/speech';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('trang-chu');
  const [textbookId, setTextbookId] = useState<TextbookId>('giao-trinh-han-ngu');
  const [vocabLevel, setVocabLevel] = useState<VocabLevel>('ALL');
  const [radicalMode, setRadicalMode] = useState<RadicalViewMode>('strokes');
  const [grammarLevel, setGrammarLevel] = useState<GrammarLevel>('ALL');
  const [pronunciationTab, setPronunciationTab] =
    useState<PronunciationSubTab>('phu-am');
  const [dialogueId, setDialogueId] =
    useState<DialogueTopicId>('giao-tiep-hang-ngay');
  const [examLevel, setExamLevel] = useState<ExamLevel>('ALL');
  const [guideTab, setGuideTab] = useState<GuideSubTab>('but-thuan');
  const [travelTab, setTravelTab] = useState<TravelSubTab>('visa');
  const [studyTab, setStudyTab] = useState<StudySubTab>('du-hoc-trung-quoc');

  const [pinyinVisible, setPinyinVisible] = useState<boolean>(true);
  const [selectedExam, setSelectedExam] = useState<ExamItem | null>(null);
  const [selectedRadical, setSelectedRadical] = useState<RadicalItem | null>(
    null
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const toastIdRef = useRef(0);

  const showToast = useCallback((text: string) => {
    const id = ++toastIdRef.current;
    setToasts((prev) => [...prev, { id, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2800);
  }, []);

  const applyRouteState = useCallback((route: RouteSelection) => {
    setActiveTab(route.tab);
    if (route.textbookId !== undefined) setTextbookId(route.textbookId);
    if (route.vocabLevel !== undefined) setVocabLevel(route.vocabLevel);
    if (route.radicalMode !== undefined) setRadicalMode(route.radicalMode);
    if (route.grammarLevel !== undefined) setGrammarLevel(route.grammarLevel);
    if (route.pronunciationTab !== undefined)
      setPronunciationTab(route.pronunciationTab);
    if (route.dialogueId !== undefined) setDialogueId(route.dialogueId);
    if (route.examLevel !== undefined) setExamLevel(route.examLevel);
    if (route.guideTab !== undefined) setGuideTab(route.guideTab);
    if (route.travelTab !== undefined) setTravelTab(route.travelTab);
    if (route.studyTab !== undefined) setStudyTab(route.studyTab);
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const parsed = hashToRoute(window.location.hash);
      if (parsed) {
        applyRouteState(parsed);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [applyRouteState]);

  useEffect(() => {
    document.body.classList.toggle('hide-pinyin', !pinyinVisible);
  }, [pinyinVisible]);

  const handleNavigate = useCallback(
    (route: RouteSelection) => {
      applyRouteState(route);
      const nextHash = routeToHash(route);
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [applyRouteState]
  );

  const handleTogglePinyin = () => {
    setPinyinVisible((prev) => {
      const next = !prev;
      showToast(
        next
          ? 'Đã bật hiển thị Pinyin toàn trang'
          : 'Đã ẩn Pinyin để luyện đọc mặt chữ Hán'
      );
      return next;
    });
  };

  const handleSpeak = (text: string) => {
    const ok = speakChinese(text);
    if (!ok) {
      showToast('Trình duyệt của bạn chưa hỗ trợ phát âm tự động.');
    }
  };

  const handleDownloadExam = (exam: ExamItem) => {
    downloadExamPack(exam);
    showToast(`Đã tải xuống bộ đề & đáp án: "${exam.title}"`);
  };

  const handleDownloadTextbook = (book: TextbookItem) => {
    downloadTextbookSummary(book);
    showToast(`Đã tải xuống đề cương giáo trình: "${book.title}"`);
  };

  const breadcrumb = getBreadcrumbInfo({
    tab: activeTab,
    textbookId,
    vocabLevel,
    radicalMode,
    grammarLevel,
    pronunciationTab,
    dialogueId,
    examLevel,
    guideTab,
    travelTab,
    studyTab,
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeTab={activeTab}
        onNavigate={handleNavigate}
        pinyinVisible={pinyinVisible}
        onTogglePinyin={handleTogglePinyin}
      />

      {breadcrumb && (
        <div className="bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <nav aria-label="Đường dẫn trang" className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleNavigate({ tab: 'trang-chu' })}
                className="inline-flex items-center gap-1 hover:text-emerald-800 transition-colors font-medium"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Trang chủ</span>
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
              <span className="font-medium text-slate-700">
                {breadcrumb.category}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
              <span className="font-semibold text-emerald-800">
                {breadcrumb.page}
              </span>
            </nav>
            <span className="font-mono text-[11px] text-slate-400 hidden sm:inline">
              {breadcrumb.hash}
            </span>
          </div>
        </div>
      )}

      <main className="flex-1">
        {activeTab === 'trang-chu' && (
          <HomeSection
            onNavigate={handleNavigate}
            onOpenExam={setSelectedExam}
            onDownloadExam={handleDownloadExam}
          />
        )}
        {activeTab === 'gioi-thieu' && (
          <IntroSection onNavigate={handleNavigate} />
        )}
        {activeTab === 'giao-trinh' && (
          <TextbooksSection
            activeId={textbookId}
            onChangeTextbook={(id) =>
              handleNavigate({ tab: 'giao-trinh', textbookId: id })
            }
            onSpeak={handleSpeak}
            onDownloadSummary={handleDownloadTextbook}
            onNavigate={handleNavigate}
          />
        )}
        {activeTab === 'tu-vung' && (
          <VocabSection
            levelFilter={vocabLevel}
            onChangeLevel={(lvl) =>
              handleNavigate({ tab: 'tu-vung', vocabLevel: lvl })
            }
            onSpeak={handleSpeak}
          />
        )}
        {activeTab === 'bo-thu' && (
          <RadicalsSection
            viewMode={radicalMode}
            onChangeViewMode={(mode) =>
              handleNavigate({ tab: 'bo-thu', radicalMode: mode })
            }
            onSelectRadical={setSelectedRadical}
            onSpeak={handleSpeak}
          />
        )}
        {activeTab === 'ngu-phap' && (
          <GrammarSection
            levelFilter={grammarLevel}
            onChangeLevel={(lvl) =>
              handleNavigate({ tab: 'ngu-phap', grammarLevel: lvl })
            }
            onSpeak={handleSpeak}
          />
        )}
        {activeTab === 'phat-am' && (
          <PronunciationSection
            subTab={pronunciationTab}
            onChangeSubTab={(sub) =>
              handleNavigate({ tab: 'phat-am', pronunciationTab: sub })
            }
            onSpeak={handleSpeak}
          />
        )}
        {activeTab === 'giao-tiep' && (
          <DialogueSection
            activeId={dialogueId}
            onChangeTopic={(id) =>
              handleNavigate({ tab: 'giao-tiep', dialogueId: id })
            }
            onSpeak={handleSpeak}
            pinyinVisible={pinyinVisible}
            onTogglePinyin={handleTogglePinyin}
          />
        )}
        {activeTab === 'de-thi-hsk' && (
          <ExamsSection
            levelFilter={examLevel}
            onChangeLevel={(lvl) =>
              handleNavigate({ tab: 'de-thi-hsk', examLevel: lvl })
            }
            onOpenExam={setSelectedExam}
            onDownloadExam={handleDownloadExam}
          />
        )}
        {activeTab === 'cam-nang' && (
          <SelfStudyGuideSection
            subTab={guideTab}
            onChangeSubTab={(sub) =>
              handleNavigate({ tab: 'cam-nang', guideTab: sub })
            }
            onSpeak={handleSpeak}
            onNavigate={handleNavigate}
          />
        )}
        {activeTab === 'du-lich' && (
          <TravelSection
            subTab={travelTab}
            onChangeSubTab={(sub) =>
              handleNavigate({ tab: 'du-lich', travelTab: sub })
            }
          />
        )}
        {activeTab === 'du-hoc' && (
          <StudyAbroadSection
            subTab={studyTab}
            onChangeSubTab={(sub) =>
              handleNavigate({ tab: 'du-hoc', studyTab: sub })
            }
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ExamModal
        exam={selectedExam}
        onClose={() => setSelectedExam(null)}
        onDownload={handleDownloadExam}
        onSpeak={handleSpeak}
      />

      <RadicalModal
        radical={selectedRadical}
        onClose={() => setSelectedRadical(null)}
        onSpeak={handleSpeak}
      />

      <ToastContainer toasts={toasts} />
    </div>
  );
}
