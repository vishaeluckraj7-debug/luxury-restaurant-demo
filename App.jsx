import { motion } from 'framer-motion'

const sectionFade = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
}

const cardHover = {
  scale: 1.02,
  y: -4,
  transition: { duration: 0.25, ease: 'easeOut' },
}

export default function App() {
  return (
    <div className="relative overflow-hidden bg-black text-white font-sans">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.18),_transparent_28%)] blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-[radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.14),_transparent_30%)] blur-3xl" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-orange-300">Maison de Luxe</p>
            <span className="text-xl font-black tracking-tight text-white">Ocean Grill</span>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
            {['Experience', 'Menu', 'Atmosphere', 'Reviews', 'Book'].map((label) => (
              <a key={label} href={`#${label.toLowerCase()}`} className="transition hover:text-white">
                {label}
              </a>
            ))}
          </nav>

          <button className="rounded-full border border-orange-400/20 bg-orange-500/10 px-5 py-2 text-sm font-semibold text-orange-200 transition hover:border-orange-300/40 hover:bg-orange-500/20 hover:text-orange-100">
            Reserve
          </button>
        </div>
      </header>

      <main className="relative">
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,184,108,0.12),_transparent_25%)]" />
          <div className="relative mx-auto flex max-w-7xl flex-col gap-16 px-6 py-24 lg:flex-row lg:items-center lg:px-8">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={sectionFade}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="max-w-2xl space-y-8"
            >
              <span className="inline-flex rounded-full bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.3em] text-orange-300 ring-1 ring-white/10 shadow-sm">
                Luxury Seafood & Grill
              </span>

              <h1 className="text-5xl font-black tracking-tight text-white md:text-6xl">
                A Cinematic Fine Dining Experience by the Sea
              </h1>

              <p className="max-w-xl text-lg leading-8 text-zinc-300">
                Discover a premium restaurant website with dramatic storytelling, rich golden accents, and layered glass surfaces built to convert high-end dining clients.
              </p>

              <div className="flex flex-col gap-4 sm:flex-row">
                <button className="rounded-full bg-orange-500 px-7 py-3 text-sm font-semibold text-black transition hover:bg-orange-400">
                  Reserve a Table
                </button>
                <button className="rounded-full border border-white/10 bg-white/5 px-7 py-3 text-sm font-semibold text-white transition hover:border-orange-300/40 hover:bg-white/10">
                  View Menu
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-zinc-950/95 shadow-[0_70px_100px_-60px_rgba(0,0,0,0.9)]"
            >
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop"
                alt="Luxury restaurant interior"
                className="h-[520px] w-full object-cover object-center sm:h-[540px]"
              />
              <div className="absolute inset-x-0 bottom-0 flex translate-y-10 justify-between gap-4 rounded-t-3xl bg-gradient-to-t from-black/90 to-transparent px-6 py-5 backdrop-blur">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-zinc-400">Ocean Grill</p>
                  <p className="text-xl font-semibold text-white">Coastal Dining</p>
                </div>
                <span className="rounded-full bg-orange-400/10 px-3 py-1 text-sm font-semibold text-orange-200 ring-1 ring-orange-300/20">
                  4.9 ★ Premium
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        <motion.section
          id="experience"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={sectionFade}
          className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8"
        >
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.32em] text-orange-300">Curated Experience</p>
              <h2 className="text-4xl font-black tracking-tight text-white md:text-5xl">
                Designed to feel cinematic, intimate, and unforgettable.
              </h2>
              <p className="max-w-xl text-lg leading-8 text-zinc-300">
                Every section is crafted with premium spacing, soft glow highlights, and elegant interactions to create a high-end restaurant brand presence.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { title: 'Signature Service', description: 'Private dining, tasting menus, and bespoke reservation flow.' },
                { title: 'Luxury Details', description: 'Subtle motion, soft gradients, and layered glass surfaces.' },
                { title: 'Premium Imagery', description: 'Dark moods accented with golden highlights and cinematic lighting.' },
                { title: 'Mobile Elegance', description: 'Balanced layouts with responsive spacing for every screen.' },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  whileHover={cardHover}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_80px_-60px_rgba(255,255,255,0.15)]"
                >
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-300">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="menu"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={sectionFade}
          className="relative mx-auto max-w-7xl px-6 pb-24 lg:px-8"
        >
          <div className="mb-14 text-center">
            <span className="inline-flex rounded-full bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.3em] text-orange-300 ring-1 ring-white/10">
              Featured Menu
            </span>
            <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">A menu built for an unforgettable evening.</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                name: 'Signature Seafood Platter',
                price: 'R289',
                description: 'Caviar oysters, lobster tail, and ocean-fresh ceviche.',
                image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=1600&auto=format&fit=crop',
              },
              {
                name: 'Premium Steak Grill',
                price: 'R249',
                description: 'Aged wagyu ribeye with smoked butter and heritage salts.',
                image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1600&auto=format&fit=crop',
              },
              {
                name: 'Luxury Sushi Selection',
                price: 'R199',
                description: 'Artful sushi rolls, toro nigiri, and citrus soy glaze.',
                image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=1600&auto=format&fit=crop',
              },
            ].map((item) => (
              <motion.article
                key={item.name}
                whileHover={cardHover}
                className="group overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950/90 shadow-[0_40px_120px_-90px_rgba(255,255,255,0.2)] transition"
              >
                <div className="relative overflow-hidden">
                  <img src={item.image} alt={item.name} className="h-72 w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>
                <div className="space-y-4 p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-2xl font-semibold text-white">{item.name}</h3>
                    <span className="rounded-full bg-orange-400/10 px-3 py-1 text-sm font-semibold text-orange-200 ring-1 ring-orange-300/20">{item.price}</span>
                  </div>
                  <p className="text-sm leading-6 text-zinc-400">{item.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="atmosphere"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionFade}
          className="relative mx-auto max-w-7xl px-6 pb-32 lg:px-8"
        >
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.3em] text-orange-300">Atmosphere</p>
              <h2 className="text-4xl font-black text-white md:text-5xl">An immersive dining destination with dramatic light.</h2>
              <p className="max-w-xl text-lg leading-8 text-zinc-300">
                Designed with cinematic composition, polished textures, and subtle motion, this restaurant experience feels refined without feeling overbuilt.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {[
                { label: 'Private Dining', value: 'Intimate tables with ambient lighting.' },
                { label: 'Ocean Views', value: 'Curated visuals paired with luxury storytelling.' },
                { label: 'Chef’s Table', value: 'Premium tasting experiences and bespoke menus.' },
                { label: 'Signature Cocktails', value: 'Golden hour drinks crafted with flair.' },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={cardHover}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_80px_-70px_rgba(255,255,255,0.2)]"
                >
                  <p className="text-sm uppercase tracking-[0.25em] text-zinc-400">{item.label}</p>
                  <p className="mt-3 text-lg font-semibold text-white">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="border-t border-white/10 bg-black/70 px-6 py-10 text-center text-sm text-zinc-500 backdrop-blur-xl lg:px-8">
        <p>Ocean Grill • Premium restaurant website design for high-end dining experiences.</p>
      </footer>
    </div>
  )
}
