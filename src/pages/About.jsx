import { motion } from 'framer-motion';
import { Code2, Shield, GraduationCap, Heart } from 'lucide-react';
import aboutData from '../data/about';

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">About <span className="text-gradient">Me</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        {/* Main Bio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass p-8 rounded-xl border border-gray-800 mb-10 max-w-4xl mx-auto"
        >
          <div className="text-gray-300 text-lg leading-relaxed space-y-4">
            {aboutData.bio.split('\n\n').map((paragraph, idx) => (
              <p key={idx} dangerouslySetInnerHTML={{ __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>') }} />
            ))}
          </div>
        </motion.div>

        {/* Dual Identity Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-10">
          {/* Developer Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass p-8 rounded-xl border border-violet-500/20 border-t-2 border-t-violet-500"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 bg-violet-500/10 rounded-lg">
                <Code2 size={22} className="text-violet-400" />
              </div>
              <h3 className="text-xl font-bold text-white">As a Developer</h3>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">{aboutData.devBio}</p>
          </motion.div>

          {/* Security Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass p-8 rounded-xl border border-cyan-500/20 border-t-2 border-t-cyan-500"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 bg-cyan-500/10 rounded-lg">
                <Shield size={22} className="text-cyan-400" />
              </div>
              <h3 className="text-xl font-bold text-white">As a Security Enthusiast</h3>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">{aboutData.cyberBio}</p>
          </motion.div>
        </div>

        {/* Education & Values */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-amber-500/10 rounded-lg">
                <GraduationCap size={22} className="text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Education</h3>
            </div>
            <div className="space-y-4">
              {aboutData.education.map((edu, index) => (
                <div key={index} className="glass p-6 rounded-xl border-l-4 border-cyan-500">
                  <h4 className="text-lg font-bold text-white">{edu.degree}</h4>
                  <p className="text-cyan-400 font-medium">{edu.institution}</p>
                  <div className="flex justify-between text-sm text-gray-500 mt-2">
                    <span>{edu.dates}</span>
                    <span>{edu.location}</span>
                  </div>
                  {edu.details && (
                    <ul className="mt-3 space-y-1 text-sm text-gray-300 list-disc list-inside">
                      {edu.details.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {aboutData.researchInterests && (
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-white mb-3">Research Interests</h4>
                <div className="flex flex-wrap gap-3">
                  {aboutData.researchInterests.map((r, i) => (
                    <span key={i} className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-pink-500/10 rounded-lg">
                <Heart size={22} className="text-pink-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Core Values</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {aboutData.values.map((val, index) => (
                <span key={index} className="px-4 py-2 rounded-full bg-slate-900 border border-gray-700 text-gray-300 text-sm hover:border-cyan-500/50 hover:text-cyan-300 transition-colors cursor-default">
                  {val}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
