import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';

import { access, DEMO_EMAIL, PRODUCT_SLUG, type LibraryFile } from '@/shared/content';
import {
  AlertIcon,
  Button,
  ButtonLink,
  CheckIcon,
  cn,
  container,
  DayEntry,
  DownloadIcon,
  Field,
  Lines,
} from '@/shared/design-system';
import { cascade, cascadeItem, duration, easing } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';

import { clearSession, readSession, writeSession, type Session } from './session';

type View = 'signIn' | 'expired' | 'library';

/**
 * /access (04/06): sem sessão (pede o e-mail, link de 24 h, sem senha) · link enviado · link expirado · biblioteca
 * com os arquivos · arquivos sendo preparados · download falhou. Demonstração por URL: ?token=demo ·
 * ?token=expired · ?files=preparing · ?download=fail.
 */
export function AccessPage() {
  const { search } = useLocation();
  const [, setSignedOut] = useState(0);
  const token = search.get('token');

  // Link mágico válido: abre a sessão e tira o token da URL.
  useEffect(() => {
    if (token !== 'demo') return;
    writeSession(readSession()?.email ?? DEMO_EMAIL, [PRODUCT_SLUG]);
    navigate('/access', { replace: true });
  }, [token]);

  const current = readSession();
  const view: View = token === 'expired' ? 'expired' : current ? 'library' : 'signIn';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={view}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: duration.fast } }}
      >
        {view === 'signIn' && <SignIn />}
        {view === 'expired' && (
          <Frame eyebrow={access.expired.eyebrow} title={access.expired.title}>
            <p role="status" className="mt-5 max-w-[32rem] text-body-m">
              {access.expired.body}
            </p>
            <ButtonLink href="/access" className="mt-8">
              {access.expired.cta}
            </ButtonLink>
          </Frame>
        )}
        {view === 'library' && current && (
          <Library
            session={current}
            preparing={search.get('files') === 'preparing'}
            fail={search.get('download') === 'fail'}
            onSignOut={() => {
              clearSession();
              setSignedOut((n) => n + 1);
            }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}

/** Tela de acesso no petróleo, com a malha: título à esquerda, painel branco à direita. */
function Frame({
  eyebrow,
  title,
  aside,
  children,
}: {
  eyebrow: string;
  title: readonly string[];
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <main id="content" className="min-h-[calc(100svh-4rem)] border-t border-line-on-bg bg-bg">
      <motion.div
        className={cn(container, 'grid gap-8 py-10 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16')}
        variants={cascade}
        initial="hidden"
        animate="shown"
      >
        <div>
          <motion.p variants={cascadeItem} className="month text-month">
            {eyebrow}
          </motion.p>
          <motion.h1 variants={cascadeItem} className="mt-3 display text-h2">
            <Lines lines={title} />
          </motion.h1>
          <motion.div variants={cascadeItem}>{children}</motion.div>
        </div>
        {aside && <motion.div variants={cascadeItem}>{aside}</motion.div>}
      </motion.div>
    </main>
  );
}

function SignIn() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const s = access.signIn;

  function submit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError(s.error);
      input.current?.focus();
      return;
    }
    setSending(true);
    // Mesma resposta para e-mail com ou sem compra: não revela quem comprou.
    window.setTimeout(() => {
      setSending(false);
      setSentTo(email.trim());
    }, 900);
  }

  return (
    <Frame
      eyebrow={s.eyebrow}
      title={s.title}
      aside={
        <div className="bg-surface p-6 text-ink md:p-7">
          <form noValidate onSubmit={submit}>
            <Field
              inputRef={input}
              label={s.label}
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder={s.placeholder}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              readOnly={sending}
              hint={s.hint}
              error={error}
            />
            <Button type="submit" loading={sending} className="mt-5 w-full">
              {sending ? s.sending : s.submit}
            </Button>
          </form>
          <p className="mt-4 text-day text-text-soft">{s.help}</p>
        </div>
      }
    >
      <p className="mt-5 max-w-[32rem] text-body-m">{s.body}</p>
      <div aria-live="polite">
        {sentTo && (
          <div className="mt-10">
            <p className="month text-month">{s.sent}</p>
            <div className="relative mt-3 h-12 max-w-[24rem]">
              <DayEntry className="inset-y-0 left-0 flex items-center px-3 text-day-l">{s.sentTo(sentTo)}</DayEntry>
            </div>
            <p className="mt-4 max-w-[30rem] text-body-m">{access.sent.body(sentTo)}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/access?token=demo" variant="secondary">
                {access.sent.demo}
              </ButtonLink>
              <Button variant="secondary" onClick={() => setSentTo(null)}>
                {access.sent.other}
              </Button>
            </div>
          </div>
        )}
      </div>
    </Frame>
  );
}

