import { motion } from 'framer-motion'

const GALLERY_ITEMS = [
  {
    title: 'Digital 3D Smile Scanning',
    caption: 'Precision imaging without messy impressions.',
    image:
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Calm Treatment Suites',
    caption: 'Designed for comfort, natural light, and relaxation.',
    image:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Airway & Bite Analysis',
    caption: 'Comprehensive care for breathing and lasting alignment.',
    image:
      'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Gentle Family Visits',
    caption: 'Welcoming care tailored for kids, teens, and adults.',
    image:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Confident, Lasting Smiles',
    caption: 'Results built around your facial harmony and health.',
    image:
      'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Modern Sterilization & Care',
    caption: 'Hospital-grade safety in a warm, welcoming space.',
    image:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80',
  },
]

export default function GallerySection() {
  return (
    <section
      id="gallery"
      className="w-full bg-white/70 px-6 py-20 sm:px-10 lg:px-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-[#004B50]">
          Inside Our Clinic
        </p>
        <h2 className="mt-2 text-3xl font-light tracking-tight text-slate-900 sm:text-4xl">
          A closer look at your experience
        </h2>
      </motion.div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY_ITEMS.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 28, clipPath: 'inset(8% 0% 0% 0%)' }}
            whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: idx * 0.08, ease: 'easeOut' }}
            className="group overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="h-60 w-full overflow-hidden bg-slate-100 sm:h-64">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-medium text-[#004B50]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">{item.caption}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
