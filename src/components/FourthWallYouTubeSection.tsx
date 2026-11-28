import React, { useState, useEffect } from 'react';
import { Youtube, ArrowUpRight, Play } from 'lucide-react';
import { AHMED_CONFIG } from '../data/config';
import { TikTokLogo, InstagramLogo } from './TechLogos';
import { useLanguage } from '../context/LanguageContext';
import { useYouTubeChannelProfile } from '../services/youtubeChannelService';
import { RevealOnScroll } from './RevealOnScroll';

interface FourthWallYouTubeSectionProps {
  variant?: 'overview' | 'projects';
}

export const FourthWallYouTubeSection: React.FC<FourthWallYouTubeSectionProps> = ({
  variant = 'overview',
}) => {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';

  const { data: channelProfile, isFetching } = useYouTubeChannelProfile('@4thWallHQ');
  const [avatarSourceStage, setAvatarSourceStage] = useState<'proxy' | 'direct' | 'fallback'>('proxy');
  const [avatarLoaded, setAvatarLoaded] = useState(false);

  const proxyAvatarUrl = channelProfile?.avatarUrl || null;
  const directAvatarUrl = channelProfile?.directAvatarUrl || null;

  useEffect(() => {
    setAvatarLoaded(false);
    if (proxyAvatarUrl) {
      setAvatarSourceStage('proxy');
    } else if (directAvatarUrl) {
      setAvatarSourceStage('direct');
    } else {
      setAvatarSourceStage('fallback');
    }
  }, [proxyAvatarUrl, directAvatarUrl]);

  const activeAvatarUrl =
    avatarSourceStage === 'proxy'
      ? proxyAvatarUrl
      : avatarSourceStage === 'direct'
      ? directAvatarUrl
      : null;

  const handleAvatarError = () => {
    setAvatarLoaded(false);
    if (avatarSourceStage === 'proxy' && directAvatarUrl) {
      setAvatarSourceStage('direct');
    } else {
      setAvatarSourceStage('fallback');
    }
  };

  const resolvedChannelTitle = channelProfile?.title || 'Fourth Wall';
  const resolvedHandle = channelProfile?.handle || '@4thWallHQ';
  const resolvedChannelUrl = channelProfile?.channelUrl || AHMED_CONFIG.socials.youtube;

  return (
    <section
      aria-labelledby={`fourth-wall-heading-${variant}`}
      className={
        variant === 'overview'
          ? 'max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12 w-full'
          : 'mt-10 sm:mt-12 w-full'
      }
    >
      <RevealOnScroll>
        <div className="card-shimmer relative overflow-hidden rounded-2xl bg-white/95 dark:bg-[#0f1117]/86 backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.09] hover:border-[#0284ff]/45 px-5 py-5 sm:px-7 sm:py-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.05)] transition-colors">
          {/* Subtle Ambient Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -end-16 w-64 h-64 rounded-full bg-red-500/[0.06] dark:bg-red-500/[0.08] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -start-16 w-64 h-64 rounded-full bg-[#0284ff]/[0.06] dark:bg-[#0284ff]/[0.08] blur-3xl"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            {/* Circular Live YouTube Channel Avatar + Editorial Copy */}
            <div className="flex items-start sm:items-center gap-4 min-w-0">
              <a
                href={resolvedChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`${resolvedChannelTitle} (${resolvedHandle})`}
                aria-label={`${resolvedChannelTitle} on YouTube (${resolvedHandle})`}
                className="group relative w-14 h-14 sm:w-16 sm:h-16 rounded-full shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff]"
              >
                <div className="relative w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-[#0d1322] via-[#090c14] to-[#111827] border-2 border-slate-300/75 dark:border-white/20 group-hover:border-[#0284ff] transition-colors flex items-center justify-center shadow-md">
                  {activeAvatarUrl ? (
                    <>
                      {!avatarLoaded && (
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-slate-200 dark:bg-slate-800 skeleton-shimmer"
                        />
                      )}
                      <img
                        src={activeAvatarUrl}
                        alt={`${resolvedChannelTitle} YouTube channel icon`}
                        referrerPolicy="no-referrer"
                        onLoad={() => setAvatarLoaded(true)}
                        onError={handleAvatarError}
                        className={`w-full h-full rounded-full object-cover transition-opacity duration-300 ${
                          avatarLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </>
                  ) : isFetching && !channelProfile?.fallback ? (
                    <div
                      aria-hidden="true"
                      className="w-full h-full rounded-full bg-slate-200 dark:bg-slate-800 skeleton-shimmer"
                    />
                  ) : (
                    /* Circular 4W Geometric Emblem Fallback */
                    <svg
                      viewBox="0 0 48 48"
                      className="w-9 h-9"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id={`fw-grad-${variant}`} x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#38bdf8" />
                          <stop offset="55%" stopColor="#0284ff" />
                          <stop offset="100%" stopColor="#60a5fa" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M11 10H33V16M37 22V38H15V32M11 18V38H15"
                        fill="none"
                        stroke={`url(#fw-grad-${variant})`}
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <text
                        x="24"
                        y="27.5"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="12.5"
                        fontWeight="800"
                        fontFamily="Outfit, system-ui, sans-serif"
                        letterSpacing="-0.5"
                      >
                        4W
                      </text>
                    </svg>
                  )}
                </div>

                {/* Crisp YouTube Play Mark */}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -end-0.5 w-6 h-6 rounded-full bg-red-600 text-white border-2 border-white dark:border-[#0f1117] flex items-center justify-center shadow-sm"
                >
                  <Play size={9} fill="currentColor" className="ms-0.5" />
                </span>
              </a>

              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                  <span className="font-mono font-bold text-red-600 dark:text-red-400">
                    YouTube
                  </span>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                    ·
                  </span>
                  <span className="font-mono font-semibold text-[#0369a1] dark:text-[#38bdf8]" dir="ltr">
                    {resolvedHandle}
                  </span>
                </div>

                <h3
                  id={`fourth-wall-heading-${variant}`}
                  className="font-display text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight"
                >
                  {isAr
                    ? `${resolvedChannelTitle} على يوتيوب`
                    : `${resolvedChannelTitle} on YouTube`}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-[#94a3b8] leading-relaxed max-w-2xl">
                  {isAr
                    ? 'شروحات تطبيقات Flutter، تطبيقات Clean Architecture عملية، ومشاركة رحلة البناء والتطوير خطوة بخطوة.'
                    : 'Flutter app walkthroughs, Clean Architecture builds, and building-in-public engineering notes.'}
                </p>
              </div>
            </div>

            {/* Channel & Social Platform Actions */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={resolvedChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-kinetic inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-bold shadow-sm shadow-red-600/20 transition-colors whitespace-nowrap"
              >
                <Youtube size={16} className="shrink-0" />
                <span>{isAr ? 'زيارة القناة' : 'Visit Channel'}</span>
                <ArrowUpRight size={14} className="shrink-0" />
              </a>

              <a
                href={AHMED_CONFIG.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                title="TikTok · @4thwallhq"
                aria-label="TikTok · @4thwallhq"
                className="btn-kinetic inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-xl bg-slate-50 dark:bg-white/[0.04] hover:bg-[#0284ff]/[0.08] dark:hover:bg-[#0284ff]/[0.12] text-slate-800 dark:text-slate-200 hover:text-[#0369a1] dark:hover:text-[#38bdf8] border border-slate-200 dark:border-white/10 hover:border-[#0284ff]/45 text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <TikTokLogo size={13} className="shrink-0" />
                <span>TikTok</span>
              </a>

              <a
                href={AHMED_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram · @4thwallhq"
                aria-label="Instagram · @4thwallhq"
                className="btn-kinetic inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-xl bg-slate-50 dark:bg-white/[0.04] hover:bg-[#0284ff]/[0.08] dark:hover:bg-[#0284ff]/[0.12] text-slate-800 dark:text-slate-200 hover:text-[#0369a1] dark:hover:text-[#38bdf8] border border-slate-200 dark:border-white/10 hover:border-[#0284ff]/45 text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <InstagramLogo size={14} className="shrink-0" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
