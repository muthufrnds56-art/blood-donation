import React from "react";

const Footer = () => (
  <footer className="border-t border-line mt-24">
    <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-4 text-sm text-ink/70">
      <p className="font-display text-ink text-base">LifeLink</p>
      <p>Connecting donors and hospitals — every unit, every organ, tracked with care.</p>
      <p className="font-mono text-xs">&copy; {new Date().getFullYear()} LifeLink Network</p>
    </div>
  </footer>
);

export default Footer;
