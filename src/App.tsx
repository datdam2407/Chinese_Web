import { Suspense, useCallback, useRef, useState } from 'react';
import { AdBottomAnchor } from './components/ads/AdBottomAnchor';
import { AdSlot } from './components/ads/AdSlot';
import { AdVignetteOverlay } from './components/ads/AdVignetteOverlay';
import {
  ContentWithAdSidebar,
  type SidebarTocItem,
} from './components/ads/ContentWithAdSidebar';
import { Breadcrumb } from './components/layout/Breadcrumb';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { ScrollToTopButton } from './components/ui/ScrollToTopButton';
import {
  NotFoundSection,
  SectionFallback,
} from './components/ui/SectionFallback';
import {
  ADSENSE_IS_TEST_MODE,
  ADSENSE_PREVIEW_ENABLED,
  ADSENSE_SLOTS,
} from './config/site';
import { HomeSection } from './features/home/HomeSection';
import { useHashRouter } from './hooks/useHashRouter';
import { isBoolean, useLocalStorage } from './hooks/useLocalStorage';
import { ToastProvider, useToast } from './hooks/useToast';
import type {
  ExamItem,
  RadicalItem,
  RouteSelection,
  TextbookItem,
} from './types/learning';
import { downloadExamPack, downloadTextbookSummary } from './utils/download';
import { lazyWithRetry } from './utils/lazyWithRetry';
import {
  getBreadcrumbInfo,
  routeToPath,
  type NormalizedRoute,
} from './utils/routing';
import { speakChinese, stopSpeech } from './utils/speech';

// Lazy-loaded feature sections & modals with automatic retry on chunk load hiccups
const IntroSection = lazyWithRetry(() => import('./features/home/IntroSection'));
const TextbooksSection = lazyWithRetry(
  () => import('./features/textbooks/TextbooksSection')
);
const VocabSection = lazyWithRetry(
  () => import('./features/vocab/VocabSection')
);
const RadicalsSection = lazyWithRetry(
  () => import('./features/radicals/RadicalsSection')
);
const GrammarSection = lazyWithRetry(
  () => import('./features/grammar/GrammarSection')
);
const PronunciationSection = lazyWithRetry(
  () => import('./features/pronunciation/PronunciationSection')
);
const DialogueSection = lazyWithRetry(
  () => import('./features/dialogue/DialogueSection')
);
const ExamsSection = lazyWithRetry(
  () => import('./features/exams/ExamsSection')
);
const SelfStudyGuideSection = lazyWithRetry(
  () => import('./features/guides/SelfStudyGuideSection')
);
const TravelSection = lazyWithRetry(
  () => import('./features/travel/TravelSection')
);
const StudyAbroadSection = lazyWithRetry(
  () => import('./features/study-abroad/StudyAbroadSection')
);
const PrivacyPolicySection = lazyWithRetry(() =>
  import('./features/legal/LegalPagesSection').then((m) => ({
    default: m.PrivacyPolicySection,
  }))
);
const TermsOfServiceSection = lazyWithRetry(() =>
  import('./features/legal/LegalPagesSection').then((m) => ({
    default: m.TermsOfServiceSection,
  }))
);
const ContactSection = lazyWithRetry(() =>
  import('./features/legal/LegalPagesSection').then((m) => ({
    default: m.ContactSection,
  }))
);
const ExamModal = lazyWithRetry(() =>
  import('./components/ExamModal').then((m) => ({ default: m.ExamModal }))
);
const RadicalModal = lazyWithRetry(() =>
  import('./components/RadicalModal').then((m) => ({ default: m.RadicalModal }))
);

const PINYIN_STORAGE_KEY = 'hanngutuhoc_pinyin_visible';
const VIGNETTE_SESSION_KEY = 'hanngutuhoc_vignette_shown_at';
const VIGNETTE_COOLDOWN_MS = 180_000;

