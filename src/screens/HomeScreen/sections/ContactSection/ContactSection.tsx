'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { useTranslations } from 'next-intl';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { EMAIL } from '@/conf';

const fields = ['name', 'email', 'message'] as const;
type Field = (typeof fields)[number];
type Errors = Partial<Record<Field, string>>;
type FieldElement = HTMLInputElement | HTMLTextAreaElement;
type Status = 'idle' | 'pending' | 'success' | 'error' | 'unavailable';

function LocalTime() {
  const t = useTranslations('Contact');
  const [time, setTime] = useState('');
  useEffect(() => {
    const clock = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Vilnius',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'shortOffset',
    });
    const update = () => setTime(clock.format(new Date()));
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <p className="local-time">
      {t('LOCAL')} <span>{time}</span>
    </p>
  );
}

function Email() {
  const t = useTranslations('Contact');
  const [state, setState] = useState<'COPY' | 'COPIED' | 'COPY_ERROR'>('COPY');
  useEffect(() => {
    if (state === 'COPY') return;
    const timer = setTimeout(() => setState('COPY'), 3000);
    return () => clearTimeout(timer);
  }, [state]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setState('COPIED');
    } catch {
      setState('COPY_ERROR');
    }
  }
  return (
    <div className="email">
      <a href={'mailto:' + EMAIL}>{EMAIL}</a>
      <button type="button" onClick={copy} aria-label={t('COPY')} title={t('COPY')}>
        {state === 'COPIED' ? <Check /> : <Copy />}
      </button>
      <span role="status">{state !== 'COPY' && t(state)}</span>
    </div>
  );
}

export function ContactSection() {
  const t = useTranslations('Contact');
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const pending = status === 'pending';
  const request = useRef<AbortController | null>(null);
  const result = useRef<HTMLParagraphElement>(null);
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (status !== 'idle' && status !== 'pending') {
      result.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  }, [status]);
  function error(field: Field, input: FieldElement) {
    if (
      !input.value.trim() ||
      !input.validity.valid ||
      (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()))
    )
      return t('FORM.' + field.toUpperCase() + '_ERROR');
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (request.current) return;
    const form = event.currentTarget;
    const validation: Errors = {};
    for (const field of fields) {
      const problem = error(field, form.elements.namedItem(field) as FieldElement);
      if (problem) validation[field] = problem;
    }
    setErrors(validation);
    const first = fields.find((field) => validation[field]);
    if (first) {
      const input = form.elements.namedItem(first) as FieldElement;
      input.focus({ preventScroll: true });
      requestAnimationFrame(() => input.scrollIntoView({ block: 'start', behavior: 'instant' }));
      setStatus('idle');
      return;
    }
    if (!executeRecaptcha) {
      setStatus('unavailable');
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    const controller = new AbortController();
    request.current = controller;
    setStatus('pending');
    try {
      const recaptchaToken = await executeRecaptcha('contact_form');
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, recaptchaToken }),
        signal: controller.signal,
      });
      if (!response.ok || !(await response.json()).success) throw new Error();
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      request.current = null;
    }
  }
  return (
    <section className="chapter" id="contact">
      <h2>{t('TITLE')}</h2>
      <div className="get-in-touch">
        <div>
          <p>{t('DESCRIPTION')}</p>
          <Email />
          <LocalTime />
        </div>
        <form onSubmit={submit} noValidate aria-busy={pending}>
          {fields.map((field) => {
            const attrs = {
              id: field,
              name: field,
              required: true,
              disabled: pending,
              'aria-invalid': Boolean(errors[field]),
              'aria-describedby': errors[field] ? field + '-error' : undefined,
              onBlur: (e: React.FocusEvent<FieldElement>) => {
                if (e.currentTarget.value) setErrors({ ...errors, [field]: error(field, e.currentTarget) });
              },
              onChange: (e: React.ChangeEvent<FieldElement>) => {
                if (status !== 'idle') setStatus('idle');
                if (errors[field]) setErrors({ ...errors, [field]: error(field, e.currentTarget) });
              },
            };
            return (
              <div key={field}>
                <label htmlFor={field}>
                  {t('FORM.' + field.toUpperCase() + '_LABEL')} <span aria-hidden="true">*</span>
                </label>
                {field === 'message' ? (
                  <textarea {...attrs} rows={4} maxLength={5000} />
                ) : (
                  <input
                    {...attrs}
                    maxLength={field === 'name' ? 200 : 320}
                    type={field === 'name' ? 'text' : 'email'}
                    autoComplete={field}
                    autoCapitalize={field === 'name' ? 'words' : 'none'}
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="next"
                    onKeyDown={(event) => {
                      if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
                      event.preventDefault();
                      const next = field === 'name' ? 'email' : 'message';
                      event.currentTarget.form?.querySelector<FieldElement>('#' + next)?.focus();
                    }}
                  />
                )}
                {errors[field] && (
                  <p id={field + '-error'} className="error">
                    {errors[field]}
                  </p>
                )}
              </div>
            );
          })}
          <div className="submit">
            <button type="submit" className="primary" disabled={pending}>
              {t(pending ? 'FORM.SUBMIT_LOADING' : 'FORM.SUBMIT')} <ArrowUpRight />
            </button>
            <span>{t('FORM.REPLY_TIME')}</span>
          </div>
          <p ref={result} role="status" className={status === 'success' ? 'success' : 'error'}>
            {status === 'success'
              ? t('FORM.SUCCESS_MESSAGE')
              : status === 'error'
                ? t('FORM.GENERIC_ERROR')
                : status === 'unavailable'
                  ? t('FORM.RECAPTCHA_NOT_READY')
                  : null}
          </p>
          <p className="notice">
            <span>{t('RECAPTCHA.PROTECTED_BY')}</span>{' '}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
              {t('RECAPTCHA.PRIVACY')}
            </a>{' '}
            <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">
              {t('RECAPTCHA.TERMS')}
            </a>
          </p>
        </form>
      </div>
    </section>
  );
}
