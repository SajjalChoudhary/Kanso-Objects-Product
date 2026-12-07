export function MaterialsSection() {
  const pillars = [
    {
      index: '01.',
      title: 'Precision Metal & Timber',
      description:
        'Solid C360 architectural brass, 6061-T6 aluminum, and FSC-certified American black walnut machined to tight tolerances and finished without synthetic lacquers.',
      image: '/src/assets/images/product_brass_ruler_1796402240416.jpg',
      imageAlt: 'Solid brushed brass architectural ruler resting on limestone',
    },
    {
      index: '02.',
      title: 'High-Fired Stoneware',
      description:
        'Wheel-thrown and slip-cast Japanese ceramics fired at 1,260°C for thermal retention, subtle mineral texture, and lead-free everyday durability.',
      image: '/src/assets/images/product_ceramic_coasters_1796402240212.jpg',
      imageAlt: 'Pair of unglazed charcoal and sand stoneware ceramic coasters',
    },
    {
      index: '03.',
      title: 'Archival Cotton Paper',
      description:
        'Acid-free cotton-blend sheets and vegetable-tanned bookbinding leather crafted so notebooks open flat from the first page to the last.',
      image: '/src/assets/images/product_leather_sketchbook_1796402241179.jpg',
      imageAlt: 'Vegetable-tanned leather bound sketchbook with deckle-edge cotton pages',
    },
  ];

  return (
    <section
      id="materials"
      className="border-t border-slate-200 bg-white py-14 transition-colors duration-200 dark:border-zinc-800 dark:bg-zinc-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="studio" className="max-w-2xl">
          <p className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-zinc-400">
            Craftsmanship &amp; Provenance
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-100"
          >
            Honest materials built for daily desks.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-slate-200 pt-8 md:grid-cols-3 dark:border-zinc-800">
          {pillars.map((pillar) => (
            <div key={pillar.index} className="group flex flex-col">
              <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-zinc-800 dark:bg-zinc-800">
                <img
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-zinc-100">
                <span
                  style={{ color: 'var(--accent-text)' }}
                  className="font-mono mr-2 text-sm font-medium tabular-nums"
                >
                  {pillar.index}
                </span>
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