const EXPLORE_TOC: Record<string, readonly SidebarTocItem[]> = {
  'cam-nang:but-thuan': [
    { id: 'hanzi-studio', label: 'Bảng tập viết ô lưới 米字格' },
    { id: 'basic-strokes', label: '8 nét cơ bản chữ Hán' },
    { id: 'stroke-rules', label: '7 quy tắc bút thuận' },
    { id: 'script-comparison', label: 'Giản thể · Phồn thể · Tiếng bồi' },
  ],
  'cam-nang:cong-cu': [
    { id: 'ime-setup', label: 'Cài bộ gõ Pinyin (4 OS) & Gõ thử' },
    { id: 'dictionaries-apps', label: 'Từ điển & App tự học' },
    { id: 'podcasts-movies', label: 'Podcast & Phim luyện nghe' },
    { id: 'shadowing-method', label: '4 bước kỹ thuật Shadowing' },
  ],
  'cam-nang:doc-bai-hat': [
    { id: 'reading-passages', label: 'Bài đọc song ngữ & Trắc nghiệm' },
    { id: 'song-lessons', label: 'Học qua bài hát kinh điển' },
    { id: 'common-idioms', label: '10 thành ngữ 4 chữ thông dụng' },
  ],
  'cam-nang:van-hoa': [
    { id: 'culture-topics', label: 'Lễ hội, Di sản & Ứng xử' },
    { id: 'everyday-slang', label: 'Từ lóng khẩu ngữ đời thường' },
    { id: 'breakfast-culture', label: 'Văn hóa bữa sáng Trung Quốc' },
  ],
  'du-lich:visa': [
    { id: 'visa-steps', label: '4 bước tự nộp Visa (Loại L)' },
    { id: 'visa-checklist', label: 'Checklist hồ sơ cần chuẩn bị' },
  ],
  'du-lich:chi-phi': [
    { id: 'cost-calculator', label: 'Chọn tuyến điểm & Hạng phòng' },
    { id: 'cost-breakdown', label: 'Bảng dự toán chi phí chi tiết' },
  ],
  'du-lich:mua-cao-diem': [
    { id: 'travel-seasons', label: '4 mùa du lịch & Lưu ý cao điểm' },
  ],
  'du-hoc:du-hoc-trung-quoc': [
    { id: 'scholarships', label: 'Các chương trình học bổng' },
    { id: 'hsk-requirement', label: 'Yêu cầu chứng chỉ HSK' },
    { id: 'essential-apps', label: '8 ứng dụng thiết yếu' },
  ],
  'du-hoc:du-hoc-tieng': [
    { id: 'language-program', label: 'Chương trình Du học Tiếng' },
    { id: 'study-budget', label: 'Dự trù chi phí 1 năm tự túc' },
    { id: 'essential-apps', label: '8 ứng dụng thiết yếu' },
  ],
};

function getExploreSidebarToc(
  route: NormalizedRoute
): readonly SidebarTocItem[] | undefined {
  if (route.tab === 'cam-nang') return EXPLORE_TOC[`cam-nang:${route.guideTab}`];
  if (route.tab === 'du-lich') return EXPLORE_TOC[`du-lich:${route.travelTab}`];
  if (route.tab === 'du-hoc') return EXPLORE_TOC[`du-hoc:${route.studyTab}`];
  return undefined;
}

