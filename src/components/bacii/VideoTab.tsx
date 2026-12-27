import React, { useState, useMemo, useEffect } from 'react';
import { useApp, BaciiSubTab } from '../../context/AppContext';
import { ALL_EXTRACTED_LESSONS } from '../../data/extracted';
import { subjectsData } from '../../data/curriculum';
import {
  LessonVideoCandidate,
  LessonVideoData,
  StudyLesson,
  SubjectId,
} from '../../types';
import { MathText, toPlainText } from '../MathText';
import { SubjectLessonPicker } from './SubjectLessonPicker';
import { playSanctuaryChime } from '../../utils/sanctuaryEffects';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ListVideo,
  RefreshCw,
  Search,
  ShieldCheck,
  Video,
  SlidersHorizontal,
  X,
  AlertCircle,
} from 'lucide-react';

const LOCAL_LESSON_VIDEOS_KEY = 'bacii_master_lesson_videos_v1';

interface Props {
  onNavigateTab: (tab: BaciiSubTab, subjectId?: SubjectId) => void;
}

export const VideoTab: React.FC<Props> = ({ onNavigateTab }) => {
  const {
    language,
    selectedSubjectId,
    setSelectedSubjectId,
    focusedLessonId,
    setFocusedLessonId,
    completedLessons,
    customLessons,
    effectiveWeeklySchedule,
    scheduleConfig,
  } = useApp();

  const [viewStage, setViewStage] = useState<'picker' | 'player'>('picker');
  const [pickerStep, setPickerStep] = useState<'subjects' | 'lessons'>('subjects');
  const [pickerSubjectId, setPickerSubjectId] = useState<SubjectId | null>(null);
  const [activeLessonId, setActiveLessonId] = useState<string>('');

  const activeSubjectId: SubjectId = (selectedSubjectId as SubjectId) || 'math';
  const subjectMeta = subjectsData.find((s) => s.id === activeSubjectId) || subjectsData[0];

  const todayIdx = new Date().getDay();
  const todaySchedule =
    effectiveWeeklySchedule.find((d) => d.dayIndex === todayIdx) || effectiveWeeklySchedule[1];
  const schoolExamMode = scheduleConfig.schoolExamMode;

  const scheduledSubjectsToday: SubjectId[] = schoolExamMode.enabled
    ? [schoolExamMode.subjectId]
    : todaySchedule.isExamDay
    ? []
    : todaySchedule.slots.flatMap((s) => s.subjectIds);

  const subjectLessons = useMemo<StudyLesson[]>(() => {
    const base = ALL_EXTRACTED_LESSONS.filter((l) => l.subjectId === activeSubjectId);
    const separateCustom: StudyLesson[] = customLessons
      .filter((cl) => cl.subjectId === activeSubjectId && cl.integrationMode === 'separate_lesson')
      .map((cl) => ({
        id: cl.id,
        subjectId: cl.subjectId,
        chapterKm: 'មេរៀនបន្ថែមផ្ទាល់ខ្លួន',
        chapterEn: 'Custom Uploaded Lesson',
        titleKm: cl.titleKm,
        titleEn: cl.titleEn,
        sourceFileName: 'Student Upload',
        sourcePages: 'Custom Material',
        isStem: ['math', 'physics', 'chemistry', 'biology'].includes(cl.subjectId),
        isCustomUploaded: true,
        overviewKm: cl.notesKm,
        overviewEn: cl.notesEn,
        formulas: cl.formulas,
        exercises: cl.exercises,
      }));
    return [...base, ...separateCustom];
  }, [activeSubjectId, customLessons]);

  useEffect(() => {
    if (!focusedLessonId) return;
    const targetLesson =
      ALL_EXTRACTED_LESSONS.find((l) => l.id === focusedLessonId) ||
      customLessons.find((cl) => cl.id === focusedLessonId);
    if (targetLesson) {
      if (targetLesson.subjectId !== activeSubjectId) {
        setSelectedSubjectId(targetLesson.subjectId);
      }
      setActiveLessonId(targetLesson.id);
      setViewStage('player');
    }
    setFocusedLessonId(null);
  }, [focusedLessonId]);

  const activeLesson =
    subjectLessons.find((l) => l.id === activeLessonId) || subjectLessons[0] || null;

  const [lessonVideos, setLessonVideos] = useState<Record<string, LessonVideoData>>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_LESSON_VIDEOS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [selectedVideoByLesson, setSelectedVideoByLesson] = useState<
    Record<string, LessonVideoCandidate>
  >({});
  const [videoSearchMode, setVideoSearchMode] = useState<'video' | 'playlist'>('video');
  const [videoSearchPrefix, setVideoSearchPrefix] = useState<'auto' | 'bacii' | 'grade12'>('auto');
  const [videoPartInput, setVideoPartInput] = useState<string>('');
  const [activeVideoPart, setActiveVideoPart] = useState<number | null>(null);
  const [useCustomSearch, setUseCustomSearch] = useState<boolean>(false);
  const [customQueryInput, setCustomQueryInput] = useState<string>('');
  const [activeCustomQuery, setActiveCustomQuery] = useState<string>('');
  const [isLoadingVideo, setIsLoadingVideo] = useState(false);
  const [videoError, setVideoError] = useState<string | null>(null);

  const getVideoCacheKey = (
    lessonId: string,
    mode: 'video' | 'playlist' = videoSearchMode,
    prefix: 'auto' | 'bacii' | 'grade12' = videoSearchPrefix,
    partNum: number | null = activeVideoPart,
    customQ: string = useCustomSearch ? activeCustomQuery : ''
  ) =>
    customQ.trim()
      ? `${lessonId}__${mode}__custom=${customQ.trim().toLowerCase()}`
      : `${lessonId}__${mode}__${prefix}__${partNum ?? 'all'}`;

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_LESSON_VIDEOS_KEY, JSON.stringify(lessonVideos));
    } catch {}
  }, [lessonVideos]);

  const buildDefaultQueryString = (lesson: StudyLesson | null) => {
    if (!lesson) return '';
    const cleanKm = (lesson.titleKm || lesson.titleEn || '').replace(/[()៖]/g, ' ').trim();
    const partSuffix = activeVideoPart !== null ? ` ភាគ ${activeVideoPart}` : '';
    if (videoSearchPrefix === 'bacii') return `បាក់ឌុប ${cleanKm}${partSuffix}`;
    if (videoSearchPrefix === 'grade12') return `ថ្នាក់ទី១២ ${cleanKm}${partSuffix}`;
    return `ថ្នាក់ទី១២ ${cleanKm}${partSuffix} បាក់ឌុប`;
  };

  useEffect(() => {
    setVideoError(null);
    setVideoPartInput('');
    setActiveVideoPart(null);
    setUseCustomSearch(false);
    setCustomQueryInput('');
    setActiveCustomQuery('');
  }, [activeLessonId]);

  const fetchLessonVideo = async (
    lesson: StudyLesson,
    forceRefresh = false,
    overrides?: {
      mode?: 'video' | 'playlist';
      prefix?: 'auto' | 'bacii' | 'grade12';
      partNumber?: number | null;
      customQuery?: string;
    }
  ) => {
    if (!lesson) return;
    const targetMode = overrides?.mode ?? videoSearchMode;
    const targetPrefix = overrides?.prefix ?? videoSearchPrefix;
    const targetPart =
      overrides && 'partNumber' in overrides ? (overrides.partNumber ?? null) : activeVideoPart;
    const targetCustomQuery =
      overrides && 'customQuery' in overrides
        ? (overrides.customQuery ?? '').trim()
        : useCustomSearch
        ? activeCustomQuery.trim()
        : '';

    const cacheKey = getVideoCacheKey(
      lesson.id,
      targetMode,
      targetPrefix,
      targetPart,
      targetCustomQuery
    );

    if (!forceRefresh && lessonVideos[cacheKey]) {
      return;
    }
    setIsLoadingVideo(true);
    setVideoError(null);
    try {
      const currentData = lessonVideos[cacheKey];
      const excludeVideoIds =
        forceRefresh && currentData
          ? [currentData.primaryVideo.videoId, ...currentData.alternatives.map((a) => a.videoId)]
          : [];
      const resp = await fetch('/api/ai/lesson-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonId: lesson.id,
          subjectId: lesson.subjectId,
          lessonTitleKm: lesson.titleKm,
          lessonTitleEn: lesson.titleEn,
          overviewEn: lesson.overviewEn,
          mode: targetMode,
          searchPrefix: targetPrefix,
          partNumber: targetPart,
          ...(targetCustomQuery ? { customQuery: targetCustomQuery } : {}),
          forceRefresh,
          excludeVideoIds,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Could not locate a verified video for this lesson.');
      }
      setLessonVideos((prev) => ({ ...prev, [cacheKey]: data }));
      setSelectedVideoByLesson((prev) => ({ ...prev, [cacheKey]: data.primaryVideo }));
    } catch (err) {
      setVideoError(err instanceof Error ? err.message : 'Failed to load lesson video.');
    } finally {
      setIsLoadingVideo(false);
    }
  };

  useEffect(() => {
    if (viewStage !== 'player' || !activeLesson || isLoadingVideo) return;
    const effectiveCustom = useCustomSearch ? activeCustomQuery.trim() : '';
    const cacheKey = getVideoCacheKey(
      activeLesson.id,
      videoSearchMode,
      videoSearchPrefix,
      activeVideoPart,
      effectiveCustom
    );
    if (!lessonVideos[cacheKey]) {
      void fetchLessonVideo(activeLesson, false, {
        mode: videoSearchMode,
        prefix: videoSearchPrefix,
        partNumber: activeVideoPart,
        customQuery: effectiveCustom,
      });
    }
  }, [
    viewStage,
    activeLesson?.id,
    videoSearchMode,
    videoSearchPrefix,
    activeVideoPart,
    useCustomSearch,
    activeCustomQuery,
  ]);

  const applyCustomPartSearch = (partVal: number | null) => {
    if (!activeLesson) return;
    const normalized = partVal !== null && partVal >= 1 ? Math.min(50, Math.round(partVal)) : null;
    setActiveVideoPart(normalized);
    setVideoPartInput(normalized !== null ? String(normalized) : '');
    if (useCustomSearch) {
      setUseCustomSearch(false);
      setActiveCustomQuery('');
    }
    const cacheKey = getVideoCacheKey(
      activeLesson.id,
      videoSearchMode,
      videoSearchPrefix,
      normalized,
      ''
    );
    if (!lessonVideos[cacheKey]) {
      void fetchLessonVideo(activeLesson, false, {
        mode: videoSearchMode,
        prefix: videoSearchPrefix,
        partNumber: normalized,
        customQuery: '',
      });
    }
  };

  const handlePickLesson = (subId: SubjectId, lessonId: string) => {
    setSelectedSubjectId(subId);
    setActiveLessonId(lessonId);
    setViewStage('player');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (viewStage === 'picker' || !activeLesson) {
    return (
      <SubjectLessonPicker
        mode="video"
        language={language}
        completedLessons={completedLessons}
        customLessons={customLessons}
        scheduledSubjectsToday={scheduledSubjectsToday}
        todayLabel={
          !todaySchedule.isExamDay
            ? language === 'km'
              ? `កាលវិភាគថ្ងៃ${todaySchedule.dayNameKm}`
              : `${todaySchedule.dayNameEn} Schedule`
            : undefined
        }
        initialSubjectId={pickerSubjectId}
        initialStep={pickerStep}
        onSelectLesson={handlePickLesson}
      />
    );
  }

  const currentCacheKey = getVideoCacheKey(
    activeLesson.id,
    videoSearchMode,
    videoSearchPrefix,
    activeVideoPart,
    useCustomSearch ? activeCustomQuery : ''
  );
  const activeVData = lessonVideos[currentCacheKey];

  return (
    <div className="page-enter">
      {/* Top Bar */}
      <div className="reader-toolbar glass no-print">
        <button
          type="button"
          onClick={() => {
            playSanctuaryChime('tab');
            setPickerSubjectId(activeSubjectId);
            setPickerStep('lessons');
            setViewStage('picker');
          }}
          className="btn btn-sm"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>{language === 'km' ? 'មេរៀនទាំងអស់' : 'Lessons'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playSanctuaryChime('tab');
            setPickerSubjectId(null);
            setPickerStep('subjects');
            setViewStage('picker');
          }}
          className="btn btn-sm btn-ghost"
        >
          {language === 'km' ? 'មុខវិជ្ជា' : 'Subjects'}
        </button>

        <span className="grow" />

        <select
          aria-label={language === 'km' ? 'ជ្រើសរើសមេរៀនផ្សេង' : 'Switch lesson'}
          value={activeLesson.id}
          onChange={(e) => {
            playSanctuaryChime('tab');
            setActiveLessonId(e.target.value);
          }}
          className="field select"
          style={{ padding: '6px 30px 6px 12px', width: 'auto', maxWidth: 210 }}
        >
          {subjectLessons.map((l, idx) => (
            <option key={l.id} value={l.id}>
              {idx + 1}. {toPlainText(language === 'km' ? l.titleKm : l.titleEn)}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => {
            setFocusedLessonId(activeLesson.id);
            onNavigateTab('study', activeSubjectId);
          }}
          className="btn btn-sm btn-primary"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>{language === 'km' ? 'អានសង្ខេបមេរៀន' : 'Open Lesson Notes'}</span>
        </button>
      </div>

      {/* Page Head */}
      <div className="page-head">
        <div>
          <span className="eyebrow">
            <Video className="w-3.5 h-3.5" />
            <span>
              {language === 'km' ? subjectMeta.nameKm : subjectMeta.nameEn} ·{' '}
              <MathText text={language === 'km' ? activeLesson.chapterKm : activeLesson.chapterEn} />
            </span>
          </span>
          <h1 style={{ marginTop: 6 }}>
            <MathText text={language === 'km' ? activeLesson.titleKm : activeLesson.titleEn} />
          </h1>
          <p>
            {language === 'km'
              ? 'ស្វែងរកវីដេអូពន្យល់មេរៀន បញ្ជីចាក់ពេញ ឬស្វែងរកតាមភាគ និងពាក្យគន្លឹះផ្ទាល់ខ្លួន។'
              : 'Browse curated lesson videos, full Khmer playlists, specific part numbers, or custom searches.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => void fetchLessonVideo(activeLesson, true)}
          disabled={isLoadingVideo}
          className="btn"
        >
          <RefreshCw className={`w-4 h-4 ${isLoadingVideo ? 'animate-spin' : ''}`} />
          <span>
            {videoSearchMode === 'playlist'
              ? language === 'km'
                ? 'រក Playlist ផ្សេង'
                : 'Refresh Playlist'
              : language === 'km'
              ? 'រកវីដេអូផ្សេង'
              : 'Refresh Video'}
          </span>
        </button>
      </div>

      {/* Control Strip */}
      <div className="video-bar glass">
        <div className="seg" role="tablist" aria-label="Video mode">
          <button
            type="button"
            role="tab"
            aria-selected={videoSearchMode === 'video'}
            className={videoSearchMode === 'video' ? 'active' : ''}
            onClick={() => setVideoSearchMode('video')}
          >
            {language === 'km' ? 'វីដេអូតាមភាគ' : 'Single Video'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={videoSearchMode === 'playlist'}
            className={videoSearchMode === 'playlist' ? 'active' : ''}
            onClick={() => setVideoSearchMode('playlist')}
          >
            {language === 'km' ? 'បញ្ជីចាក់ពេញ' : 'Full Playlist'}
          </button>
        </div>

        <div className="row wrap" style={{ gap: 6 }}>
          {(
            [
              { id: 'auto', km: 'ទាំងពីរ', en: 'Both' },
              { id: 'bacii', km: 'បាក់ឌុប', en: 'បាក់ឌុប' },
              { id: 'grade12', km: 'ថ្នាក់ទី១២', en: 'ថ្នាក់ទី១២' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setVideoSearchPrefix(opt.id)}
              className={`chip ${videoSearchPrefix === opt.id ? 'active' : ''}`}
            >
              {language === 'km' ? opt.km : opt.en}
            </button>
          ))}
        </div>

        <div className="row wrap" style={{ gap: 4 }}>
          <span className="tiny muted">{language === 'km' ? 'ភាគ' : 'Part'}</span>
          <button
            type="button"
            className={`chip ${activeVideoPart === null ? 'active' : ''}`}
            onClick={() => applyCustomPartSearch(null)}
          >
            {language === 'km' ? 'ទាំងអស់' : 'All'}
          </button>
          {[1, 2, 3, 4].map((p) => (
            <button
              key={p}
              type="button"
              className={`chip ${activeVideoPart === p ? 'active' : ''}`}
              onClick={() => applyCustomPartSearch(p)}
            >
              <MathText text={`$${p}$`} />
            </button>
          ))}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const num = Number(videoPartInput.trim());
              if (!Number.isNaN(num) && num >= 1) {
                applyCustomPartSearch(num);
              } else if (videoPartInput.trim() === '') {
                applyCustomPartSearch(null);
              }
            }}
            className="row"
            style={{ gap: 4 }}
          >
            <input
              type="number"
              min={1}
              max={50}
              value={videoPartInput}
              onChange={(e) => setVideoPartInput(e.target.value)}
              placeholder="#"
              aria-label={language === 'km' ? 'លេខភាគ' : 'Part number'}
              className="field mono"
              style={{ width: 64, padding: '6px 8px', textAlign: 'center' }}
            />
            <button
              type="submit"
              disabled={isLoadingVideo}
              className="btn-icon"
              style={{ width: 34, height: 34, minWidth: 34 }}
              aria-label={language === 'km' ? 'ស្វែងរកភាគ' : 'Go to part'}
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        <span className="grow" />

        <button
          type="button"
          onClick={() => {
            const nextOn = !useCustomSearch;
            setUseCustomSearch(nextOn);
            if (nextOn) {
              const seed = activeVData?.searchQuery || buildDefaultQueryString(activeLesson);
              setCustomQueryInput(seed);
            } else {
              setActiveCustomQuery('');
            }
          }}
          className={`btn btn-sm ${useCustomSearch ? 'btn-primary' : ''}`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>{language === 'km' ? 'ស្វែងរកតាមចិត្ត' : 'Custom search'}</span>
        </button>
      </div>

      {/* Optional Custom Search Composer */}
      {useCustomSearch && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const trimmed = customQueryInput.trim();
            if (!trimmed || !activeLesson) return;
            setActiveCustomQuery(trimmed);
            void fetchLessonVideo(activeLesson, true, {
              mode: videoSearchMode,
              prefix: videoSearchPrefix,
              partNumber: activeVideoPart,
              customQuery: trimmed,
            });
          }}
          className="composer glass"
        >
          <span className="icon-circle" style={{ width: 34, height: 34, minWidth: 34 }}>
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={customQueryInput}
            onChange={(e) => setCustomQueryInput(e.target.value)}
            placeholder={
              language === 'km'
                ? 'វាយពាក្យស្វែងរក YouTube (ឧ. ថ្នាក់ទី១២ លីមីត គ្រូ...)'
                : 'Enter custom YouTube search keywords...'
            }
            className="field"
          />
          {customQueryInput && (
            <button
              type="button"
              onClick={() => setCustomQueryInput('')}
              aria-label="Clear search"
              className="btn-icon"
              style={{ width: 34, height: 34, minWidth: 34 }}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="submit"
            disabled={isLoadingVideo || !customQueryInput.trim()}
            className="btn btn-primary"
          >
            <Search className="w-3.5 h-3.5" />
            <span>{language === 'km' ? 'ស្វែងរក' : 'Search'}</span>
          </button>
        </form>
      )}

      {/* Loading Skeleton */}
      {isLoadingVideo && (
        <div className="card mt-3">
          <div className="skeleton" style={{ height: 380, borderRadius: 26 }} />
          <div className="row mt-3" style={{ gap: 12 }}>
            <div className="skeleton" style={{ height: 20, width: 180 }} />
            <div className="skeleton" style={{ height: 20, width: 110 }} />
            <div className="skeleton" style={{ height: 20, width: 140 }} />
          </div>
        </div>
      )}

      {/* Error Banner */}
      {videoError && !isLoadingVideo && (
        <div className="dim-message mt-2" role="alert">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span className="grow">{videoError}</span>
          {activeVideoPart !== null && (
            <button
              type="button"
              onClick={() => applyCustomPartSearch(null)}
              className="btn btn-sm"
            >
              {language === 'km' ? 'បង្ហាញមេរៀនទូទៅ' : 'Clear Part Filter'}
            </button>
          )}
          <button
            type="button"
            onClick={() => void fetchLessonVideo(activeLesson, true)}
            className="btn btn-sm btn-primary"
          >
            {language === 'km' ? 'ព្យាយាមម្ដងទៀត' : 'Retry'}
          </button>
        </div>
      )}

      {/* Active Player Card */}
      {!isLoadingVideo &&
        (() => {
          const vData = activeVData;
          if (!vData) return null;
          const activeVideo = selectedVideoByLesson[currentCacheKey] || vData.primaryVideo;
          const allChoices = [vData.primaryVideo, ...(vData.alternatives || [])];
          const alternatives = allChoices.filter((c) => c.videoId !== activeVideo.videoId);

          return (
            <>
              <div className="card mt-3" style={{ padding: 14 }}>
                <div className="player-frame">
                  <iframe
                    key={`${activeVideo.videoId}-${activeVideo.isPlaylist ? 'pl' : 'vid'}`}
                    src={activeVideo.embedUrl}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>

                <div className="row between wrap gap-2 mt-3">
                  <div className="col" style={{ gap: 6, minWidth: 0, flex: '1 1 280px' }}>
                    <div className="row wrap" style={{ gap: 8 }}>
                      <strong>
                        <MathText text={activeVideo.title} />
                      </strong>
                      {activeVideo.isPlaylist && (
                        <span className="chip coral">
                          <ListVideo className="w-3.5 h-3.5" />
                          <span>{language === 'km' ? 'បញ្ជីចាក់ពេញ' : 'Full Playlist'}</span>
                        </span>
                      )}
                      {activeVideo.isTrustedChannel && (
                        <span className="chip coral">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>
                            {language === 'km' ? 'ឆានែលទុកចិត្ត' : 'Trusted Channel'}
                          </span>
                        </span>
                      )}
                    </div>
                    <div className="small muted">
                      {activeVideo.channelName} ·{' '}
                      <MathText
                        text={
                          language === 'km'
                            ? activeVideo.relevanceReasonKm
                            : activeVideo.relevanceReasonEn
                        }
                      />
                    </div>
                    <div className="tiny muted mono">
                      {language === 'km' ? 'ពាក្យស្វែងរក៖ ' : 'Query: '}
                      {vData.searchQuery}
                    </div>
                  </div>

                  {videoSearchMode === 'video' && (
                    <div className="row" style={{ gap: 6 }}>
                      {activeVideoPart !== null && activeVideoPart > 1 && (
                        <button
                          type="button"
                          onClick={() => applyCustomPartSearch(activeVideoPart - 1)}
                          className="btn btn-sm"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                          <span>
                            {language === 'km'
                              ? `ភាគ ${activeVideoPart - 1}`
                              : `Part ${activeVideoPart - 1}`}
                          </span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => applyCustomPartSearch((activeVideoPart || 0) + 1)}
                        className="btn btn-sm btn-primary"
                      >
                        <span>
                          {language === 'km'
                            ? `បន្តទៅ ភាគ ${(activeVideoPart || 0) + 1}`
                            : `Next: Part ${(activeVideoPart || 0) + 1}`}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {alternatives.length > 0 && (
                <section className="section">
                  <div className="section-head">
                    <h2>
                      {activeVideo.isPlaylist
                        ? language === 'km'
                          ? 'បញ្ជីចាក់ផ្សេងទៀត'
                          : 'Alternative Playlists'
                        : language === 'km'
                        ? 'វីដេអូពាក់ព័ន្ធផ្សេងទៀត'
                        : 'Alternative Videos'}
                    </h2>
                  </div>

                  <div className="alt-grid">
                    {alternatives.map((choice) => (
                      <button
                        key={choice.videoId}
                        type="button"
                        onClick={() =>
                          setSelectedVideoByLesson((prev) => ({
                            ...prev,
                            [currentCacheKey]: choice,
                          }))
                        }
                        className="alt-card glass"
                      >
                        <div
                          className="alt-thumb"
                          style={
                            choice.thumbnailUrl
                              ? {
                                  backgroundImage: `url(${choice.thumbnailUrl})`,
                                  backgroundSize: 'cover',
                                  backgroundPosition: 'center',
                                }
                              : undefined
                          }
                        />
                        <strong className="small" style={{ lineHeight: 1.35 }}>
                          <MathText text={choice.title} />
                        </strong>
                        <span className="tiny muted inline-flex items-center gap-1">
                          {choice.isPlaylist && <ListVideo className="w-3 h-3 shrink-0" />}
                          <span>{choice.channelName}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </>
          );
        })()}
    </div>
  );
};
