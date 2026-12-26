import { useState, type ReactNode } from 'react';
import {
  Check,
  Clock,
  History,
  LogOut,
  Menu,
  RotateCcw,
  ScanSearch,
  UserCheck,
  X,
} from 'lucide-react';
import { APP_CONFIG, NAV_GROUPS, REASONING_PHASES, SCREEN_META } from '../data/config';
import { CASE_INFO } from '../data/caseData';
import { useInvestigation } from '../state/InvestigationContext';
import type { ScreenId } from '../types/investigation';
import { StageGuide } from './StageGuide';

export function AppShell({ children }: { children: ReactNode }) {
  const {
    state,
    navigate,
    logout,
    resetDemo,
    reauthenticateAfterExpiry,
    setDrawerOpen,
  } = useInvestigation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentMeta =
    SCREEN_META.find((s) => s.id === state.currentScreen) || SCREEN_META[0];

  const isCompleted = (id: ScreenId): boolean => {
    if (id === state.currentScreen) return false;
    if (id === 'intake') return state.intakeProcessed;
    if (id === 'extraction') return state.extractionConfirmed;
    if (id === 'url_analysis') return state.urlExecuted;
    if (id === 'txn_analysis') return state.txnExecuted;
    if (id === 'officer_review') return state.reviewCompleted;
    return state.visitedScreens.includes(id);
  };

  const handleNav = (id: ScreenId) => {
    navigate(id);
    setSidebarOpen(false);
  };

  const activePhaseIdx = REASONING_PHASES.indexOf(currentMeta.phase);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="row-between">
            <div className="brand-mark">
              <div className="brand-icon">
                <ScanSearch size={16} />
              </div>
              <div>
                <div className="brand-name" style={{ letterSpacing: '0.06em' }}>{APP_CONFIG.projectName}</div>
                <div className="brand-sub">Cyber Patrolling &amp; Intel</div>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-sm mobile-menu-btn"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close navigation"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="sidebar-case-chip">
          <div className="chip-label">Authorised Case Scope</div>
          <div className="chip-ref">{CASE_INFO.reference}</div>
          <div className="chip-class">Officer: {state.authenticatedOfficerId || APP_CONFIG.officerBadgeId}</div>
        </div>

        <nav className="sidebar-nav" aria-label="Cyber patrolling and investigation workflow">
          {NAV_GROUPS.map((group) => (
            <div key={group} className="nav-group">
              <div className="nav-group-label">{group}</div>
              {SCREEN_META.filter((s) => s.group === group).map((screen) => {
                const active = screen.id === state.currentScreen;
                const rejected =
                  screen.id === 'url_analysis' &&
                  state.urlStrategyOutcome === 'rejected_by_officer';
                const done = !rejected && isCompleted(screen.id);

                return (
                  <button
                    key={screen.id}
                    type="button"
                    className={`nav-item ${active ? 'active' : ''} ${done ? 'completed' : ''} ${
                      rejected ? 'rejected' : ''
                    }`}
                    onClick={() => handleNav(screen.id)}
                  >
                    <span className="nav-num">
                      {done && !active ? <Check size={10} strokeWidth={3} /> : screen.code.split('-')[1]}
                    </span>
                    <span className="nav-label">{screen.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className="btn btn-sm btn-full"
            onClick={() => setDrawerOpen(true)}
          >
            <History size={13} />
            Audit Log ({state.operationHistory.length})
          </button>
          <div className="row" style={{ gap: 6 }}>
            <button
              type="button"
              className="btn btn-sm"
              style={{ flex: 1 }}
              onClick={logout}
            >
              <LogOut size={12} />
              Logout
            </button>
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              style={{ flex: 1 }}
              onClick={resetDemo}
              title="Reset entire prototype"
            >
              <RotateCcw size={12} />
              Reset
            </button>
          </div>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={16} />
            </button>
            <span className="topbar-stage">{currentMeta.code}</span>
            <span className="topbar-title">{currentMeta.title}</span>
          </div>
          <div className="topbar-right">
            <span className="sim-pill">{APP_CONFIG.simulationBadge}</span>
            <button
              type="button"
              className="officer-tag"
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: '3px 6px',
              }}
              onClick={() => navigate('security_audit')}
              title="Open Session Security & Audit Log"
            >
              <UserCheck size={14} color="var(--accent)" />
              <span className="mono">{state.authenticatedOfficerId || APP_CONFIG.officerBadgeId}</span>
            </button>
          </div>
        </header>

        <div className="cycle-strip no-print">
          <div className="cycle-steps" aria-label="Adaptive reasoning cycle">
            {REASONING_PHASES.map((phase, idx) => (
              <div key={phase} className="row" style={{ gap: 6 }}>
                <span
                  className={`cycle-step ${
                    phase === currentMeta.phase
                      ? 'active'
                      : idx < activePhaseIdx
                        ? 'done'
                        : ''
                  }`}
                >
                  {phase}
                </span>
                {idx < REASONING_PHASES.length - 1 && (
                  <span className="cycle-arrow">→</span>
                )}
              </div>
            ))}
          </div>
          <div className="cycle-context">
            {APP_CONFIG.themeLabel} · {CASE_INFO.reference}
          </div>
        </div>

        <main className="content-area">
          <StageGuide screenId={state.currentScreen} />
          {children}
        </main>

        <footer className="legal-footer">
          <span>{APP_CONFIG.legalFooter}</span>
          <span className="mono">
            {APP_CONFIG.projectName} · {APP_CONFIG.version} · {APP_CONFIG.unitLabel}
          </span>
        </footer>
      </div>

      {/* Simulated Session Expiry Lock Overlay */}
      {state.sessionExpired && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Session Expired">
          <div className="modal" style={{ maxWidth: 460 }}>
            <div className="modal-header">
              <div className="row" style={{ gap: 8 }}>
                <Clock size={17} color="var(--status-amber)" />
                <span style={{ fontWeight: 600 }}>Session Timeout (Simulated)</span>
              </div>
              <span className="badge badge-correlation">Locked</span>
            </div>
            <div className="modal-body stack-sm" style={{ fontSize: 12.5 }}>
              <p style={{ margin: 0, color: 'var(--text-primary)' }}>
                The simulated officer session for{' '}
                <span className="mono">{state.authenticatedOfficerId || APP_CONFIG.officerBadgeId}</span>{' '}
                has expired. Operational views are locked until re-authentication.
              </p>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 12 }}>
                This demonstrates target session-governance behaviour. In production, session
                expiry is enforced server-side via short-lived tokens.
              </p>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-primary"
                onClick={reauthenticateAfterExpiry}
              >
                <LogOut size={14} />
                Return to Officer Access Portal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
