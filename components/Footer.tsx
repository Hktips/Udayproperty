import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-navy py-14 pb-8 text-white">
      <div className="mx-auto max-w-wrap px-8">
        <div className="flex flex-wrap justify-between gap-10 pb-11">
          <a href="#top" className="flex items-center gap-2.5">
            <Image src="/logo." alt="Uday Properties" width={64} height={70} className="h-16 w-auto" />
          </a>

          <div className="flex flex-wrap gap-16">
            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.08em] text-gold">
                Explore
              </h4>
              <a href="#services" className="mb-2.5 block text-sm text-white/70 hover:text-white">
                Services
              </a>
              <a href="#types" className="mb-2.5 block text-sm text-white/70 hover:text-white">
                Property Types
              </a>
              <a href="#why" className="mb-2.5 block text-sm text-white/70 hover:text-white">
                Why Uday
              </a>
            </div>
            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.08em] text-gold">
                Contact
              </h4>
              <p className="mb-2.5 text-sm text-white/70">
                FNG Road, Garhi Gol Chakkar, Pushta Road, Sector 121
              </p>
              <a href="tel:+919871743747" className="mb-2.5 block text-sm text-white/70 hover:text-white">
                9871743747
              </a>
              <a
                href="mailto:udayyadav9256@gmail.com"
                className="mb-2.5 block text-sm text-white/70 hover:text-white"
              >
                udayyadav9256@gmail.com
              </a>
            </div>
            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.08em] text-gold">
                Dealing In
              </h4>
              <p className="mb-2.5 text-sm text-white/70">Residential</p>
              <p className="mb-2.5 text-sm text-white/70">Commercial</p>
              <p className="mb-2.5 text-sm text-white/70">Industrial</p>
              <p className="mb-2.5 text-sm text-white/70">Agricultural</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-[12.5px] text-white/60">
          <span>© {new Date().getFullYear()} Uday Properties. All rights reserved.</span>
          <span>Sale · Purchase · Rent — All Property Types</span>
        </div>
      </div>
    </footer>
  );
}
