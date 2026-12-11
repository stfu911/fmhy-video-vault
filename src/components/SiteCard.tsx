import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Sparkle, Star } from '@phosphor-icons/react';
import type { VideoSite } from '../data/videoVault';
import { SakugaButton } from './SakugaButton';

async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    return;
  } catch {
    // fallback
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
}

interface SiteCardProps {
  site: VideoSite;
}

export function SiteCard({ site }: SiteCardProps) {
  const [copied, setCopied] = useState(false);
  const [doneSignal, setDoneSignal] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    await copyText(site.url);
    setCopied(true);
    setDoneSignal((n) => n + 1);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1700);
  };

  return (
    <article
      className={`vault-card flex flex-col justify-between p-4 sm:p-5 ${
        site.superstar ? 'vault-card--superstar' : ''
      }`}
    >
      <div>
        {/* Top Metadata Bar */}
        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#1D2129]">
          <span className="font-mono-tech text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#94A3B8] truncate">
            {site.subcategory}
          </span>

          {site.superstar ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#10B981]/15 text-[#34D399] border border-[#10B981]/35 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.05em] shrink-0">
              <Sparkle size={10} weight="fill" aria-hidden="true" />
              <span>Superstar</span>
            </span>
          ) : site.starred ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#171A20] text-[#CBD5E1] border border-[#282D38] font-mono-tech text-[10px] font-medium uppercase tracking-[0.05em] shrink-0">
              <Star size={10} weight="fill" className="text-[#10B981]" aria-hidden="true" />
              <span>Starred</span>
            </span>
          ) : (
            <span className="font-mono-tech text-[10px] font-medium uppercase text-[#64748B] shrink-0">
              Pick
            </span>
          )}
        </div>

        {/* Name & Domain */}
        <h3 className="font-display text-[18px] font-semibold tracking-[-0.02em] leading-snug text-[#F8FAFC]">
          {site.name}
        </h3>
        <p className="font-mono-tech text-[11.5px] font-normal text-[#64748B] mt-0.5 truncate">
          {site.domain}
        </p>

        {/* Feature Chips */}
        <div className="flex flex-wrap gap-1.5 mt-3.5 mb-4">
          {site.tags.slice(0, 6).map((tag) => {
            const isHi = tag === '4K' || tag.toLowerCase().includes('redirect free');
            return (
              <span
                key={tag}
                className={`font-mono-tech text-[10.5px] font-medium px-2 py-0.5 rounded-[6px] border ${
                  isHi
                    ? 'bg-[#0D1E18] text-[#34D399] border-[#10B981]/30'
                    : 'bg-[#0B0D10] text-[#94A3B8] border-[#1F242D]'
                }`}
              >
                {tag}
              </span>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#1A1E26]">
        <SakugaButton
          variant="compact"
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
          isActive={site.superstar}
          ariaLabel={`Open ${site.name}`}
        >
          <span className="inline-flex items-center gap-1.5">
            <span>Open</span>
            <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
          </span>
        </SakugaButton>

        <SakugaButton
          variant="compact"
          onClick={handleCopy}
          isActive={copied}
          doneSignal={doneSignal}
          ariaLabel={`Copy URL for ${site.name}`}
        >
          <span className="inline-flex items-center gap-1.5">
            {copied ? (
              <Check size={13} weight="bold" aria-hidden="true" />
            ) : (
              <Copy size={13} weight="bold" aria-hidden="true" />
            )}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </span>
        </SakugaButton>
      </div>
    </article>
  );
}
