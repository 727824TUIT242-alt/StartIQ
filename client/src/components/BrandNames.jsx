import { Sparkles, Globe, Palette } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import CopyButton    from "@/components/ui/CopyButton";
import Badge         from "@/components/ui/Badge";

export default function BrandNames({ branding }) {
  if (!branding) return null;
  const { brandNames, taglines, brandPersonality, visualIdentity, launchCopy } = branding;

  return (
    <div className="glass-card space-y-5">
      <SectionHeader icon={Sparkles} title="Brand Identity">
        <CopyButton text={branding} />
      </SectionHeader>

      {/* Brand names */}
      {brandNames?.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {brandNames.map((b, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-white/3 border border-white/6
                         hover:border-brand-500/30 transition-all duration-200 space-y-2"
            >
              <div className="flex items-start justify-between">
                <p className="font-bold text-lg text-white">{b.name}</p>
                {i === 0 && <Badge variant="brand">Top Pick</Badge>}
              </div>
              <p className="flex items-center gap-1 text-xs text-brand-400">
                <Globe className="w-3 h-3" />{b.domain}
              </p>
              {b.pronunciation && (
                <p className="text-xs text-gray-500">/{b.pronunciation}/</p>
              )}
              <p className="text-xs text-gray-400 leading-relaxed">{b.reasoning}</p>
            </div>
          ))}
        </div>
      )}

      {/* Taglines */}
      {taglines?.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Taglines</p>
          <div className="space-y-2">
            {taglines.map((t, i) => (
              <div key={i} className="flex items-start justify-between gap-3 p-3 rounded-xl bg-white/3 border border-white/6">
                <div className="space-y-0.5">
                  <p className="text-sm text-white font-medium">&ldquo;{t.tagline}&rdquo;</p>
                  <p className="text-xs text-gray-500">{t.tone} · {t.useCase}</p>
                </div>
                <CopyButton text={t.tagline} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Visual identity */}
      {visualIdentity?.colorPalette?.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
            <Palette className="w-3 h-3" /> Color Palette
          </p>
          <div className="flex gap-2 flex-wrap">
            {visualIdentity.colorPalette.map((c, i) => (
              <div key={i} className="flex items-center gap-2 rounded-lg px-3 py-2 bg-white/3 border border-white/6">
                <div
                  className="w-4 h-4 rounded-full ring-1 ring-white/10"
                  style={{ background: c.hex }}
                />
                <div>
                  <p className="text-xs font-medium text-white">{c.role}</p>
                  <p className="text-xs text-gray-500">{c.hex}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Launch copy */}
      {launchCopy && (
        <div className="rounded-xl p-4 bg-gradient-to-br from-brand-900/30 to-violet-900/20
                        border border-brand-500/15 space-y-3">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Landing Page Copy</p>
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-2">
              <p className="text-base font-bold text-white">{launchCopy.heroHeadline}</p>
              <CopyButton text={launchCopy.heroHeadline} />
            </div>
            <p className="text-sm text-gray-300">{launchCopy.heroSubheadline}</p>
            <div className="flex items-center gap-3 pt-1">
              <span className="btn-primary py-1.5 px-4 text-xs pointer-events-none">
                {launchCopy.ctaButton}
              </span>
              {launchCopy.productHuntTagline && (
                <span className="text-xs text-gray-500 italic">{launchCopy.productHuntTagline}</span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
