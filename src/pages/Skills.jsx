import { motion } from 'framer-motion';
import { Code2, Shield, Wrench, Heart } from 'lucide-react';
import skillsData from '../data/skills';

const DEV_SECTIONS = [
  { key: 'languages', label: 'Languages' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'databases', label: 'Databases' },
  { key: 'devTools', label: 'Dev Tools' },
];

const SEC_SECTIONS = [
  { key: 'soarSiem', label: 'SOAR / SIEM' },
  { key: 'pentestTools', label: 'Pentest Tools' },
  { key: 'idsFirewall', label: 'IDS / Firewall' },
  { key: 'forensics', label: 'Forensics & AI' },
  { key: 'identityGovernance', label: 'Identity & Governance' },
  { key: 'cryptography', label: 'Cryptography' },
  { key: 'os', label: 'Operating Systems' },
  { key: 'cloud', label: 'Cloud / Infra' },
];

function SkillChip({ label, color }) {
  return (
    <span className={`px-3 py-1.5 rounded-md text-sm font-medium border transition-colors cursor-default ${color}`}>
      {label}
    </span>
  );
}

function TrackSection({ title, items, chipColor }) {
  return (
    <div className="mb-5">
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">{title}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((s, i) => <SkillChip key={i} label={s} color={chipColor} />)}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-slate-950/50">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Skills & <span className="text-gradient">Arsenal</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Two distinct skill tracks — one for building, one for breaking. Both inform each other.
          </p>
        </motion.div>

        {/* Two-Track Layout */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Developer Stack */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass p-8 rounded-xl border border-violet-500/20 border-t-2 border-t-violet-500"
          >
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-800">
              <div className="p-2 bg-violet-500/10 rounded-lg">
                <Code2 size={22} className="text-violet-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Developer Stack</h3>
                <p className="text-xs text-gray-500">Building production-grade systems</p>
              </div>
            </div>
            {DEV_SECTIONS.map(s => (
              <TrackSection
                key={s.key}
                title={s.label}
                items={skillsData.devStack[s.key]}
                chipColor="bg-violet-500/10 text-violet-300 border-violet-500/20 hover:bg-violet-500/20 hover:border-violet-500"
              />
            ))}
          </motion.div>

          {/* Security Arsenal */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass p-8 rounded-xl border border-cyan-500/20 border-t-2 border-t-cyan-500"
          >
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-800">
              <div className="p-2 bg-cyan-500/10 rounded-lg">
                <Shield size={22} className="text-cyan-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Security Arsenal</h3>
                <p className="text-xs text-gray-500">Defending, detecting, and exploiting</p>
              </div>
            </div>
            {SEC_SECTIONS.map(s => (
              <TrackSection
                key={s.key}
                title={s.label}
                items={skillsData.securityArsenal[s.key]}
                chipColor="bg-cyan-500/10 text-cyan-300 border-cyan-500/20 hover:bg-cyan-500/20 hover:border-cyan-500"
              />
            ))}
          </motion.div>
        </div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass p-8 rounded-xl border border-gray-800"
        >
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-800">
            <div className="p-2 bg-pink-500/10 rounded-lg">
              <Heart size={22} className="text-pink-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Soft Skills</h3>
              <p className="text-xs text-gray-500">The human side of the equation</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {skillsData.soft.map((s, i) => (
              <SkillChip
                key={i}
                label={s}
                color="bg-pink-500/10 text-pink-300 border-pink-500/20 hover:bg-pink-500/20 hover:border-pink-500"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
