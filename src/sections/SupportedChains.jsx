import React from 'react';
import SectionHeading from '@/ui/SectionHeading';
import Card from '@/ui/Card';

const EthLogo = () => <svg viewBox="0 0 32 32" className="w-8 h-8 fill-current"><path d="M15.925 23.969L15.875 24v7.5l15.875-22.344L15.925 23.969z" opacity=".6"/><path d="M15.925 23.969L0 9.156 15.875 31.5v-7.531z"/><path d="M15.925 21.844l15.875-10.406L15.925 0v21.844z" opacity=".6"/><path d="M15.925 21.844V0L0 11.438l15.925 10.406z" opacity=".8"/></svg>;
const BtcLogo = () => <svg viewBox="0 0 32 32" className="w-8 h-8 fill-current"><path d="M32 16c0 8.837-7.163 16-16 16S0 24.837 0 16 7.163 0 16 0s16 7.163 16 16zm-8.868-4.48c.365-2.455-1.503-3.774-4.05-4.597l.827-3.32-2.023-.504-.805 3.232c-.53-.133-1.077-.26-1.616-.39l.81-3.254-2.023-.504-.827 3.32c-.443-.105-.873-.207-1.29-.315l.002-.007-2.793-.695-.538 2.164s1.504.343 1.474.368c.823.205.972.75.947 1.183l-1.464 5.88a1.64 1.64 0 0 1-.295-.072c.097.025.195.05.297.076l-2.073 8.318c-.114.284-.403.71-.963.57.022.027-1.474-.368-1.474-.368l-1.008 2.32 2.64.657c.49.123.972.25 1.446.37l-.837 3.36 2.022.503.826-3.322c.545.143 1.077.275 1.602.4l-.823 3.31 2.022.504.838-3.364c3.42.652 5.992.39 7.07-2.705.87-2.49-.033-3.92-1.84-4.86 1.31-.303 2.298-1.168 2.564-2.955zm-4.324 6.275c-.588 2.364-4.55 1.088-5.836.768l1.043-4.186c1.285.32 5.4 1.01 4.793 3.418zm.575-6.096c-.534 2.148-3.834 1.025-4.898.76l.942-3.784c1.065.265 4.512.834 3.956 3.024z"/></svg>;
const PolyLogo = () => <svg viewBox="0 0 32 32" className="w-8 h-8 fill-current"><path d="M21.733 9.43l-5.632-3.23a1.764 1.764 0 0 0-1.748 0L8.72 9.43a1.71 1.71 0 0 0-.874 1.503v6.46c0 .61.326 1.173.874 1.503l5.632 3.23a1.764 1.764 0 0 0 1.748 0l5.632-3.23a1.71 1.71 0 0 0 .874-1.503v-6.46a1.71 1.71 0 0 0-.874-1.503z"/></svg>;
const SolLogo = () => <svg viewBox="0 0 32 32" className="w-8 h-8 fill-current"><path d="M5.132 23.36h21.736l-3.32 3.32H1.812l3.32-3.32zm0-14.72h21.736l-3.32 3.32H1.812l3.32-3.32zm21.736 7.36H5.132l3.32-3.32h21.736l-3.32 3.32z"/></svg>;

export default function SupportedChains() {
  const chains = [
    { name: "Ethereum", desc: "Full ERC-20 token tracking, gas price monitoring", icon: EthLogo },
    { name: "Bitcoin", desc: "UTXO-based transaction monitoring, address balance tracking", icon: BtcLogo },
    { name: "Polygon", desc: "Layer 2 token and transaction monitoring", icon: PolyLogo },
    { name: "Solana", desc: "SPL token tracking, program interaction alerts", icon: SolLogo }
  ];

  return (
    <section id="chains" data-section="chains" className="min-h-[120vh] flex flex-col justify-center px-6 relative z-10 pointer-events-none">
      <div className="max-w-5xl mx-auto w-full pointer-events-auto">
        <SectionHeading 
          label="Coverage"
          title="Any chain. One standard."
          className="mb-12"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {chains.map((chain, i) => {
            const Icon = chain.icon;
            return (
              <div key={i}>
                <Card className="p-6 flex items-start gap-4">
                  <div className="text-[var(--color-accent-amber)] pt-1">
                    <Icon />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-[var(--color-text-signal)] mb-1">
                      {chain.name}
                    </h3>
                    <p className="font-body text-sm text-[var(--color-text-steel)]">
                      {chain.desc}
                    </p>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