function Library({
  session,
  onSignOut,
  preparing: preparingAtStart,
  fail,
}: {
  session: Session;
  onSignOut: () => void;
  preparing: boolean;
  fail: boolean;
}) {
  const lib = access.library;
  const reduce = useReducedMotion();
  const [progress, setProgress] = useState(preparingAtStart ? 40 : 100);
  useEffect(() => {
    if (progress >= 100) return;
    const t = window.setTimeout(() => setProgress((p) => Math.min(100, p + 20)), 1500);
    return () => window.clearTimeout(t);
  }, [progress]);
  const preparing = progress < 100;

  return (
    <main id="content" className="bg-surface text-ink">
      <div className="border-t border-line-on-bg bg-bg text-on-bg">
        <div className={cn(container, 'py-10 md:py-14')}>
          <h1 className="display text-h2">{lib.title}</h1>
          <p className="mt-3 text-day-l">
            {session.email} ·{' '}
            <button type="button" onClick={onSignOut} className="min-h-11 underline underline-offset-4">
              {lib.signOut}
            </button>
          </p>
        </div>
      </div>
      <motion.div
        variants={cascade}
        initial="hidden"
        animate="shown"
        className="on-light grid grid-cols-2 border-b border-line md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.4fr)]"
      >
        <motion.div variants={cascadeItem} className="border-r border-line p-4 md:p-6">
          <div className="aspect-[3/4] max-w-[14rem] bg-primary p-4">
            <p className="display text-h3">{lib.guide}</p>
            <p className="mt-2 text-day font-semibold">{lib.guideMeta}</p>
          </div>
        </motion.div>
        <motion.div variants={cascadeItem} className="border-line p-4 md:border-r md:p-6">
          <div className="aspect-[3/4] max-w-[14rem] border border-line p-4 shadow-[0_2px_6px_rgb(0_58_68/0.12)]">
            <p className="display text-h3">{lib.planner}</p>
            <p className="mt-2 text-day font-semibold">{lib.plannerMeta}</p>
            <div aria-hidden className="mt-4 grid grid-cols-4 gap-1">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} className={cn('aspect-square', i === 0 || i === 6 ? 'bg-primary' : 'bg-surface-soft')} />
              ))}
            </div>
          </div>
        </motion.div>
        <motion.div variants={cascadeItem} className="col-span-2 p-4 md:col-span-1 md:p-6">
          <AnimatePresence mode="wait" initial={false}>
            {preparing ? (
              <motion.div key="prep" aria-live="polite" exit={{ opacity: 0 }}>
                <h2 className="month text-month">{lib.preparingTitle}</h2>
                <p className="mt-2 text-body-m">{lib.preparingBody}</p>
                <div
                  className="mt-5 h-1.5 bg-surface-soft"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                  aria-label={lib.preparingTitle}
                >
                  <motion.span
                    className="block h-full origin-left bg-primary"
                    initial={false}
                    animate={{ scaleX: progress / 100 }}
                    transition={{ duration: reduce ? 0 : 0.6, ease: easing.out }}
                  />
                </div>
                <p className="mt-2 text-day text-text-soft">{lib.progress(progress)}</p>
              </motion.div>
            ) : (
              <motion.div key="files" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="month text-month">{lib.download}</h2>
                <ul className="mt-3 flex flex-col gap-3">
                  {lib.files.map((f) => (
                    <li key={f.id}>
                      <FileButton file={f} fail={fail} />
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-day text-text-soft">{lib.note}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
      <p className={cn(container, 'py-5 text-day text-text-soft')}>{lib.refund}</p>
    </main>
  );
}

type Status = 'idle' | 'starting' | 'done' | 'failed';

/** Download (04: em andamento, concluído, falhou e tentar de novo). A4 em damasco, Letter em Quiet. */
function FileButton({ file, fail }: { file: LibraryFile; fail: boolean }) {
  const [status, setStatus] = useState<Status>('idle');
  const lib = access.library;
  const run = () => {
    if (status === 'starting') return;
    setStatus('starting');
    window.setTimeout(() => setStatus(fail ? 'failed' : 'done'), 1000);
  };
  const label = { idle: file.name, starting: lib.starting, done: `${file.name} · ${lib.done}`, failed: lib.retry }[
    status
  ];
  return (
    <>
      <Button
        variant={file.primary && status !== 'failed' ? 'primary' : 'quiet'}
        onClick={run}
        loading={status === 'starting'}
        aria-label={`${file.name}: ${label}`}
        className={cn('w-full', status === 'failed' && 'border-error text-error')}
      >
        {status === 'idle' && <DownloadIcon />}
        {status === 'done' && <CheckIcon />}
        {status === 'failed' && <AlertIcon />}
        {label}
      </Button>
      {status === 'failed' && (
        <p role="alert" className="mt-2 text-day text-error">
          {lib.failNote}
        </p>
      )}
    </>
  );
}
