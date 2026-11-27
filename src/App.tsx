import { useEffect, useRef } from 'react';
import { mountStage } from './stage';
import { defaultSetup } from './model/controller';
import { IDS, validateSetup } from './model/plant';
import { HostHarness } from './components/HostHarness';
export default function App() {
  const container = useRef<HTMLDivElement>(null); const query = new URLSearchParams(window.location.search); const harness = query.get('harness') === '1';
  useEffect(() => { if (harness || !container.current) return; let setup = defaultSetup(); if (!query.has('embed')) { try { const saved = localStorage.getItem('mnemo:plant:setup'); if (saved) setup = validateSetup(JSON.parse(saved)); } catch {} } const encoded = query.get('setup'); if (encoded) { try { setup = validateSetup(JSON.parse(encoded)); } catch {} } const id = query.get('id'); if (id && IDS.includes(id as typeof IDS[number])) { setup = { ...setup, interactiveId: id, parameters: { ...setup.parameters, day: id === IDS[0] ? 0 : id === IDS[3] ? 28 : 18 } }; } const ui = query.get('embed') === 'none' || query.get('embed') === 'minimal' ? query.get('embed') as 'none' | 'minimal' : 'standalone'; let disposed = false; let handle: Awaited<ReturnType<typeof mountStage>> | null = null; mountStage(container.current, setup, { ui }).then(h => { if (disposed) { h.dispose(); return; } handle = h; if (ui === 'standalone') h.subscribe(() => { try { localStorage.setItem('mnemo:plant:setup', JSON.stringify(h.getSetup())); } catch {} }); }); return () => { disposed = true; handle?.dispose(); }; }, [harness]);
  if (harness) return <HostHarness />; return <div ref={container} className="app-stage-host" />;
}
