import React from 'react'
import { motion } from 'framer-motion'
import { Laptop } from 'lucide-react'
import auroraLogo from '../assets/education/aurora_logo.png'
import niatLogo from '../assets/education/niat_logo.png'

const educationEntries = [
  {
    institution: 'Aurora Deemed University',
    degree: 'B.Tech in Computer Science',
    description:
      'Currently pursuing my second year of B.Tech, continuously learning and developing my technical skills through academic learning and practical activities. Focused on strengthening my knowledge, improving my problem-solving abilities, and building a strong foundation in technology while exploring new opportunities to grow as a future technology professional.',
    borderColor: 'border-blue-500',
    logo: auroraLogo,
    logoAlt: 'Aurora Deemed University logo',
    containerClass: 'bg-white border border-border/60 shadow-sm p-1.5'
  },
  {
    institution: 'NIAT (NxtWave Institute of Advanced Technology)',
    degree: 'Industry-Ready Software Engineering',
    description:
      'Actively developing industry-oriented technical skills through hands-on learning, practical implementation, and project-based experiences. Passionate about learning new technologies, applying knowledge to real-world challenges, experimenting with modern development tools, and continuously improving my software development abilities.',
    borderColor: 'border-indigo-500',
    logo: niatLogo,
    logoAlt: 'NIAT (NxtWave Institute of Advanced Technology) logo',
    containerClass: 'bg-[#890405] border border-border/60 shadow-sm p-1.5'
  },
  {
    institution: 'Self-Learning & Tech Exploration',
    degree: 'Continuous Learning, AI Exploration & Technical Growth',
    description:
      'Highly passionate about exploring emerging technologies, AI tools, generative AI, and innovative digital solutions. Enjoy experimenting with new tools, discovering modern technologies, and continuously upgrading my skills through self-learning and practical exploration. Actively seeking exposure through hackathons, technology events, workshops, and developer communities while connecting with like-minded people and learning from real-world experiences.',
    borderColor: 'border-purple-500',
    containerClass: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20',
    icon: <Laptop className="w-6 h-6" />
  }
]

export default function Education() {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 md:px-12 bg-secondary/30 w-full">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            My Path
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl mt-2 text-foreground">
            Education Timeline
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full mx-auto mt-3" />
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-3xl mx-auto text-left">
          {/* Vertical Line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent" />

          {/* Timeline Items */}
          <div className="space-y-2">
            {educationEntries.map((entry, idx) => (
              <div key={idx} className="relative pl-16 md:pl-20 pb-10 last:pb-0">
                {/* Timeline Dot */}
                <div className={`absolute left-3.5 md:left-5 top-4 w-5 h-5 rounded-full bg-card border-2 ${entry.borderColor} flex items-center justify-center z-10`}>
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>

                {/* Timeline Card */}
                <motion.div
                  className="glass rounded-2xl p-6 shadow-sm cursor-default flex flex-col md:flex-row md:items-start gap-5"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }}
                  whileHover={{ x: 4 }}
                >
                  {/* Logo / Icon Box */}
                  <div className={`w-28 h-14 rounded-xl flex items-center justify-center shrink-0 overflow-hidden ${entry.containerClass}`}>
                    {entry.logo ? (
                      <img
                        src={entry.logo}
                        alt={entry.logoAlt}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      entry.icon
                    )}
                  </div>

                  {/* Content Details */}
                  <div className="flex-grow space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-lg text-foreground">
                        {entry.institution}
                      </h3>
                    </div>

                    <h4 className="text-primary text-sm font-semibold">
                      {entry.degree}
                    </h4>

                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {entry.description}
                    </p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
