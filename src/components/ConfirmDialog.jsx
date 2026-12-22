import { useEffect, useRef } from 'react';
import { cats } from '../data/interviewData';

export default function ConfirmDialog({
  dialogState,
  t,
  locale,
  onSetLocale,
  onCancel,
  onAccept,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (dialogState) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [dialogState]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleCancel = (event) => {
      event.preventDefault();
      onCancel();
    };

    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  }, [onCancel]);

  return (
    <dialog ref={dialogRef} aria-labelledby="dialog-title">
      {dialogState && (
        <>
          <h2 id="dialog-title">
            {dialogState.category !== undefined
              ? cats[dialogState.category]
              : t(dialogState.title)}
          </h2>
          <p>
            {t(dialogState.body)}
            {dialogState.warning && (
              <>
                <br />
                <br />
                <b>{t(dialogState.warning)}</b>
              </>
            )}
          </p>
          <div className="tools">
            <div className="languages" role="group" aria-label={t('language')}>
              {['th', 'en'].map((l) => (
                <button
                  key={l}
                  type="button"
                  lang={l}
                  aria-pressed={locale === l}
                  onClick={() => onSetLocale(l, true)}
                >
                  {l === 'th' ? 'ไทย' : 'English'}
                </button>
              ))}
            </div>
            <button type="button" className="ghost" onClick={onCancel}>
              {t('cancel')}
            </button>
            <button type="button" className="primary" onClick={onAccept}>
              {t(dialogState.label)}
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
