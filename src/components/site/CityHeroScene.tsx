import Image from "next/image";
import { Icon } from "@/components/Icon";
import { platformLogos } from "@/lib/platform-logos";

const platforms = [
  platformLogos.chatgpt,
  platformLogos.gemini,
  platformLogos.perplexity,
  platformLogos.claude,
];

export function CityHeroScene({ city }: { city: string }) {
  return (
    <div className="relative mx-auto h-[360px] w-full max-w-[520px] sm:h-[390px] lg:h-[420px]">
      {/* glow bed */}
      <div
        className="pointer-events-none absolute inset-x-8 inset-y-10 rounded-full bg-gradient-to-br from-gold-100/60 via-blue-200/40 to-transparent blur-[70px]"
        aria-hidden="true"
      />

      <div className="absolute inset-0 [perspective:1200px]">
        <div className="relative h-full w-full [transform-style:preserve-3d]">
          {/* card A — organic rankings */}
          <div className="hero-float-slow absolute left-[1%] top-[4%] z-0 w-[56%] rotate-[-6deg]">
            <div className="rounded-2xl border border-line bg-white/95 p-3.5 shadow-[0_24px_50px_-35px_rgba(10, 37, 64,0.55)]">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-muted">
                  Organic
                </p>
                <span className="rounded-full bg-gold-100 px-1.5 py-0.5 font-mono text-[0.44rem] font-semibold text-gold-600">
                  #1
                </span>
              </div>
              <div className="mt-2 space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-blue-100" />
                <div className="h-1.5 w-4/5 rounded-full bg-blue-100" />
                <div className="h-1.5 w-2/3 rounded-full bg-blue-100" />
              </div>
              <p className="mt-2 text-[0.5rem] font-medium text-blue-600">digital marketing {city}</p>
            </div>
          </div>

          {/* card B — map pack */}
          <div className="hero-float absolute right-0 top-[26%] z-10 w-[50%] rotate-[4deg]" style={{ animationDelay: "-2s" }}>
            <div className="rounded-2xl border border-line bg-white/95 p-3.5 shadow-[0_24px_50px_-35px_rgba(10, 37, 64,0.55)]">
              <p className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-muted">
                Map pack
              </p>
              <div className="mt-2 space-y-1.5">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <span className="flex h-4 w-4 items-center justify-center rounded bg-blue-50 text-blue-600">
                      <Icon name="pin" size={8} />
                    </span>
                    <span
                      className={`h-1.5 rounded-full ${i === 0 ? "w-3/4 bg-blue-200" : "w-2/3 bg-line"}`}
                    />
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[0.5rem] font-medium text-blue-600">Top 3 nearby</p>
            </div>
          </div>

          {/* card C — AI answer */}
          <div className="absolute inset-x-0 bottom-[2%] z-20 flex justify-center">
            <div className="hero-tilt w-[72%] max-w-[330px]">
              <div className="rounded-2xl border border-line bg-white p-4 shadow-[0_45px_90px_-45px_rgba(10, 37, 64,0.65)]">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-[#0A2540] to-[#1E4DB7] text-white">
                      <Icon name="sparkles" size={12} />
                    </span>
                    <p className="text-[0.64rem] font-semibold text-navy-900">AI answer</p>
                  </div>
                  <div className="flex -space-x-1.5">
                    {platforms.map((src, i) => (
                      <span
                        key={i}
                        className="flex h-5 w-5 items-center justify-center rounded-full border border-line bg-white"
                      >
                        <Image
                          src={src}
                          alt=""
                          width={10}
                          height={10}
                          unoptimized
                          className="h-2.5 w-2.5 object-contain"
                        />
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-3 rounded-lg bg-cloud-50 px-2.5 py-1.5 text-[0.54rem] leading-snug text-muted">
                  “best digital marketing agency in {city}”
                </p>

                <div className="mt-2.5 space-y-1.5">
                  <div className="h-1.5 w-full rounded-full bg-line" />
                  <div className="h-1.5 w-11/12 rounded-full bg-line" />
                  <div className="h-1.5 w-3/4 rounded-full bg-line" />
                </div>

                <div className="mt-3 flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50/70 px-2.5 py-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-white text-blue-600">
                    <Icon name="check" size={10} />
                  </span>
                  <p className="text-[0.56rem] font-semibold text-navy-900">
                    Digimark — cited source
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* floating keyword pills */}
          <span
            className="hero-float absolute right-[6%] top-[8%] z-30 rounded-full border border-line bg-white/90 px-2.5 py-1 font-mono text-[0.48rem] font-semibold uppercase tracking-[0.12em] text-blue-700 shadow-[0_12px_24px_-18px_rgba(10, 37, 64,0.6)] backdrop-blur-sm"
            style={{ animationDelay: "-1s" }}
          >
            AEO
          </span>
          <span
            className="hero-float-slow absolute bottom-[26%] left-[2%] z-30 rounded-full border border-line bg-white/90 px-2.5 py-1 font-mono text-[0.48rem] font-semibold uppercase tracking-[0.12em] text-blue-700 shadow-[0_12px_24px_-18px_rgba(10, 37, 64,0.6)] backdrop-blur-sm"
            style={{ animationDelay: "-3s" }}
          >
            GEO
          </span>
        </div>
      </div>
    </div>
  );
}
