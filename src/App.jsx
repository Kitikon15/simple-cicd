import { useCallback, useEffect, useRef, useState } from 'react';
import {
  cats,
  categoryIcons,
  colors,
  content,
  formatDate,
  getQuestion,
  getSample,
  loadDb,
  saveDb,
  scores,
  translate,
} from './data/interviewData';
import { Icon, Logo } from './components/Icons';
import OrbArt from './components/OrbArt';
import ConfirmDialog from './components/ConfirmDialog';

const NAV_ITEMS = ['Home', 'Practice', 'History', 'Account'];

function getInitials(name) {
  return String(name || '')
    .trim()
    .split(/\s+/)
    .map((part) => part[0] || '')
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function LanguageControls({ locale, label, onSetLocale }) {
  return (
    <div className="languages" role="group" aria-label={label}>
      {['th', 'en'].map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={locale === l}
          onClick={() => onSetLocale(l, false)}
        >
          {l === 'th' ? 'ไทย' : 'English'}
        </button>
      ))}
    </div>
  );
}

function CategoryBadge({ categoryIndex }) {
  return (
    <span className="ico" style={{ color: colors[categoryIndex] }}>
      <Icon name={categoryIcons[categoryIndex]} />
    </span>
  );
}

export default function App() {
  const [db, setDb] = useState(() => loadDb());
  const [saved, setSaved] = useState(() => {
    const initial = loadDb();
    return saveDb(initial);
  });
  const [page, setPage] = useState('Home');
  const [cat, setCat] = useState(0);
  const [idx, setIdx] = useState(0);
  const [busyKey, setBusyKey] = useState('preparing');
  const [dialogState, setDialogState] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [nameDraft, setNameDraft] = useState(() => loadDb().name);
  const [viewKey, setViewKey] = useState(0);

  const mainRef = useRef(null);
  const answerRef = useRef(null);
  const nameInputRef = useRef(null);
  const tokenRef = useRef(0);
  const busyTimerRef = useRef(null);
  const dialogOpenRef = useRef(false);
  const pendingFocusRef = useRef(null);

  const d = db.draft || null;
  const isSessionChrome = page === 'Session' || page === 'Review' || page === 'Busy';
  const t = useCallback(
    (key, params = {}) => translate(db.locale, key, params),
    [db.locale]
  );

  // Sync dialog open state ref for busy timer pausing
  useEffect(() => {
    dialogOpenRef.current = Boolean(dialogState);
  }, [dialogState]);

  // Sync document metadata & dark/light body class
  useEffect(() => {
    document.documentElement.lang = db.locale;
    document.title = translate(db.locale, 'title');
    document.body.classList.toggle('light', Boolean(db.light));
  }, [db.locale, db.light]);

  // Persist db changes cleanly to localStorage under ix-demo-v1
  const commitDb = useCallback((updater) => {
    setDb((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      const ok = saveDb(next);
      setSaved(ok);
      return next;
    });
  }, []);

  // Restore focus & scroll after locale switch
  useEffect(() => {
    const pending = pendingFocusRef.current;
    if (!pending) return;
    pendingFocusRef.current = null;

    if (pending.focusId) {
      const el = document.getElementById(pending.focusId);
      el?.focus();
      if (pending.selection && el && 'setSelectionRange' in el) {
        try {
          el.setSelectionRange(pending.selection[0], pending.selection[1]);
        } catch {
          // Ignore selection errors on unsupported input types
        }
      }
    } else {
      const container = pending.inDialog
        ? document.querySelector('dialog')
        : document;
      container?.querySelector(`.languages button[lang="${db.locale}"]`)?.focus();
    }
    window.scrollTo(0, pending.scrollY);
  }, [db.locale]);

  // Cleanup busy timer on unmount
  useEffect(() => {
    return () => {
      if (busyTimerRef.current) clearTimeout(busyTimerRef.current);
    };
  }, []);

  const navigate = useCallback((nextPage) => {
    tokenRef.current += 1;
    if (busyTimerRef.current) {
      clearTimeout(busyTimerRef.current);
      busyTimerRef.current = null;
    }
    setPage(nextPage);
    setViewKey((k) => k + 1);
    window.scrollTo(0, 0);
  }, []);

  const handleSetLocale = useCallback(
    (nextLocale, inDialog = false) => {
      if (!['th', 'en'].includes(nextLocale) || nextLocale === db.locale) return;
      const active = document.activeElement;
      const focusId = active?.id || null;
      const selection =
        active && 'selectionStart' in active && typeof active.selectionStart === 'number'
          ? [active.selectionStart, active.selectionEnd]
          : null;
      pendingFocusRef.current = {
        focusId,
        selection,
        inDialog: Boolean(inDialog || dialogState),
        scrollY: window.scrollY,
      };
      commitDb((prev) => ({ ...prev, locale: nextLocale }));
    },
    [commitDb, db.locale, dialogState]
  );

  const handleToggleTheme = useCallback(() => {
    commitDb((prev) => ({ ...prev, light: !prev.light }));
  }, [commitDb]);

  const openDialog = useCallback((state) => {
    setDialogState(state);
  }, []);

  const closeDialog = useCallback(() => {
    setDialogState(null);
  }, []);

  const acceptDialog = useCallback(() => {
    const action = dialogState?.action;
    setDialogState(null);
    if (action) action();
  }, [dialogState]);

  const waitFor = useCallback(
    (key, done, ms) => {
      setBusyKey(key);
      navigate('Busy');
      const currentJob = tokenRef.current;

      const finish = () => {
        if (currentJob !== tokenRef.current) return;
        if (dialogOpenRef.current) {
          busyTimerRef.current = setTimeout(finish, 150);
          return;
        }
        busyTimerRef.current = null;
        done();
      };

      busyTimerRef.current = setTimeout(finish, ms);
    },
    [navigate]
  );

  const confirmStart = () => {
    const selectedCategory = cat;
    openDialog({
      category: selectedCategory,
      body: 'startHelp',
      warning: d ? 'replaceDraftHelp' : null,
      label: d ? 'replaceDraft' : 'startInterview',
      action: () => {
        commitDb((prev) => ({
          ...prev,
          draft: {
            c: selectedCategory,
            i: 0,
            a: ['', ''],
            questionLocales: [null, null],
          },
        }));
        navigate('Session');
      },
    });
  };

  const handleLeave = () => {
    openDialog({
      title: 'leaveTitle',
      body: saved ? 'leaveHelp' : 'leaveTab',
      label: 'saveExit',
      action: () => navigate('Home'),
    });
  };

  const handleAnswerChange = (value) => {
    commitDb((prev) => {
      if (!prev.draft) return prev;
      const nextAnswers = [...prev.draft.a];
      nextAnswers[prev.draft.i] = value;
      return {
        ...prev,
        draft: {
          ...prev.draft,
          a: nextAnswers,
        },
      };
    });
  };

  const fillSample = () => {
    if (!d) return;
    const applySample = () => {
      const sampleText = getSample(d.c, d.i, db.locale);
      handleAnswerChange(sampleText);
      requestAnimationFrame(() => answerRef.current?.focus());
    };
    if (d.a[d.i].length > 0) {
      openDialog({
        title: 'replaceTitle',
        body: 'replaceHelp',
        label: 'replace',
        action: applySample,
      });
    } else {
      applySample();
    }
  };

  const handleEditQuestion = (questionIndex) => {
    commitDb((prev) => {
      if (!prev.draft) return prev;
      return {
        ...prev,
        draft: {
          ...prev.draft,
          i: questionIndex,
        },
      };
    });
    navigate('Session');
  };

  const handleNext = () => {
    if (!d || !d.a[d.i].trim() || dialogState) return;
    commitDb((prev) => {
      if (!prev.draft) return prev;
      const nextLocales = [...prev.draft.questionLocales];
      if (!nextLocales[prev.draft.i]) {
        nextLocales[prev.draft.i] = prev.locale;
      }
      return {
        ...prev,
        draft: {
          ...prev.draft,
          questionLocales: nextLocales,
        },
      };
    });
    if (d.i) {
      navigate('Review');
    } else {
      waitFor('preparing', () => handleEditQuestion(1), 1350);
    }
  };

  const handleSubmit = () => {
    if (page !== 'Review' || !d) return;
    const submittedDraft = {
      ...d,
      a: [...d.a],
      questionLocales: [...d.questionLocales],
      date: new Date().toISOString(),
    };
    waitFor(
      'analyzing',
      () => {
        commitDb((prev) => {
          const next = {
            ...prev,
            records: [submittedDraft, ...prev.records],
          };
          delete next.draft;
          return next;
        });
        setIdx(0);
        navigate('Result');
      },
      3300
    );
  };

  const handleRemoveRecord = () => {
    const targetRecord = db.records[idx];
    if (!targetRecord) return;
    openDialog({
      title: 'deleteTitle',
      body: 'deleteHelp',
      label: 'delete',
      action: () => {
        commitDb((prev) => ({
          ...prev,
          records: prev.records.filter((_, recordIndex) => recordIndex !== idx),
        }));
        navigate('History');
      },
    });
  };

  const handleUpdateName = () => {
    const cleaned = nameDraft.trim().replace(/\s+/g, ' ');
    if (!cleaned) {
      nameInputRef.current?.focus();
      return;
    }
    setNameDraft(cleaned);
    commitDb((prev) => ({ ...prev, name: cleaned }));
    navigate('Home');
  };

  // Shared UI render helpers
  const renderTiles = () => (
    <div className="grid">
      {cats.map((categoryName, i) => {
        const isSelected = page === 'Practice' && cat === i;
        return (
          <button
            key={categoryName}
            type="button"
            className={`tile${isSelected ? ' selected' : ''}`}
            onClick={() => {
              setCat(i);
              navigate('Practice');
            }}
          >
            <div className="row">
              <CategoryBadge categoryIndex={i} />
              <Icon name={isSelected ? 'check' : 'up'} />
            </div>
            <h3>{categoryName}</h3>
            <small>{content[db.locale].sub[i]}</small>
          </button>
        );
      })}
    </div>
  );

  const renderResume = () =>
    d ? (
      <section>
        <button
          type="button"
          className="item"
          onClick={() => navigate('Session')}
        >
          <CategoryBadge categoryIndex={d.c} />
          <div>
            {t('resume')}
            <small>
              {cats[d.c]} · {t('question', { n: d.i + 1, total: 2 })}
            </small>
          </div>
          <Icon name="go" />
        </button>
      </section>
    ) : null;

  const renderRecords = (limit = Infinity, applyFilter = false) => {
    const query = search.toLowerCase().trim();
    const visibleItems = db.records
      .map((record, originalIndex) => ({ record, originalIndex }))
      .slice(0, limit)
      .filter(({ record }) => {
        if (!applyFilter) return true;
        const formatted = formatDate(record.date, db.locale);
        const hay = [
          cats[record.c],
          ...['th', 'en'].flatMap((l) => [
            content[l].aliases[record.c],
            content[l].sub[record.c],
          ]),
          formatted,
          t('text'),
          t('done'),
          '82/100',
        ]
          .join(' ')
          .toLowerCase();
        const matchesSearch = hay.includes(query);
        const matchesCat = filter === '' || record.c === Number(filter);
        return matchesSearch && matchesCat;
      });

    if (db.records.length === 0) {
      return <p>{t('empty')}</p>;
    }

    if (applyFilter && visibleItems.length === 0) {
      return <p id="empty">{t('noMatch')}</p>;
    }

    return visibleItems.map(({ record, originalIndex }) => (
      <button
        key={`${record.c}-${record.date}-${originalIndex}`}
        type="button"
        data-category={record.c}
        className="item"
        onClick={() => {
          setIdx(originalIndex);
          navigate('Result');
        }}
      >
        <CategoryBadge categoryIndex={record.c} />
        <div>
          {cats[record.c]}
          <small>
            {formatDate(record.date, db.locale)} · {t('text')}
          </small>
        </div>
        <span className="badge">{t('done')}</span>
        <b>
          82
          <small>/100</small>
        </b>
        <Icon name="go" />
      </button>
    ));
  };

  const renderAnswers = (record, editable) =>
    record.a.map((answerText, i) => (
      <section key={i} className="panel">
        <div className="row">
          <div className="tag">{t('question', { n: i + 1, total: 2 })}</div>
          {editable && (
            <button
              type="button"
              className="link"
              onClick={() => handleEditQuestion(i)}
            >
              {t('edit')}
            </button>
          )}
        </div>
        <h3>{getQuestion(record.c, i, record.questionLocales?.[i] || 'en')}</h3>
        <div className="answer">{answerText}</div>
      </section>
    ));

  const renderPage = () => {
    switch (page) {
      case 'Home':
        return (
          <>
            <div className="row welcome">
              <h1>{t('welcome', { name: db.name.split(' ')[0] })}</h1>
              <small>{t('completed', { n: db.records.length })}</small>
            </div>
            <div className="hero">
              <OrbArt wide light={db.light} />
              <div className="tag">
                <Icon name="star" />
                {t('ai')}
              </div>
              <h2>
                {t('hero')}
                <br />
                <span className="gradient">{t('hero2')}</span>
              </h2>
              <p>{t('intro')}</p>
              <div className="tools">
                <button
                  type="button"
                  className="primary"
                  onClick={() => navigate('Practice')}
                >
                  {t('start')}
                  <Icon name="go" />
                </button>
                <small>
                  <Icon name="Practice" />
                  {t('text')}
                </small>
              </div>
            </div>
            {renderResume()}
            <section>
              <h2>{t('explore')}</h2>
              {renderTiles()}
            </section>
            <section>
              <div className="row">
                <h2>{t('recent')}</h2>
                <button
                  type="button"
                  className="link"
                  onClick={() => navigate('History')}
                >
                  {t('history')}
                  <Icon name="go" />
                </button>
              </div>
              {renderRecords(2)}
            </section>
          </>
        );

      case 'Practice':
        return (
          <>
            <h1>{t('choose')}</h1>
            <p>{t('chooseHelp')}</p>
            <div className="split">
              {renderTiles()}
              <div className="panel">
                <div className="tag">{t('yourInterview')}</div>
                <h2 style={{ marginTop: 15 }}>{cats[cat]}</h2>
                {[
                  ['format', 'text'],
                  ['length', 'two'],
                  ['feedback', 'rubric'],
                ].map(([k, v]) => (
                  <div key={k} className="row">
                    <small>{t(k)}</small>
                    {t(v)}
                  </div>
                ))}
                <button type="button" className="primary" onClick={confirmStart}>
                  {t('reviewInterview')}
                  <Icon name="go" />
                </button>
              </div>
            </div>
            {renderResume()}
          </>
        );

      case 'Session': {
        if (!d) return null;
        const currentAnswer = d.a[d.i];
        return (
          <div className="room">
            <div className="row">
              <small>{cats[d.c]}</small>
              <small>{t('question', { n: d.i + 1, total: 2 })}</small>
            </div>
            <div className="stage">
              <OrbArt light={db.light} />
            </div>
            <div className="tag">
              <Icon name="star" />
              {t('interviewer')}
            </div>
            <h1>{getQuestion(d.c, d.i, d.questionLocales[d.i] || db.locale)}</h1>
            <div className="narrow">
              <button type="button" className="link" onClick={fillSample}>
                <Icon name="star" />
                {t('sample')}
              </button>
              <div className="compose">
                <textarea
                  ref={answerRef}
                  id="answer"
                  aria-label={t('answer')}
                  maxLength={3000}
                  placeholder={t('placeholder')}
                  value={currentAnswer}
                  onChange={(e) => handleAnswerChange(e.target.value)}
                  onKeyDown={(e) => {
                    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                      e.preventDefault();
                      handleNext();
                    }
                  }}
                />
                <div className="row">
                  <small id="status" role="status">
                    {currentAnswer.length} / 3000
                    {currentAnswer ? ` · ${t(saved ? 'saved' : 'inTab')}` : ''}
                  </small>
                  <button
                    type="button"
                    className="primary"
                    disabled={!currentAnswer.trim()}
                    onClick={handleNext}
                  >
                    {t(d.i ? 'review' : 'send')}
                    <Icon name="go" />
                  </button>
                </div>
              </div>
              {d.i ? (
                <button
                  type="button"
                  className="link"
                  onClick={() => handleEditQuestion(0)}
                >
                  {t('previous')}
                </button>
              ) : (
                <small>{t('shortcut')}</small>
              )}
            </div>
          </div>
        );
      }

      case 'Busy':
        return (
          <div className="room busy" role="status">
            <div className="stage">
              <OrbArt busy light={db.light} />
            </div>
            <h1>{t(busyKey)}</h1>
            <small>{t('processing')}</small>
          </div>
        );

      case 'Review':
        if (!d) return null;
        return (
          <div className="narrow">
            <h1>{t('reviewTitle')}</h1>
            <p>
              {cats[d.c]} · {t('reviewHelp')}
            </p>
            {renderAnswers(d, true)}
            <div className="tools actions">
              <button
                type="button"
                className="ghost"
                onClick={() => handleEditQuestion(1)}
              >
                {t('back')}
              </button>
              <button type="button" className="primary" onClick={handleSubmit}>
                {t('submit')}
                <Icon name="go" />
              </button>
            </div>
          </div>
        );

      case 'Result': {
        const record = db.records[idx];
        if (!record) return null;
        return (
          <div className="narrow">
            <h1>{t('result')}</h1>
            <p>
              {cats[record.c]} · {formatDate(record.date, db.locale)} ·{' '}
              {t('sampleResult')}
            </p>
            <div className="panel center">
              <div className="tag">{t('overall')}</div>
              <div className="ring">
                <b>
                  82
                  <small>{t('outOf')}</small>
                </b>
              </div>
              <h2>{t('resultTitle')}</h2>
              <p>{t('resultHelp')}</p>
              <small>{t('disclaimer')}</small>
            </div>
            <section className="panel">
              <h2>{t('breakdown')}</h2>
              <p>{t('breakdownHelp')}</p>
              {content[db.locale].criteria.map((criterion, i) => (
                <details key={criterion}>
                  <summary>
                    {criterion}
                    <span style={{ float: 'right' }}>{scores[i]}/100</span>
                    <div className="track">
                      <div style={{ width: `${scores[i]}%` }} />
                    </div>
                  </summary>
                  <p>{content[db.locale].tips[i]}</p>
                </details>
              ))}
            </section>
            <section>
              <div className="row">
                <h2>{t('responses')}</h2>
                <button
                  type="button"
                  className="primary"
                  onClick={() => {
                    setCat(record.c);
                    navigate('Practice');
                  }}
                >
                  {t('again')}
                </button>
              </div>
              {renderAnswers(record, false)}
            </section>
            <div className="tools actions">
              <button
                type="button"
                className="ghost"
                onClick={handleRemoveRecord}
              >
                {t('deleteSession')}
              </button>
              <button
                type="button"
                className="ghost"
                onClick={() => navigate('History')}
              >
                {t('history')}
              </button>
            </div>
          </div>
        );
      }

      case 'History':
        return (
          <>
            <h1>{t('historyTitle')}</h1>
            {renderResume()}
            <section className="tools filters">
              <input
                id="search"
                aria-label={t('search')}
                placeholder={t('searchPlaceholder')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ flex: 1, minWidth: 180 }}
              />
              <select
                id="category"
                aria-label={t('category')}
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="">{t('all')}</option>
                {cats.map((c, i) => (
                  <option key={c} value={String(i)}>
                    {c}
                  </option>
                ))}
              </select>
            </section>
            <div id="list">{renderRecords(Infinity, true)}</div>
          </>
        );

      case 'Account':
        return (
          <div className="narrow">
            <h1>{t('Account')}</h1>
            <section className="panel">
              <label htmlFor="name">{t('name')}</label>
              <input
                ref={nameInputRef}
                id="name"
                style={{ marginTop: 10 }}
                maxLength={32}
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
              />
              <p>{t('profileHelp')}</p>
              <button type="button" className="primary" onClick={handleUpdateName}>
                {t('saveProfile')}
              </button>
            </section>
            <section className="panel">
              <div className="row">
                <h3>{t('appearance')}</h3>
                <button
                  type="button"
                  className="ghost"
                  onClick={handleToggleTheme}
                >
                  {t('theme')}
                </button>
              </div>
            </section>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <header>
        <div className="bar">
          <button
            type="button"
            className="brand"
            onClick={isSessionChrome ? handleLeave : () => navigate('Home')}
          >
            <Logo />
          </button>

          {isSessionChrome ? (
            <b className="sessionTitle">{t('session')}</b>
          ) : (
            <nav aria-label={t('title')}>
              {NAV_ITEMS.map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-current={page === k ? 'page' : undefined}
                  className={page === k ? 'on' : undefined}
                  onClick={() => navigate(k)}
                >
                  <Icon name={k} />
                  {t(k)}
                </button>
              ))}
            </nav>
          )}

          <div className="tools">
            <LanguageControls
              locale={db.locale}
              label={t('language')}
              onSetLocale={handleSetLocale}
            />
            <button
              type="button"
              className="round"
              aria-label={t('theme')}
              onClick={handleToggleTheme}
            >
              <Icon name={db.light ? 'moon' : 'sun'} />
            </button>
            {isSessionChrome ? (
              <button type="button" className="ghost" onClick={handleLeave}>
                {t('exit')}
              </button>
            ) : (
              <button
                type="button"
                className="avatar"
                aria-label={t('Account')}
                onClick={() => navigate('Account')}
              >
                {getInitials(db.name)}
              </button>
            )}
          </div>
        </div>
      </header>

      <main key={viewKey} ref={mainRef}>
        {renderPage()}
        <div className="foot">{t('footer')}</div>
      </main>

      <ConfirmDialog
        dialogState={dialogState}
        t={t}
        locale={db.locale}
        onSetLocale={handleSetLocale}
        onCancel={closeDialog}
        onAccept={acceptDialog}
      />
    </>
  );
}
