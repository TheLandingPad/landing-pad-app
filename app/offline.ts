import { useCallback, useEffect, useRef, useState } from 'react';

type Status = 'Saving' | 'Ready offline' | 'Save incomplete' | 'Dev mode' | 'Browser only';

async function verify(retry: boolean, signal: AbortSignal) {
  const workers = navigator.serviceWorker;
  if (!workers.controller) {
    const registration = await workers.register('/sw.js');
    const candidate = registration.installing ?? registration.active;
    if (!candidate || signal.aborted) return false;
    if (!workers.controller) {
      await new Promise<void>((resolve, reject) => {
        const changed = () => {
          if (workers.controller) resolve();
          else if (candidate.state === 'redundant') reject(new Error('Installation failed'));
        };
        workers.addEventListener('controllerchange', changed, { signal });
        candidate.addEventListener('statechange', changed, { signal });
        signal.addEventListener('abort', () => reject(signal.reason), { once: true });
        changed();
      });
    }
  }
  const worker = workers.controller;
  if (!worker || signal.aborted) return false;
  return new Promise<boolean>(resolve => {
    const channel = new MessageChannel();
    signal.addEventListener('abort', () => {
      channel.port1.close();
      resolve(false);
    }, { once: true });
    channel.port1.onmessage = event => {
      resolve(workers.controller === worker && event.data === true);
    };
    worker.postMessage(retry ? 'retry' : 'check', [channel.port2]);
  });
}

export function useOffline() {
  const [status, setStatus] = useState<Status>('Saving');
  const pending = useRef(false);
  const check = useCallback(async (retry = false) => {
    if (import.meta.env.DEV) return setStatus('Dev mode');
    if (!('serviceWorker' in navigator)) return setStatus('Browser only');
    if (pending.current) return;
    pending.current = true;
    setStatus('Saving');
    const attempt = new AbortController();
    const timeout = window.setTimeout(() => attempt.abort(), 30000);
    try {
      const saved = await Promise.race([
        verify(retry, attempt.signal),
        new Promise<false>(resolve => attempt.signal.addEventListener('abort', () => resolve(false))),
      ]);
      setStatus(saved ? 'Ready offline' : 'Save incomplete');
    } catch {
      setStatus('Save incomplete');
    } finally {
      window.clearTimeout(timeout);
      attempt.abort();
      pending.current = false;
    }
  }, []);

  useEffect(() => {
    const onResume = () => {
      if (!document.hidden) void check();
    };
    onResume();
    document.addEventListener('visibilitychange', onResume);
    return () => document.removeEventListener('visibilitychange', onResume);
  }, [check]);

  return { status, retry: () => check(true) };
}
