import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Ban,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  ScanSearch,
  Shield,
  ShieldCheck,
  Terminal,
  UserCheck,
} from 'lucide-react';
import { APP_CONFIG, AUTH_STAGE_META, DEMO_AUTH_CONFIG } from '../data/config';
import { ACCESS_CASE_LIST, OFFICER_PROFILE } from '../data/patrolData';
import { useInvestigation } from '../state/InvestigationContext';

export function OfficerAccessPortal() {
  const {
    state,
    submitLogin,
    submitMfa,
    completeMfaTransition,
    recordDemoCodeReveal,
    returnToAuthStage,
    confirmIdentityAndProceed,
    attemptCaseAccess,
    resetDemo,
  } = useInvestigation();

  const [officerId, setOfficerId] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [mfaInput, setMfaInput] = useState('');
  const [mfaError, setMfaError] = useState('');
  const [mfaStatus, setMfaStatus] = useState<'idle' | 'incomplete' | 'invalid' | 'locked' | 'success'>('idle');
  const [mfaCooldown, setMfaCooldown] = useState(0);
  const [demoCodeRevealed, setDemoCodeRevealed] = useState(false);

  const [deniedBanner, setDeniedBanner] = useState<{
    caseId: string;
    policyCode: string;
    reason: string;
  } | null>(null);

  // Reset MFA utility concealment whenever entering or leaving Stage 01
  useEffect(() => {
    if (state.authStage !== 'auth_mfa') {
      setDemoCodeRevealed(false);
      setMfaInput('');
      setMfaError('');
      setMfaStatus('idle');
      setMfaCooldown(0);
    }
  }, [state.authStage]);

  // Countdown timer for simulated temporary retry restriction
  useEffect(() => {
    if (mfaCooldown <= 0) return;
    const t = window.setInterval(() => {
      setMfaCooldown((c) => {
        if (c <= 1) {
          setMfaStatus('idle');
          setMfaError('');
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [mfaCooldown]);

  const stageOrder = AUTH_STAGE_META.map((s) => s.id as string);
  const currentIdx = Math.max(0, stageOrder.indexOf(state.authStage));

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = submitLogin(officerId, password);
    if (!res.ok) {
      setLoginError(res.error || 'Authentication failed.');
    } else {
      setLoginError('');
    }
  };

  const fillDemoCredentials = () => {
    setOfficerId(DEMO_AUTH_CONFIG.officerId);
    setPassword(DEMO_AUTH_CONFIG.password);
    setLoginError('');
  };

  const handleMfaSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mfaCooldown > 0 || mfaStatus === 'success') return;

    const res = submitMfa(mfaInput);
    if (!res.ok) {
      setMfaError(res.error || 'Verification failed.');
      if (res.reason === 'incomplete') {
        setMfaStatus('incomplete');
      } else if (res.reason === 'locked') {
        setMfaStatus('locked');
        setMfaCooldown(DEMO_AUTH_CONFIG.mfaLockSeconds);
      } else {
        setMfaStatus('invalid');
      }
      return;
    }

    setMfaError('');
    setMfaStatus('success');
    window.setTimeout(() => {
      completeMfaTransition();
    }, 650);
  };

  const toggleRevealDemoCode = () => {
    const next = !demoCodeRevealed;
    setDemoCodeRevealed(next);
    if (next) {
      recordDemoCodeReveal();
    }
  };

  const handleCaseClick = (caseId: string) => {
    const res = attemptCaseAccess(caseId);
    if (!res.granted) {
      setDeniedBanner({
        caseId,
        policyCode: res.policyCode,
        reason: res.reason,
      });
    } else {
      setDeniedBanner(null);
    }
  };

  return (
    <div className="auth-shell">
      <header className="auth-topbar">
        <div className="brand-mark">
          <div className="brand-icon">
            <ScanSearch size={16} />
          </div>
          <div>
            <div className="brand-name" style={{ letterSpacing: '0.06em' }}>{APP_CONFIG.projectName}</div>
            <div className="brand-sub">{APP_CONFIG.themeLabel}</div>
          </div>
        </div>
        <div className="row-wrap" style={{ gap: 10 }}>
          <span className="sim-pill">{APP_CONFIG.simulationBadge}</span>
          <span className="mono muted" style={{ fontSize: 11 }}>
            {APP_CONFIG.hackathonLabel}
          </span>
        </div>
      </header>

      <main className="auth-main">
        <div className="auth-container">
          {/* 4-Stage Security Stepper */}
          <div className="auth-stepper" aria-label="Simulated Officer Access Flow">
            {AUTH_STAGE_META.map((st, idx) => {
              const isActive = st.id === state.authStage;
              const isDone = idx < currentIdx;
              return (
                <div
                  key={st.id}
                  className={`auth-step ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
                >
                  <span className="auth-step-code">{isDone ? 'OK' : st.code}</span>
                  <span className="auth-step-title">{st.title}</span>
                </div>
              );
            })}
          </div>

          {/* STAGE 00: OFFICER ACCESS PORTAL */}
          {state.authStage === 'auth_login' && (
            <div className="auth-card">
              <div className="auth-card-grid">
                <div className="auth-pane-left">
                  <div className="screen-kicker" style={{ marginBottom: 6 }}>
                    Stage 00 · Authorised Personnel Entry (Simulated)
                  </div>
                  <h1 style={{ margin: '0 0 6px', fontSize: 21, fontWeight: 600 }}>
                    {APP_CONFIG.projectName} Officer Access Portal
                  </h1>
                  <p style={{ margin: '0 0 18px', fontSize: 12.5, color: 'var(--text-secondary)' }}>
                    {APP_CONFIG.abstractSummary} Entry is restricted to simulated authorised
                    officer credentials prior to opening the Operations Desk.
                  </p>

                  <form onSubmit={handleLoginSubmit} className="stack-md">
                    <div>
                      <label htmlFor="officer-id" className="field-label">
                        Officer Identification (Demo)
                      </label>
                      <input
                        id="officer-id"
                        type="text"
                        className="text-input mono"
                        placeholder="e.g. CCW-IO-041"
                        value={officerId}
                        onChange={(e) => setOfficerId(e.target.value)}
                        autoComplete="off"
                      />
                    </div>

                    <div>
                      <label htmlFor="officer-password" className="field-label">
                        Demonstration Passcode
                      </label>
                      <input
                        id="officer-password"
                        type="password"
                        className="text-input mono"
                        placeholder="Enter demonstration passcode"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="off"
                      />
                    </div>

                    {loginError && (
                      <div className="callout callout-red" style={{ fontSize: 12 }}>
                        <AlertTriangle
                          size={15}
                          color="var(--status-red)"
                          style={{ flexShrink: 0, marginTop: 1 }}
                        />
                        <div>{loginError}</div>
                      </div>
                    )}

                    <div className="row-wrap">
                      <button type="submit" className="btn btn-primary">
                        <Lock size={14} />
                        Sign In (Simulated)
                        <ArrowRight size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn"
                        onClick={fillDemoCredentials}
                      >
                        Fill Demo Credentials
                      </button>
                    </div>
                  </form>
                </div>

                <div className="auth-pane-right stack-md">
                  <div className="panel" style={{ background: 'var(--bg-input)' }}>
                    <div className="panel-header">
                      <h2 className="panel-title">
                        <KeyRound size={13} color="var(--accent)" />
                        Fictional Demo Credentials
                      </h2>
                    </div>
                    <div className="panel-body-compact stack-sm" style={{ fontSize: 12 }}>
                      <div className="row-between">
                        <span className="muted">Officer ID</span>
                        <span className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                          {DEMO_AUTH_CONFIG.officerId}
                        </span>
                      </div>
                      <div className="row-between">
                        <span className="muted">Passcode</span>
                        <span className="mono" style={{ color: 'var(--text-primary)' }}>
                          {DEMO_AUTH_CONFIG.password}
                        </span>
                      </div>
                      <div className="row-between">
                        <span className="muted">Second Factor</span>
                        <span className="muted" style={{ fontSize: 11.5 }}>
                          Separate Demo Authenticator (Stage 01)
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="callout callout-amber" style={{ fontSize: 11.5 }}>
                    <AlertTriangle
                      size={14}
                      color="var(--status-amber)"
                      style={{ flexShrink: 0, marginTop: 2 }}
                    />
                    <div>
                      <strong>Security Disclosure:</strong> {DEMO_AUTH_CONFIG.disclosure}
                    </div>
                  </div>

                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                    No real police or government seals, endorsements, or official credentials are
                    represented. Prototype attempts logged locally:{' '}
                    <span className="mono">{state.authFailureCount}</span> failed login(s).
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 01: SECOND-FACTOR VERIFICATION (SEPARATED FROM DEMO AUTHENTICATOR) */}
          {state.authStage === 'auth_mfa' && (
            <div className="mfa-split">
              {/* PANEL A: SECOND-FACTOR VERIFICATION PANEL */}
              <div className="mfa-verify-panel">
                <div className="panel-header">
                  <div className="row" style={{ gap: 8 }}>
                    <ShieldCheck size={15} color="var(--accent)" />
                    <h1 className="panel-title">
                      Stage 01 · Second-Factor Verification
                    </h1>
                  </div>
                  <span className="badge badge-hypothesis">Authentication</span>
                </div>

                <div className="panel-body stack-md">
                  <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
                    Primary credentials accepted for{' '}
                    <span className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                      {state.authenticatedOfficerId}
                    </span>
                    . Confirm possession of your assigned second factor to establish session
                    authentication before Identity &amp; Authority Verification (Stage 02).
                  </p>

                  <form onSubmit={handleMfaSubmit} className="stack-md" noValidate>
                    <div>
                      <label htmlFor="mfa-code" className="field-label">
                        Six-Digit Verification Code
                      </label>
                      <input
                        id="mfa-code"
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={6}
                        disabled={mfaCooldown > 0 || mfaStatus === 'success'}
                        className="text-input mono"
                        placeholder="• • • • • •"
                        value={mfaInput}
                        onChange={(e) => {
                          setMfaInput(e.target.value.replace(/\D/g, ''));
                          if (mfaStatus === 'incomplete') {
                            setMfaStatus('idle');
                            setMfaError('');
                          }
                        }}
                        style={{ letterSpacing: '0.32em', fontSize: 17 }}
                      />
                      <div className="mfa-digit-meta">
                        <span className="mono">{mfaInput.length} / 6 digits</span>
                        <span>
                          Failed attempts this session:{' '}
                          <span className="mono" style={{ color: state.mfaFailureCount > 0 ? '#f0be6a' : 'var(--text-secondary)' }}>
                            {state.mfaFailureCount}
                          </span>
                        </span>
                      </div>
                    </div>

                    {mfaStatus === 'incomplete' && mfaError && (
                      <div className="callout callout-amber" role="alert" style={{ fontSize: 12 }}>
                        <AlertTriangle
                          size={15}
                          color="var(--status-amber)"
                          style={{ flexShrink: 0, marginTop: 1 }}
                        />
                        <div>
                          <strong>Incomplete Code:</strong> {mfaError}
                        </div>
                      </div>
                    )}

                    {mfaStatus === 'invalid' && mfaError && (
                      <div className="callout callout-red" role="alert" style={{ fontSize: 12 }}>
                        <AlertTriangle
                          size={15}
                          color="var(--status-red)"
                          style={{ flexShrink: 0, marginTop: 1 }}
                        />
                        <div>
                          <strong>Verification Failed:</strong> {mfaError}
                        </div>
                      </div>
                    )}

                    {mfaStatus === 'locked' && (
                      <div className="callout callout-red" role="alert" style={{ fontSize: 12 }}>
                        <Clock
                          size={15}
                          color="var(--status-red)"
                          style={{ flexShrink: 0, marginTop: 1 }}
                        />
                        <div>
                          <strong>Temporary Restriction (Simulated):</strong> {mfaError}
                          <div className="mono" style={{ marginTop: 4, color: '#f3a1a1' }}>
                            Retry available in {mfaCooldown}s
                          </div>
                        </div>
                      </div>
                    )}

                    {mfaStatus === 'success' && (
                      <div className="callout callout-green" role="status" style={{ fontSize: 12 }}>
                        <CheckCircle2
                          size={15}
                          color="var(--status-green)"
                          style={{ flexShrink: 0, marginTop: 1 }}
                        />
                        <div>
                          <strong>Second-Factor Verified (Simulated):</strong> Authentication step
                          complete. Proceeding to Identity &amp; Authority Verification (Stage 02)…
                        </div>
                      </div>
                    )}

                    <div className="row-wrap">
                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={mfaCooldown > 0 || mfaStatus === 'success'}
                      >
                        <ShieldCheck size={14} />
                        {mfaCooldown > 0
                          ? `Locked (${mfaCooldown}s)`
                          : mfaStatus === 'success'
                            ? 'Verified — Proceeding…'
                            : 'Verify Code'}
                        {mfaCooldown <= 0 && mfaStatus !== 'success' && <ArrowRight size={14} />}
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => returnToAuthStage('auth_login')}
                      >
                        <ArrowLeft size={13} /> Back to Login
                      </button>
                    </div>
                  </form>

                  <div
                    style={{
                      paddingTop: 10,
                      borderTop: '1px solid var(--border-subtle)',
                      fontSize: 11.5,
                      color: 'var(--text-muted)',
                    }}
                  >
                    Note: Passing second-factor verification confirms simulated{' '}
                    <em>authentication</em> only. It does not automatically grant access to
                    restricted cases or operations.
                  </div>
                </div>
              </div>

              {/* PANEL B: SEPARATE DEMONSTRATION AUTHENTICATOR UTILITY */}
              <aside
                className="mfa-demo-utility"
                aria-label="Demo Authenticator testing utility"
              >
                <div className="mfa-demo-header">
                  <div className="row" style={{ gap: 7 }}>
                    <Terminal size={13} color="#f0be6a" />
                    <span
                      className="mono"
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: '0.07em',
                        color: '#f0be6a',
                      }}
                    >
                      DEMO AUTHENTICATOR — SIMULATION ONLY
                    </span>
                  </div>
                  <span className="badge badge-correlation" style={{ fontSize: 9 }}>
                    Testing Utility
                  </span>
                </div>

                <div className="panel-body stack-md">
                  <p style={{ margin: 0, fontSize: 12, color: 'var(--text-secondary)' }}>
                    This is a controlled frontend demonstration utility —{' '}
                    <strong style={{ color: 'var(--text-primary)' }}>no real OTP has been sent</strong>.
                    No SMS, email, authenticator app, or hardware security key has been contacted.
                  </p>

                  <div className={`mfa-demo-code-box ${demoCodeRevealed ? 'revealed' : ''}`}>
                    <div
                      className="mono muted"
                      style={{ fontSize: 9.5, letterSpacing: '0.08em', marginBottom: 6 }}
                    >
                      {demoCodeRevealed
                        ? 'DEMONSTRATION VALUE — NOT A REAL CREDENTIAL'
                        : 'CODE CONCEALED BY DEFAULT'}
                    </div>
                    <div
                      className="mono"
                      aria-live="polite"
                      style={{
                        fontSize: 26,
                        fontWeight: 700,
                        letterSpacing: '0.24em',
                        color: demoCodeRevealed ? '#f0be6a' : 'var(--text-muted)',
                      }}
                    >
                      {demoCodeRevealed ? DEMO_AUTH_CONFIG.mfaCode : '••••••'}
                    </div>
                    {demoCodeRevealed && (
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
                        Enter this demonstration code manually in the verification panel to test
                        Stage 01.
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    className={`btn btn-sm btn-full ${demoCodeRevealed ? '' : 'btn-amber'}`}
                    onClick={toggleRevealDemoCode}
                  >
                    {demoCodeRevealed ? (
                      <>
                        <EyeOff size={13} /> Hide Demo Code
                      </>
                    ) : (
                      <>
                        <Eye size={13} /> Reveal Demo Code
                      </>
                    )}
                  </button>

                  <div
                    style={{
                      padding: '9px 11px',
                      background: 'var(--bg-input)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: 11.5,
                      color: 'var(--text-muted)',
                    }}
                  >
                    Frontend-only verification is <strong>not</strong> production-grade security.
                    Real deployments require backend-enforced WebAuthn/FIDO2 or server-validated
                    TOTP with rate limiting.
                  </div>
                </div>
              </aside>
            </div>
          )}

          {/* STAGE 02: OFFICER IDENTITY & AUTHORITY */}
          {state.authStage === 'auth_identity' && (
            <div className="auth-card">
              <div className="panel-header">
                <div className="row" style={{ gap: 8 }}>
                  <UserCheck size={16} color="var(--status-green)" />
                  <h1 className="panel-title">
                    Stage 02 · Officer Identity & Authority Verification (Simulated)
                  </h1>
                </div>
                <span className="badge badge-validated">Authentication Passed</span>
              </div>
              <div className="panel-body stack-md">
                <div className="callout">
                  <div style={{ fontSize: 12.5 }}>
                    <strong>Separate Security Checks:</strong> Authentication verifies <em>who</em>{' '}
                    signed in (Stages 00–01). Authority verification checks <em>what</em> role and
                    unit scope the officer holds before any case-level policy evaluation (Stage 03).
                  </div>
                </div>

                <div className="grid-2">
                  <div className="panel" style={{ background: 'var(--bg-panel-subtle)' }}>
                    <div className="panel-header">
                      <h2 className="panel-title">Synthetic Officer Profile</h2>
                      <span className="mono muted" style={{ fontSize: 10 }}>DEMO</span>
                    </div>
                    <div className="panel-body stack-sm" style={{ fontSize: 12.5 }}>
                      <div className="kv-grid">
                        <div className="kv-item">
                          <div className="kv-label">Officer ID</div>
                          <div className="kv-value mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                            {OFFICER_PROFILE.officerId}
                          </div>
                        </div>
                        <div className="kv-item">
                          <div className="kv-label">Role</div>
                          <div className="kv-value mono" style={{ fontSize: 11.5 }}>
                            {OFFICER_PROFILE.role}
                          </div>
                        </div>
                        <div className="kv-item">
                          <div className="kv-label">Name (Fictional)</div>
                          <div className="kv-value">{OFFICER_PROFILE.displayName}</div>
                        </div>
                        <div className="kv-item">
                          <div className="kv-label">Assigned Unit</div>
                          <div className="kv-value">{OFFICER_PROFILE.assignedUnit}</div>
                        </div>
                        <div className="kv-item">
                          <div className="kv-label">Assigned Case Scope</div>
                          <div className="kv-value mono">
                            {OFFICER_PROFILE.assignedCases.join(', ')}
                          </div>
                        </div>
                        <div className="kv-item">
                          <div className="kv-label">Session Status</div>
                          <div className="kv-value" style={{ color: '#69cf9f' }}>
                            Authenticated · Pending Policy Gate
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="panel" style={{ background: 'var(--bg-panel-subtle)' }}>
                    <div className="panel-header">
                      <h2 className="panel-title">Simulated Permission Boundaries</h2>
                    </div>
                    <div className="panel-body-compact stack-sm">
                      {OFFICER_PROFILE.permissions.map((perm) => (
                        <div
                          key={perm.key}
                          className="row-between"
                          style={{
                            fontSize: 12,
                            paddingBottom: 5,
                            borderBottom: '1px solid var(--border-subtle)',
                          }}
                        >
                          <span style={{ color: perm.granted ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                            {perm.label}
                          </span>
                          <span
                            className={`badge ${perm.granted ? 'badge-validated' : 'badge-unresolved'}`}
                            style={{ fontSize: 9.5 }}
                          >
                            {perm.granted ? 'Permitted' : 'Restricted'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="row-between">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => returnToAuthStage('auth_mfa')}
                  >
                    <ArrowLeft size={13} /> Back to MFA
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={confirmIdentityAndProceed}
                  >
                    Proceed to Access Control Check
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 03: ACCESS CONTROL VERIFICATION */}
          {state.authStage === 'auth_access' && (
            <div className="auth-card">
              <div className="panel-header">
                <div className="row" style={{ gap: 8 }}>
                  <Shield size={16} color="var(--accent)" />
                  <h1 className="panel-title">
                    Stage 03 · Case-Level Access Control Policy Evaluation (Simulated)
                  </h1>
                </div>
                <span className="badge badge-hypothesis">RBAC & Least Privilege</span>
              </div>
              <div className="panel-body stack-md">
                <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
                  Test both case files below to demonstrate simulated least-privilege enforcement.
                  Selecting an unassigned case triggers an explicit <strong>Access Denied</strong>{' '}
                  event logged to the session audit history without exposing its contents.
                </p>

                <div className="stack-sm">
                  {ACCESS_CASE_LIST.map((item) => {
                    const isDeniedHighlight = deniedBanner?.caseId === item.caseId;
                    return (
                      <div
                        key={item.caseId}
                        className={`policy-row ${
                          item.authorised ? 'allowed' : isDeniedHighlight ? 'denied' : ''
                        }`}
                      >
                        <div className="row-between" style={{ alignItems: 'flex-start', gap: 14 }}>
                          <div style={{ flex: 1 }}>
                            <div className="row-wrap" style={{ gap: 8, marginBottom: 4 }}>
                              <span className="mono" style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--text-primary)' }}>
                                {item.caseId}
                              </span>
                              <span
                                className={`badge ${
                                  item.authorised ? 'badge-validated' : 'badge-unresolved'
                                }`}
                              >
                                {item.authorised ? 'Authorised Scope' : 'Unauthorised Scope'}
                              </span>
                              <span className="mono muted" style={{ fontSize: 10.5 }}>
                                {item.policyCode}
                              </span>
                            </div>
                            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
                              {item.title}
                            </div>
                            <div className="muted" style={{ fontSize: 11.5, marginTop: 2 }}>
                              Unit: {item.assignedUnit} · Required Role: {item.requiredRole}
                            </div>
                          </div>
                          <button
                            type="button"
                            className={`btn ${item.authorised ? 'btn-primary' : 'btn-red'}`}
                            onClick={() => handleCaseClick(item.caseId)}
                          >
                            {item.authorised ? (
                              <>
                                Enter Operations Desk
                                <ArrowRight size={14} />
                              </>
                            ) : (
                              <>
                                <Ban size={14} />
                                Attempt Access (Demo Deny)
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {deniedBanner && (
                  <div className="callout callout-red">
                    <Ban
                      size={18}
                      color="var(--status-red)"
                      style={{ flexShrink: 0, marginTop: 2 }}
                    />
                    <div style={{ fontSize: 12.5 }}>
                      <div style={{ fontWeight: 700, color: '#f3a1a1', marginBottom: 3 }}>
                        ACCESS DENIED — {deniedBanner.caseId} ({deniedBanner.policyCode})
                      </div>
                      <div>{deniedBanner.reason}</div>
                      <div className="mono muted" style={{ fontSize: 11, marginTop: 4 }}>
                        Audit event recorded under Security History. Contents remain isolated.
                      </div>
                    </div>
                  </div>
                )}

                <div className="row-between">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => returnToAuthStage('auth_identity')}
                  >
                    <ArrowLeft size={13} /> Back to Identity
                  </button>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={resetDemo}>
                    Reset Demo Portal
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Bottom principle line */}
          <div className="row-between muted" style={{ fontSize: 11, padding: '0 4px' }}>
            <span className="row" style={{ gap: 6 }}>
              <CheckCircle2 size={13} color="var(--accent)" />
              Simulated frontend gate only — production requires backend-enforced IAM, MFA, and
              RBAC.
            </span>
            <span className="mono">{APP_CONFIG.version}</span>
          </div>
        </div>
      </main>
    </div>
  );
}