function AppShell() {
  const { showToast } = useToast();
  const [pinyinVisible, setPinyinVisible] = useLocalStorage<boolean>(
    PINYIN_STORAGE_KEY,
    true,
    isBoolean
  );
  const [selectedExam, setSelectedExam] = useState<ExamItem | null>(null);
  const [selectedRadical, setSelectedRadical] = useState<RadicalItem | null>(
    null
  );
  const [vignetteOpen, setVignetteOpen] = useState(false);
  const navCountRef = useRef(0);

  const handleRouteReset = useCallback(() => {
    setSelectedExam(null);
    setSelectedRadical(null);
    stopSpeech();
  }, []);

  const { route, isNotFound, navigate: rawNavigate } =
    useHashRouter(handleRouteReset);

  const navigate = useCallback(
    (selection: RouteSelection) => {
      rawNavigate(selection);
      if (!ADSENSE_IS_TEST_MODE || !ADSENSE_PREVIEW_ENABLED) return;
      if (
        selection.tab === 'chinh-sach-bao-mat' ||
        selection.tab === 'dieu-khoan-su-dung' ||
        selection.tab === 'lien-he'
      ) {
        return;
      }
      navCountRef.current += 1;
      if (navCountRef.current < 2) return;
      try {
        const lastShown = Number(
          window.sessionStorage.getItem(VIGNETTE_SESSION_KEY) ?? '0'
        );
        const now = Date.now();
        if (!lastShown || now - lastShown > VIGNETTE_COOLDOWN_MS) {
          window.sessionStorage.setItem(VIGNETTE_SESSION_KEY, String(now));
          setVignetteOpen(true);
        }
      } catch {
        // Ignore sessionStorage restrictions
      }
    },
    [rawNavigate]
  );

  const handleTogglePinyin = useCallback(() => {
    const next = !pinyinVisible;
    setPinyinVisible(next);
    showToast(
      next
        ? 'Đã bật hiển thị Pinyin toàn trang'
        : 'Đã ẩn Pinyin để luyện đọc mặt chữ Hán'
    );
  }, [pinyinVisible, setPinyinVisible, showToast]);

  const handleSpeakError = useCallback(() => {
    showToast('Trình duyệt của bạn chưa hỗ trợ phát âm tiếng Trung tự động.');
  }, [showToast]);

  const handleSpeak = useCallback(
    (text: string) => {
      const ok = speakChinese(text, { onError: handleSpeakError });
      if (!ok) {
        handleSpeakError();
      }
    },
    [handleSpeakError]
  );

  const handleDownloadExam = useCallback(
    (exam: ExamItem) => {
      const ok = downloadExamPack(exam);
      showToast(
        ok
          ? `Đã tải xuống bộ đề & đáp án: "${exam.title}"`
          : 'Không thể tải tệp xuống trên trình duyệt này.'
      );
    },
    [showToast]
  );

  const handleDownloadTextbook = useCallback(
    (book: TextbookItem) => {
      const ok = downloadTextbookSummary(book);
      showToast(
        ok
          ? `Đã tải xuống đề cương giáo trình: "${book.title}"`
          : 'Không thể tải tệp xuống trên trình duyệt này.'
      );
    },
    [showToast]
  );

  const handleCloseExam = useCallback(() => setSelectedExam(null), []);
  const handleCloseRadical = useCallback(() => setSelectedRadical(null), []);
  const handleCloseVignette = useCallback(() => setVignetteOpen(false), []);
  const handlePreviewVignette = useCallback(() => setVignetteOpen(true), []);
  const handleGoHome = useCallback(
    () => navigate({ tab: 'trang-chu' }),
    [navigate]
  );

  const breadcrumb = isNotFound ? null : getBreadcrumbInfo(route);
  const currentPath = routeToPath(route);
  const isLegalOrErrorRoute =
    isNotFound ||
    route.tab === 'chinh-sach-bao-mat' ||
    route.tab === 'dieu-khoan-su-dung' ||
    route.tab === 'lien-he';
  const isExploreRoute =
    !isNotFound &&
    (route.tab === 'cam-nang' ||
      route.tab === 'du-lich' ||
      route.tab === 'du-hoc' ||
      route.tab === 'gioi-thieu');
  const hasRightAdSidebar =
    !isLegalOrErrorRoute &&
    route.tab !== 'trang-chu' &&
    route.tab !== 'gioi-thieu';

  // Hide heavy audio/Pinyin buttons on pure reading pages where no audio table exists
  const showHeaderAudioTools =
    route.tab !== 'tu-vung' &&
    !isLegalOrErrorRoute &&
    route.tab !== 'du-lich' &&
    route.tab !== 'du-hoc' &&
    route.tab !== 'gioi-thieu' &&
    !(route.tab === 'cam-nang' && route.guideTab === 'cong-cu');

  // Dynamic "Trong trang này" sidebar TOC for all Explore / Docs routes
  const sidebarTocItems = getExploreSidebarToc(route);

  return (
    <div
      data-pinyin={pinyinVisible ? 'visible' : 'hidden'}
      className="min-h-screen flex flex-col bg-[#f7f9f8] text-slate-900"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-emerald-800 focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Bỏ qua đến nội dung chính
      </a>

      <Header
        activeTab={route.tab}
        currentHash={currentPath}
        onNavigate={navigate}
        pinyinVisible={pinyinVisible}
        onTogglePinyin={handleTogglePinyin}
        showAudioTools={showHeaderAudioTools}
      />

      {breadcrumb && !isExploreRoute && (
        <Breadcrumb breadcrumb={breadcrumb} onNavigate={navigate} />
      )}

      <main id="main-content" className="flex-1">
        <ErrorBoundary resetKey={currentPath} onGoHome={handleGoHome}>
          {isNotFound ? (
            <NotFoundSection onNavigate={navigate} />
          ) : (
            <Suspense fallback={<SectionFallback />}>
              {route.tab === 'trang-chu' && (
                <HomeSection
                  onNavigate={navigate}
                  onOpenExam={setSelectedExam}
                  onDownloadExam={handleDownloadExam}
                />
              )}
              {route.tab === 'gioi-thieu' && (
                <IntroSection onNavigate={navigate} />
              )}
              {hasRightAdSidebar && (
                <ContentWithAdSidebar
                  routeKey={currentPath}
                  onNavigate={navigate}
                  onPreviewVignette={handlePreviewVignette}
                  tocItems={sidebarTocItems}
                >
                  {route.tab === 'giao-trinh' && (
                    <TextbooksSection
                      activeId={route.textbookId}
                      onChangeTextbook={(id) =>
                        navigate({ tab: 'giao-trinh', textbookId: id })
                      }
                      onSpeak={handleSpeak}
                      onDownloadSummary={handleDownloadTextbook}
                      onNavigate={navigate}
                    />
                  )}
                  {route.tab === 'tu-vung' && (
                    <VocabSection
                      levelFilter={route.vocabLevel}
                      onChangeLevel={(lvl) =>
                        navigate({ tab: 'tu-vung', vocabLevel: lvl })
                      }
                      onSpeak={handleSpeak}
                      pinyinVisible={pinyinVisible}
                      onTogglePinyin={handleTogglePinyin}
                    />
                  )}
                  {route.tab === 'bo-thu' && (
                    <RadicalsSection
                      viewMode={route.radicalMode}
                      onChangeViewMode={(mode) =>
                        navigate({ tab: 'bo-thu', radicalMode: mode })
                      }
                      onSelectRadical={setSelectedRadical}
                      onSpeak={handleSpeak}
                    />
                  )}
                  {route.tab === 'ngu-phap' && (
                    <GrammarSection
                      levelFilter={route.grammarLevel}
                      onChangeLevel={(lvl) =>
                        navigate({ tab: 'ngu-phap', grammarLevel: lvl })
                      }
                      onSpeak={handleSpeak}
                    />
                  )}
                  {route.tab === 'phat-am' && (
                    <PronunciationSection
                      subTab={route.pronunciationTab}
                      onChangeSubTab={(sub) =>
                        navigate({ tab: 'phat-am', pronunciationTab: sub })
                      }
                      onSpeak={handleSpeak}
                    />
                  )}
                  {route.tab === 'giao-tiep' && (
                    <DialogueSection
                      activeId={route.dialogueId}
                      onChangeTopic={(id) =>
                        navigate({ tab: 'giao-tiep', dialogueId: id })
                      }
                      onSpeak={handleSpeak}
                      onSpeakError={handleSpeakError}
                      pinyinVisible={pinyinVisible}
                      onTogglePinyin={handleTogglePinyin}
                    />
                  )}
                  {route.tab === 'de-thi-hsk' && (
                    <ExamsSection
                      levelFilter={route.examLevel}
                      onChangeLevel={(lvl) =>
                        navigate({ tab: 'de-thi-hsk', examLevel: lvl })
                      }
                      onOpenExam={setSelectedExam}
                      onDownloadExam={handleDownloadExam}
                    />
                  )}
                  {route.tab === 'cam-nang' && (
                    <SelfStudyGuideSection
                      subTab={route.guideTab}
                      onChangeSubTab={(sub) =>
                        navigate({ tab: 'cam-nang', guideTab: sub })
                      }
                      onSpeak={handleSpeak}
                      onNavigate={navigate}
                    />
                  )}
                  {route.tab === 'du-lich' && (
                    <TravelSection
                      subTab={route.travelTab}
                      onChangeSubTab={(sub) =>
                        navigate({ tab: 'du-lich', travelTab: sub })
                      }
                      onNavigate={navigate}
                    />
                  )}
                  {route.tab === 'du-hoc' && (
                    <StudyAbroadSection
                      subTab={route.studyTab}
                      onChangeSubTab={(sub) =>
                        navigate({ tab: 'du-hoc', studyTab: sub })
                      }
                      onNavigate={navigate}
                    />
                  )}
                </ContentWithAdSidebar>
              )}
              {route.tab === 'chinh-sach-bao-mat' && (
                <PrivacyPolicySection onNavigate={navigate} />
              )}
              {route.tab === 'dieu-khoan-su-dung' && (
                <TermsOfServiceSection onNavigate={navigate} />
              )}
              {route.tab === 'lien-he' && (
                <ContactSection onNavigate={navigate} />
              )}
            </Suspense>
          )}
        </ErrorBoundary>
      </main>

      {!isNotFound &&
        (route.tab === 'giao-trinh' ||
          route.tab === 'ngu-phap' ||
          route.tab === 'cam-nang' ||
          route.tab === 'du-lich' ||
          route.tab === 'du-hoc') && (
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-6">
            <AdSlot
              slotId={ADSENSE_SLOTS.footerMultiplex}
              variant="multiplex"
              routeKey={currentPath}
              placementLabel="Quảng cáo lưới đề xuất cuối bài viết (Multiplex)"
            />
          </div>
        )}

      <Footer onNavigate={navigate} />

      <ScrollToTopButton />

      <AdBottomAnchor
        hidden={isLegalOrErrorRoute || Boolean(selectedExam || selectedRadical)}
        routeKey={currentPath}
      />

      <AdVignetteOverlay isOpen={vignetteOpen} onClose={handleCloseVignette} />

      {selectedExam && (
        <Suspense fallback={null}>
          <ExamModal
            exam={selectedExam}
            onClose={handleCloseExam}
            onDownload={handleDownloadExam}
            onSpeak={handleSpeak}
          />
        </Suspense>
      )}

      {selectedRadical && (
        <Suspense fallback={null}>
          <RadicalModal
            radical={selectedRadical}
            onClose={handleCloseRadical}
            onSpeak={handleSpeak}
          />
        </Suspense>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AppShell />
    </ToastProvider>
  );
}
