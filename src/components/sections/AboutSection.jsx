import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { profile } from '../../data/portfolioData';
import { Badge } from '../ui/Badge';
import { MagicCard } from '../ui/MagicCard';
import { Marquee } from '../ui/Marquee';
import { MaskedText } from '../ui/MaskedText';
import { NumberTicker } from '../ui/NumberTicker';

const EASE = [0.16, 1, 0.3, 1];

const MARQUEE_STACK = [
  'PyTorch',
  'FastAPI',
  'Python',
  'Transformers',
  'YOLOv8',
  'CadQuery',
  'Pinecone',
  'TensorFlow',
  'Scikit-learn',
  'OpenCV',
  'Docker',
  'NumPy',
  'Pandas',
  'C++',
  'SQL',
  'Google Cloud',
];

export default function AboutSection() {
  const education = profile.education[0];
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative pt-[100px] pb-16 md:pt-[88px] lg:pt-[90px] lg:pb-8 lg:min-h-[100svh] lg:flex lg:items-center px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Heading: hidden visually on phone (shown in dynamic mobile navbar), visible on md+ */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 mb-4">
          <div className="max-w-2xl">
            <h2 className="sr-only md:hidden">Skills and background</h2>
            <MaskedText
              as="h2"
              lines={['Skills and background']}
              className="hidden md:block type-heading font-extrabold text-ink"
            />
            <p className="md:mt-1 text-sm sm:text-[15px] text-inkMuted leading-relaxed">
              Electronics coursework at University of Delhi paired with PyTorch models and FastAPI
              backends.
            </p>
          </div>
          <Badge variant="accent" className="self-start sm:self-auto font-mono shrink-0">
            DU, <NumberTicker value={8.1} decimalPlaces={2} /> CGPA, Minor in AI/ML
          </Badge>
        </div>

        {/* Categorized Tech Stack Liquid Glass Pillars */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {Object.entries(profile.skillCategories).map(([category, items], idx) => (
            <motion.div
              key={category}
              initial={prefersReduced ? false : { opacity: 0, y: 16, filter: 'blur(5px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE }}
            >
              <MagicCard className="h-full">
                <div className="p-3.5 sm:p-4 h-full">
                  <div className="flex items-center justify-between mb-2.5">
                    <h3 className="text-sm font-bold text-ink">{category}</h3>
                    <span className="font-mono text-xs text-accent tabular-nums">
                      {items.length}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center rounded-lg bg-surfaceMuted/75 px-2 sm:px-2.5 py-0.5 sm:py-1 font-mono text-xs text-ink hover:bg-accentSoft hover:text-accent transition-colors"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </MagicCard>
            </motion.div>
          ))}
        </div>

        {/* Frosted Liquid Glass Marquee Ribbon */}
        <div className="relative mt-3 rounded-2xl liquid-glass py-1.5 overflow-hidden">
          <Marquee pauseOnHover className="[--duration:34s]">
            {MARQUEE_STACK.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center rounded-full bg-surfaceMuted/70 px-3 py-1 font-mono text-xs text-inkMuted"
              >
                {tech}
              </span>
            ))}
          </Marquee>
        </div>

        {/* Bottom Row: Portrait + Bio & DU Education (6 cols) + 2023-2026 Scroll-Animated Milestones (6 cols) */}
        <div className="mt-3.5 grid grid-cols-1 lg:grid-cols-12 gap-3.5">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="lg:col-span-6"
          >
            <MagicCard className="h-full">
              <div className="p-4 sm:p-5 h-full flex flex-col justify-between gap-3.5">
                <div className="flex items-start gap-3.5">
                  <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl overflow-hidden bg-surfaceMuted shrink-0 shadow-sm">
                    <img
                      src="/img/pfp.png"
                      alt="Aayush Chauhan portrait"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-bold text-ink leading-snug">
                      {profile.summary}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-inkMuted leading-relaxed">
                      {profile.bio}
                    </p>
                  </div>
                </div>

                {education && (
                  <div className="rounded-xl bg-surfaceMuted/60 p-3">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className="h-8 w-8 rounded-lg bg-accentSoft text-accent grid place-items-center shrink-0 mt-0.5">
                          <GraduationCap size={16} />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-ink leading-snug">
                            {education.institution}
                          </h3>
                          <p className="text-xs text-inkMuted mt-0.5">{education.degree}</p>
                        </div>
                      </div>
                      <Badge variant="mono" className="self-start shrink-0">
                        {education.duration}
                      </Badge>
                    </div>
                  </div>
                )}
              </div>
            </MagicCard>
          </motion.div>

          {/* 2023-2026 Scroll-Animated Milestones Grid across Mobile & Desktop */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 h-full">
              {profile.timeline.map((step, i) => (
                <motion.div
                  key={step.year}
                  initial={prefersReduced ? false : { opacity: 0, y: 16, filter: 'blur(5px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.44, delay: i * 0.05, ease: EASE }}
                >
                  <MagicCard className="h-full">
                    <div className="p-3.5 sm:p-4 h-full flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                            {step.year}
                          </span>
                          <span className="h-px flex-1 bg-line" aria-hidden="true" />
                        </div>
                        <h3 className="mt-1.5 text-sm font-bold text-ink leading-snug">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-xs text-inkMuted leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </MagicCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
