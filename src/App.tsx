import { useEffect, useMemo, useState } from 'react';
import {
  FilmSlate,
  LockKey,
  MagnifyingGlass,
  SealCheck,
  X,
} from '@phosphor-icons/react';
import { GATE_CONFIG } from './config/gateConfig';
import {
  ALL_VIDEO_SITES,
  CATEGORY_SUMMARIES,
  VAULT_STATS,
} from './data/videoVault';
import { setSakugaVfxEnabled } from './lib/sakugaFx';
import { UnlockGate } from './components/UnlockGate';
import { SiteCard } from './components/SiteCard';
import { SakugaToggle } from './components/SakugaToggle';
import { SakugaButton } from './components/SakugaButton';

type QuickTag = 'all' | '4k' | 'nopopup' | 'anime' | 'sports';

export default function App() {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem(GATE_CONFIG.storageKey) === 'true';
    } catch {
      return false;
    }
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [superstarsOnly, setSuperstarsOnly] = useState(false);
  const [quickTag, setQuickTag] = useState<QuickTag>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [vfxEnabled, setVfxEnabled] = useState(true);

  useEffect(() => {
    setSakugaVfxEnabled(vfxEnabled);
  }, [vfxEnabled]);

  const handleUnlock = () => {
    try {
      localStorage.setItem(GATE_CONFIG.storageKey, 'true');
    } catch {
      // ignore storage errors
    }
    setUnlocked(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRelock = () => {
    try {
      localStorage.removeItem(GATE_CONFIG.storageKey);
      localStorage.removeItem(GATE_CONFIG.followStorageKey);
    } catch {
      // ignore
    }
    setUnlocked(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredSites = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_VIDEO_SITES.filter((site) => {
      if (selectedCategory !== 'All' && site.category !== selectedCategory) return false;
      if (superstarsOnly && !site.superstar) return false;

      if (quickTag === '4k' && !site.description.toLowerCase().includes('4k')) return false;
      if (
        quickTag === 'nopopup' &&
        !site.description.toLowerCase().includes('redirect free')
      )
        return false;
      if (
        quickTag === 'anime' &&
        !`${site.subcategory} ${site.description}`.toLowerCase().includes('anime')
      )
        return false;
      if (
        quickTag === 'sports' &&
        !`${site.category} ${site.subcategory} ${site.description}`.toLowerCase().includes('sport')
      )
        return false;

      if (!q) return true;
      const hay = `${site.name} ${site.domain} ${site.category} ${site.subcategory} ${site.description}`.toLowerCase();
      return hay.includes(q);
    });
  }, [selectedCategory, superstarsOnly, quickTag, searchQuery]);

  const creator = GATE_CONFIG.accounts[0];
  const partner = GATE_CONFIG.accounts[1];

  return (
    <div className="min-h-[100dvh] flex flex-col">
      {/* Top Single-Line Studio Navbar */}
      <header className="sticky top-0 z-30 h-[64px] bg-[#090A0C]/90 backdrop-blur-md border-b border-[#1D2129]">
        <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-7 flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 shrink-0">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] bg-[#F8FAFC] text-[#090A0C]">
              <FilmSlate size={17} weight="bold" />
            </span>
            <span className="font-display text-[15px] sm:text-[16px] font-bold tracking-[-0.02em] text-[#F8FAFC]">
              Stream Vault
            </span>
            <span className="hidden sm:inline-block font-mono-tech text-[10.5px] font-medium uppercase tracking-[0.06em] px-2 py-0.5 rounded-[6px] bg-[#111317] border border-[#20242C] text-[#94A3B8]">
              Video Index
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {unlocked && (
              <button
                type="button"
                onClick={handleRelock}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] bg-[#111317] border border-[#242933] hover:border-[#475569] text-[#94A3B8] hover:text-[#F8FAFC] font-mono-tech text-[11px] font-medium cursor-pointer transition-colors"
                title="Reset unlock state to preview the gate again"
              >
                <LockKey size={13} weight="bold" />
                <span className="hidden sm:inline">Lock Gate</span>
              </button>
            )}

            <a
              href={creator.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#111317] border border-[#242933] hover:border-[#10B981]/60 transition-colors no-underline shrink-0"
            >
              {creator.avatar && (
                <img
                  src={creator.avatar}
                  alt={creator.displayName}
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px] rounded-full object-cover"
                />
              )}
              <span className="font-mono-tech text-[11.5px] font-medium text-[#E2E8F0]">
                {creator.handle}
              </span>
              <SealCheck size={14} weight="fill" className="text-[#10B981]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {!unlocked ? (
          <UnlockGate onUnlock={handleUnlock} />
        ) : (
          <div className="max-w-[1280px] mx-auto px-4 sm:px-7 pt-9 sm:pt-12 pb-16">
            {/* Unlocked Vault Header & Controls */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
              <div>
                <div className="flex items-baseline gap-3.5 flex-wrap">
                  <h1 className="font-display text-[34px] sm:text-[42px] font-bold tracking-[-0.03em] leading-none text-[#F8FAFC]">
                    Video Vault
                  </h1>
                  <span className="font-mono-tech text-[11.5px] font-medium uppercase tracking-[0.05em] px-2.5 py-1 rounded-full bg-[#10B981]/12 border border-[#10B981]/30 text-[#34D399]">
                    {filteredSites.length} of {VAULT_STATS.totalSites} shown
                  </span>
                </div>
                <p className="text-[14.5px] text-[#94A3B8] mt-2.5 max-w-[58ch]">
                  Unlocked access to all {VAULT_STATS.totalSites} curated streaming, anime, live
                  sports, download, Smart TV, and tracking resources.
                </p>
              </div>

              {/* Sakuga Toggles + Search */}
              <div className="flex flex-wrap items-center gap-5">
                <SakugaToggle
                  checked={superstarsOnly}
                  onChange={setSuperstarsOnly}
                  label="Superstars"
                  caption={`Top ${VAULT_STATS.superstarCount} picks`}
                  size="sm"
                />
                <SakugaToggle
                  checked={vfxEnabled}
                  onChange={setVfxEnabled}
                  label="Sakuga VFX"
                  caption={vfxEnabled ? 'Impact ON' : 'Springs only'}
                  size="sm"
                />

                <div className="w-full sm:w-[260px]">
                  <label
                    htmlFor="vault-search"
                    className="block font-mono-tech text-[10px] font-medium uppercase tracking-[0.08em] text-[#94A3B8] mb-1"
                  >
                    Search vault
                  </label>
                  <div className="relative flex items-center">
                    <MagnifyingGlass
                      size={15}
                      weight="bold"
                      className="absolute left-3 text-[#64748B] pointer-events-none"
                    />
                    <input
                      id="vault-search"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Moviexo, 4K, Anime, Sports..."
                      className="w-full bg-[#111317] border border-[#242933] rounded-[9px] pl-9 pr-8 py-2 text-[13.5px] text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#10B981] transition-colors"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-2.5 text-[#94A3B8] hover:text-[#F8FAFC] bg-transparent border-0 p-0.5 cursor-pointer"
                      >
                        <X size={14} weight="bold" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Category Filter Bar */}
            <div className="sticky top-[64px] z-20 -mx-4 sm:-mx-7 px-4 sm:px-7 py-3 mb-5 bg-[#090A0C]/92 backdrop-blur-md border-y border-[#1D2129]">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 dark-scroll">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className={`inline-flex items-center gap-2 shrink-0 px-3 py-1.5 rounded-[8px] border font-sans text-[12.5px] font-semibold cursor-pointer transition-colors ${
                    selectedCategory === 'All'
                      ? 'bg-[#F8FAFC] text-[#090A0C] border-[#FFFFFF]'
                      : 'bg-[#111317] text-[#CBD5E1] border-[#20242C] hover:border-[#475569] hover:text-[#F8FAFC]'
                  }`}
                >
                  <span>All</span>
                  <span className="font-mono-tech text-[11px] opacity-70">
                    {VAULT_STATS.totalSites}
                  </span>
                </button>

                {CATEGORY_SUMMARIES.map((cat) => {
                  const active = selectedCategory === cat.name;
                  return (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => setSelectedCategory(cat.name)}
                      className={`inline-flex items-center gap-2 shrink-0 px-3 py-1.5 rounded-[8px] border font-sans text-[12.5px] font-semibold cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#F8FAFC] text-[#090A0C] border-[#FFFFFF]'
                          : 'bg-[#111317] text-[#CBD5E1] border-[#20242C] hover:border-[#475569] hover:text-[#F8FAFC]'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="font-mono-tech text-[11px] opacity-70">{cat.count}</span>
                    </button>
                  );
                })}
              </div>

              {/* Quick Feature Tag Row */}
              <div className="flex items-center gap-2 mt-2.5 flex-wrap">
                <span className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.07em] text-[#64748B] mr-1">
                  Quick filter:
                </span>
                {(
                  [
                    ['all', 'Any'],
                    ['4k', '4K Streams'],
                    ['nopopup', 'Popup + Redirect Free'],
                    ['anime', 'Anime'],
                    ['sports', 'Live Sports'],
                  ] as Array<[QuickTag, string]>
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setQuickTag(key)}
                    className={`px-2.5 py-1 rounded-[6px] font-mono-tech text-[11px] font-medium border cursor-pointer transition-colors ${
                      quickTag === key
                        ? 'bg-[#0D1E18] text-[#34D399] border-[#10B981]/50'
                        : 'bg-[#111317] text-[#94A3B8] border-[#1F242D] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Site Cards Grid */}
            {filteredSites.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSites.map((site) => (
                  <SiteCard key={site.id} site={site} />
                ))}
              </div>
            ) : (
              <div className="bg-[#111317] border border-dashed border-[#2A303C] rounded-[14px] p-10 text-center">
                <p className="font-display text-[19px] font-semibold text-[#F8FAFC] mb-2">
                  No sites match those filters
                </p>
                <p className="text-[14px] text-[#94A3B8] mb-5">
                  Try clearing your search or resetting the category filter.
                </p>
                <SakugaButton
                  variant="secondary"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSuperstarsOnly(false);
                    setQuickTag('all');
                    setSearchQuery('');
                  }}
                >
                  Reset filters
                </SakugaButton>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1D2129] bg-[#0B0D10]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-7 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono-tech text-[11.5px] text-[#64748B]">
          <div>© 2026 Stream Vault · Curated Video Index</div>
          <div className="flex items-center gap-3 flex-wrap">
            <a
              href={creator.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#CBD5E1] hover:text-[#10B981] no-underline font-medium transition-colors"
            >
              Credit: {creator.displayName} ({creator.handle})
            </a>
            <span className="text-[#282D38]">/</span>
            <a
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#94A3B8] hover:text-[#10B981] no-underline transition-colors"
            >
              {partner.handle}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
