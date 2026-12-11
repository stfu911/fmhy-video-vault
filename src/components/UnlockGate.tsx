import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle,
  FilmStrip,
  LinkSimple,
  LockKey,
  LockKeyOpen,
  SealCheck,
  UserPlus,
  WarningCircle,
} from '@phosphor-icons/react';
import {
  GATE_CONFIG,
  validatePastedPostUrl,
  type GateAccount,
} from '../config/gateConfig';
import { CATEGORY_SUMMARIES, VAULT_STATS } from '../data/videoVault';
import { SakugaButton } from './SakugaButton';

interface UnlockGateProps {
  onUnlock: () => void;
}

export function UnlockGate({ onUnlock }: UnlockGateProps) {
  const [followed, setFollowed] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(GATE_CONFIG.followStorageKey);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [verifyingId, setVerifyingId] = useState<string | null>(null);
  const [doneSignals, setDoneSignals] = useState<Record<string, number>>({});
  const [postUrl, setPostUrl] = useState('');
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(GATE_CONFIG.followStorageKey, JSON.stringify(followed));
    } catch {
      // ignore storage errors
    }
  }, [followed]);

  const acc1 = GATE_CONFIG.accounts[0];
  const acc2 = GATE_CONFIG.accounts[1];
  const follow1Done = !!followed[acc1.id];
  const follow2Done = !!followed[acc2.id];
  const postCheck = validatePastedPostUrl(postUrl);

  const completedSteps =
    (follow1Done ? 1 : 0) + (follow2Done ? 1 : 0) + (postCheck.valid ? 1 : 0);
  const readyToUnlock = completedSteps === 3;

  const handleFollowClick = (account: GateAccount) => {
    if (followed[account.id] || verifyingId === account.id) return;
    setVerifyingId(account.id);
    window.setTimeout(() => {
      setFollowed((prev) => ({ ...prev, [account.id]: true }));
      setVerifyingId((curr) => (curr === account.id ? null : curr));
      setDoneSignals((prev) => ({ ...prev, [account.id]: (prev[account.id] || 0) + 1 }));
    }, 1200);
  };

  const handleUnlockClick = () => {
    if (!readyToUnlock) {
      setTouched(true);
      return;
    }
    window.setTimeout(() => {
      onUnlock();
    }, 480);
  };

  return (
    <div className="max-w-[1220px] mx-auto px-4 sm:px-7 pt-10 sm:pt-14 pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* LEFT COLUMN: Editorial Headline + Locked Vault Manifest */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111317] border border-[#22262E]">
            <LockKey size={13} weight="bold" className="text-[#10B981]" />
            <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.08em] text-[#CBD5E1]">
              Members-Only Video Directory
            </span>
          </div>

          <div>
            <h1 className="font-display text-[40px] sm:text-[52px] font-bold tracking-[-0.035em] leading-[1.03] text-[#F8FAFC]">
              Every Free Streaming
              <br />
              Site in One Vault
            </h1>
            <p className="text-[15.5px] leading-[1.65] text-[#94A3B8] max-w-[48ch] mt-4">
              {VAULT_STATS.totalSites} verified streaming sites across {VAULT_STATS.totalCategories}{' '}
              categories — 4K movie aggregators, anime, live sports, downloads, Smart TV, and
              subtitle tools.
            </p>
          </div>

          {/* 3-Metric Vault Teaser Strip */}
          <div className="grid grid-cols-3 bg-[#111317] border border-[#20242C] rounded-[12px] overflow-hidden divide-x divide-[#20242C]">
            <div className="px-4 py-3.5">
              <div className="font-display text-[26px] sm:text-[28px] font-bold tracking-[-0.02em] leading-none text-[#F8FAFC]">
                {VAULT_STATS.totalSites}
              </div>
              <div className="font-mono-tech text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#64748B] mt-1.5">
                Curated Sites
              </div>
            </div>
            <div className="px-4 py-3.5">
              <div className="font-display text-[26px] sm:text-[28px] font-bold tracking-[-0.02em] leading-none text-[#10B981]">
                {VAULT_STATS.superstarCount}
              </div>
              <div className="font-mono-tech text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#64748B] mt-1.5">
                Superstars
              </div>
            </div>
            <div className="px-4 py-3.5">
              <div className="font-display text-[26px] sm:text-[28px] font-bold tracking-[-0.02em] leading-none text-[#F8FAFC]">
                {VAULT_STATS.totalCategories}
              </div>
              <div className="font-mono-tech text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#64748B] mt-1.5">
                Categories
              </div>
            </div>
          </div>

          {/* Redacted Vault Manifest Preview */}
          <div className="bg-[#111317] border border-[#20242C] rounded-[14px] p-5">
            <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-[#20242C]">
              <div className="flex items-center gap-2">
                <FilmStrip size={15} weight="bold" className="text-[#10B981]" />
                <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.07em] text-[#E2E8F0]">
                  Locked Vault Manifest
                </span>
              </div>
              <span className="font-mono-tech text-[10.5px] font-medium uppercase text-[#64748B]">
                URLs Redacted
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CATEGORY_SUMMARIES.map((cat) => (
                <div
                  key={cat.name}
                  className="flex items-center justify-between px-3 py-2 rounded-[8px] bg-[#0B0D10] border border-[#1C2027]"
                >
                  <span className="text-[13px] font-medium text-[#CBD5E1] truncate pr-2">
                    {cat.name}
                  </span>
                  <span className="font-mono-tech text-[11px] font-semibold text-[#10B981] shrink-0">
                    {cat.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: 3-Step Unlock Gate Card */}
        <div className="lg:col-span-6">
          <div className="bg-[#111317] border border-[#242933] rounded-[16px] p-5 sm:p-7 shadow-[0_18px_48px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.04)]">
            {/* Gate Header + Live Progress Bar */}
            <div className="flex items-center justify-between gap-3 mb-3.5">
              <div>
                <h2 className="font-display text-[22px] sm:text-[24px] font-bold tracking-[-0.025em] leading-tight text-[#F8FAFC]">
                  Complete 3 Steps to Unlock
                </h2>
                <p className="text-[13.5px] text-[#94A3B8] mt-1">
                  Follow both accounts and paste the post link to open all {VAULT_STATS.totalSites}{' '}
                  links.
                </p>
              </div>
              <span
                className={`font-mono-tech text-[12px] font-semibold px-3 py-1 rounded-full border shrink-0 ${
                  readyToUnlock
                    ? 'bg-[#10B981]/15 text-[#34D399] border-[#10B981]/40'
                    : 'bg-[#0B0D10] text-[#94A3B8] border-[#242933]'
                }`}
              >
                {completedSteps} / 3
              </span>
            </div>

            {/* Progress Track */}
            <div className="grid grid-cols-3 gap-1.5 mb-6" aria-hidden="true">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={`h-1.5 rounded-full transition-colors duration-300 ${
                    completedSteps >= step ? 'bg-[#10B981]' : 'bg-[#1F242D]'
                  }`}
                />
              ))}
            </div>

            {/* Steps List */}
            <div className="space-y-3.5">
              {GATE_CONFIG.accounts.map((account, idx) => {
                const isDone = !!followed[account.id];
                const isVerifying = verifyingId === account.id;
                return (
                  <div
                    key={account.id}
                    className={`rounded-[12px] border p-4 transition-colors ${
                      isDone
                        ? 'bg-[#0D1915] border-[#10B981]/45'
                        : 'bg-[#0B0D10] border-[#20242C]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`font-mono-tech text-[11px] font-semibold w-6 h-6 rounded-[6px] flex items-center justify-center shrink-0 ${
                            isDone
                              ? 'bg-[#10B981] text-[#041D15]'
                              : 'bg-[#171A20] text-[#94A3B8] border border-[#282D38]'
                          }`}
                        >
                          {idx + 1}
                        </span>

                        {account.avatar ? (
                          <img
                            src={account.avatar}
                            alt={account.displayName}
                            width={42}
                            height={42}
                            className="w-[42px] h-[42px] rounded-full object-cover border border-[#303642] shrink-0"
                          />
                        ) : (
                          <div className="w-[42px] h-[42px] rounded-full bg-[#171A20] border border-[#303642] flex items-center justify-center text-[#10B981] shrink-0">
                            <UserPlus size={19} weight="bold" />
                          </div>
                        )}

                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-display text-[15px] font-semibold text-[#F8FAFC] truncate">
                              {account.displayName}
                            </span>
                            {account.verified && (
                              <SealCheck
                                size={15}
                                weight="fill"
                                className="text-[#10B981] shrink-0"
                                aria-label="Verified"
                              />
                            )}
                          </div>
                          <div className="font-mono-tech text-[12px] font-medium text-[#94A3B8] truncate">
                            {account.handle}
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0">
                        <SakugaButton
                          variant="compact"
                          href={account.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          isActive={isDone}
                          doneSignal={doneSignals[account.id] || 0}
                          onClick={() => handleFollowClick(account)}
                          ariaLabel={`Follow ${account.handle} on X`}
                        >
                          <span className="inline-flex items-center gap-1.5">
                            {isDone ? (
                              <>
                                <CheckCircle size={14} weight="fill" />
                                <span>Followed</span>
                              </>
                            ) : isVerifying ? (
                              <span>Verifying...</span>
                            ) : (
                              <>
                                <span>Follow</span>
                                <ArrowUpRight size={13} weight="bold" />
                              </>
                            )}
                          </span>
                        </SakugaButton>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* STEP 3: Paste Required Post Link */}
              <div
                className={`rounded-[12px] border p-4 transition-colors ${
                  postCheck.valid
                    ? 'bg-[#0D1915] border-[#10B981]/45'
                    : 'bg-[#0B0D10] border-[#20242C]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
                  <label
                    htmlFor="post-link-input"
                    className="flex items-center gap-2.5 cursor-pointer"
                  >
                    <span
                      className={`font-mono-tech text-[11px] font-semibold w-6 h-6 rounded-[6px] flex items-center justify-center shrink-0 ${
                        postCheck.valid
                          ? 'bg-[#10B981] text-[#041D15]'
                          : 'bg-[#171A20] text-[#94A3B8] border border-[#282D38]'
                      }`}
                    >
                      3
                    </span>
                    <span className="font-display text-[15px] font-semibold text-[#F8FAFC]">
                      Paste the X Post Link
                    </span>
                  </label>

                  <div className="flex items-center gap-2">
                    {postCheck.valid && (
                      <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-semibold text-[#34D399]">
                        <CheckCircle size={14} weight="fill" />
                        <span>Verified</span>
                      </span>
                    )}
                    {GATE_CONFIG.requiredPostUrl && (
                      <SakugaButton
                        variant="compact"
                        href={GATE_CONFIG.requiredPostUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        isActive={!postCheck.valid}
                        ariaLabel="Open the required X post to copy its link"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <span>Open Post</span>
                          <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                        </span>
                      </SakugaButton>
                    )}
                  </div>
                </div>

                <div className="relative flex items-center">
                  <LinkSimple
                    size={16}
                    weight="bold"
                    className="absolute left-3.5 text-[#64748B] pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="post-link-input"
                    type="url"
                    value={postUrl}
                    onChange={(e) => {
                      setPostUrl(e.target.value);
                      if (!touched) setTouched(true);
                    }}
                    onBlur={() => setTouched(true)}
                    placeholder="https://x.com/Forhanix/status/..."
                    className="w-full bg-[#111317] border border-[#282D38] rounded-[9px] pl-10 pr-4 py-2.5 font-mono-tech text-[13px] text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#10B981] transition-colors"
                  />
                </div>

                {touched && !postCheck.valid && postCheck.reason ? (
                  <p className="flex items-center gap-1.5 text-[12px] font-medium text-[#F87171] mt-2 mb-0">
                    <WarningCircle size={14} weight="bold" className="shrink-0" />
                    <span>{postCheck.reason}</span>
                  </p>
                ) : (
                  <p className="text-[12px] text-[#94A3B8] mt-2 mb-0">
                    {GATE_CONFIG.requiredPostUrl
                      ? 'Click "Open Post" above, copy the post link, and paste it here.'
                      : 'Paste the X post URL (e.g. https://x.com/itsawful911/status/1234567890) to unlock.'}
                  </p>
                )}
              </div>
            </div>

            {/* UNLOCK CTA (Sakuga Primary Button) */}
            <div className="mt-6">
              <SakugaButton
                variant="primary"
                fullWidth
                disabled={!readyToUnlock}
                onClick={handleUnlockClick}
                ariaLabel={`Unlock all ${VAULT_STATS.totalSites} streaming sites`}
              >
                <span className="inline-flex items-center gap-2">
                  {readyToUnlock ? (
                    <LockKeyOpen size={17} weight="bold" />
                  ) : (
                    <LockKey size={17} weight="bold" />
                  )}
                  <span>
                    {readyToUnlock
                      ? `Unlock All ${VAULT_STATS.totalSites} Sites`
                      : `Complete ${3 - completedSteps} More Step${3 - completedSteps === 1 ? '' : 's'} to Unlock`}
                  </span>
                </span>
              </SakugaButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
