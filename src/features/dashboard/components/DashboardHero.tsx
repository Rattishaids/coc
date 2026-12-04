import { Crown } from 'lucide-react';

export function DashboardHero() {
  return (
    <section
      aria-label="CLANVYRE War Room Hero"
      className="relative overflow-hidden border-b border-[#B832D4]/25 bg-[#190D29]"
    >
      {/* Fantasy Castle Twilight Backdrop */}
      <div aria-hidden="true" className="absolute inset-0">
        <img
          src="/images/backgrounds/war-room-castle-bg.webp"
          alt=""
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(184,50,212,0.36)_0%,rgba(84,22,118,0.28)_48%,rgba(25,13,41,0.75)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#3A1454]/15 via-[#250E3A]/30 to-[#190D29]" />
      </div>

      {/* Left Barbarian Character */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-10 hidden md:block xl:left-3"
      >
        <img
          src="/images/characters/barbarian.webp"
          alt=""
          className="h-[235px] w-auto object-contain object-bottom lg:h-[285px] xl:h-[312px] drop-shadow-[0_12px_28px_rgba(10,4,20,0.85)]"
        />
      </div>

      {/* Right Archer Queen Character */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 z-10 hidden md:block xl:right-3"
      >
        <img
          src="/images/characters/archer-queen.webp"
          alt=""
          className="h-[232px] w-auto object-contain object-bottom lg:h-[280px] xl:h-[308px] drop-shadow-[0_12px_28px_rgba(10,4,20,0.85)]"
        />
      </div>

      {/* Central Branding & Hero Heading */}
      <div className="relative z-20 mx-auto flex min-h-[250px] max-w-3xl flex-col items-center justify-center px-4 pb-11 pt-16 text-center sm:min-h-[290px] sm:pt-14 lg:min-h-[330px] lg:pb-12 lg:pt-10">
        <img
          src="/images/icons/clanvyre-emblem.webp"
          alt="CLANVYRE royal crest"
          className="mb-1 h-12 w-12 object-contain drop-shadow-[0_4px_14px_rgba(255,194,71,0.55)] sm:h-14 sm:w-14"
        />

        <div className="font-display text-5xl tracking-wider leading-none sm:text-6xl lg:text-[68px] drop-shadow-[0_6px_16px_rgba(15,6,28,0.95)]">
          <span className="bg-gradient-to-b from-[#FFF5C8] via-[#FFC247] to-[#EA8E23] bg-clip-text text-transparent">
            CLANVYRE
          </span>
        </div>

        {/* Purple & Gold Ribbon */}
        <div className="mt-1.5 inline-flex items-center justify-center rounded-md border border-[#FFC247]/65 bg-gradient-to-r from-[#6D178B] via-[#B832D4] to-[#6D178B] px-6 py-1 shadow-[0_6px_18px_rgba(184,50,212,0.5)]">
          <span className="font-display text-xs tracking-[0.16em] text-[#FFE28A] sm:text-sm">
            THE AI WAR ROOM
          </span>
        </div>

        {/* War Room Dashboard Title */}
        <div className="mt-4 flex items-center justify-center gap-2.5">
          <Crown
            className="h-5 w-5 shrink-0 fill-[#FFC247] text-[#FFC247] drop-shadow-[0_2px_6px_rgba(255,194,71,0.45)]"
            aria-hidden="true"
          />
          <h1 className="font-body text-xl font-extrabold tracking-tight text-[#F8F1FF] sm:text-2xl drop-shadow-[0_2px_8px_rgba(15,6,28,0.9)]">
            War Room Dashboard
          </h1>
          <Crown
            className="h-5 w-5 shrink-0 fill-[#FFC247] text-[#FFC247] drop-shadow-[0_2px_6px_rgba(255,194,71,0.45)]"
            aria-hidden="true"
          />
        </div>

        <p className="mt-1 text-xs font-medium text-[#D3C0E6] sm:text-sm drop-shadow-[0_2px_6px_rgba(15,6,28,0.95)]">
          Your AI command center for Clash of Clans
        </p>
      </div>
    </section>
  );
}
