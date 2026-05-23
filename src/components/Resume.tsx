"use client";

import { motion } from "framer-motion";

export default function Resume() {
  const experiences = [
    {
      role: "Video Editor",
      company: "Corporate Experience",
      duration: "1 Year",
      description: [
        "Edited Instagram reels, promotional videos, and social media content.",
        "Worked on transitions, motion graphics, subtitles, sound syncing, and basic color correction.",
        "Created thumbnails, social media posts, and basic graphic designs.",
        "Collaborated with team members to deliver projects on time with quality output.",
        "Used industry-standard editing tools for professional content creation.",
      ],
    },
    {
      role: "Freelance Video Editor",
      company: "Freelance",
      duration: "6 Months",
      description: [
        "Edited reels and short-form videos for creators and small businesses.",
        "Designed basic creatives and thumbnails for social media platforms.",
        "Used AI tools for cinematic visuals, creative concepts, and video generation.",
      ],
    },
  ];

  const skillCategories = [
    {
      title: "Software Skills",
      skills: [
        "Adobe Premiere Pro",
        "Adobe After Effects",
        "CapCut",
        "Canva",
        "Adobe Photoshop",
        "Adobe Illustrator",
      ],
    },
    {
      title: "AI Tools",
      skills: [
        "Google Veo",
        "Kling AI",
        "Seedream",
        "Runway ML",
        "Pika Labs",
      ],
    },
    {
      title: "Other Skills",
      skills: [
        "Reels & Short-form Editing",
        "Motion Graphics",
        "Thumbnail Designing",
        "Social Media Content Editing",
        "Basic Graphic Designing",
        "Creative Video Editing",
      ],
    },
  ];

  return (
    <section className="min-h-screen bg-[#121212] py-24 px-8 md:px-24 text-white">
      <div className="max-w-7xl mx-auto space-y-24">
        
        {/* Professional Experience Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Professional Experience</h2>
            <div className="w-24 h-1 bg-white/20 rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:bg-white/10"
              >
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-white/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none" />
                <h3 className="text-2xl font-semibold mb-1">{exp.role}</h3>
                <div className="flex justify-between items-center text-gray-400 mb-6">
                  <span className="uppercase tracking-wider text-sm font-medium">{exp.company}</span>
                  <span className="text-sm bg-white/10 px-3 py-1 rounded-full">{exp.duration}</span>
                </div>
                <ul className="space-y-3 text-gray-300">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-white/40 mt-1.5 text-xs">◆</span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Tools</h2>
            <div className="w-24 h-1 bg-white/20 rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="rounded-2xl border border-white/5 bg-white/[0.02] p-8 backdrop-blur-sm"
              >
                <h3 className="text-xl font-semibold mb-6 text-gray-200">{category.title}</h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, idx) => (
                    <span 
                      key={idx} 
                      className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="border-t border-white/10 pt-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8"
        >
          <div>
            <h2 className="text-2xl font-bold mb-2">Education</h2>
            <p className="text-xl text-gray-300">Bachelor of Commerce (B.Com)</p>
            <p className="text-gray-500 mt-1">Shri Shivaji College of Arts & Commerce, Akola</p>
          </div>
          <div className="text-left md:text-right">
            <h2 className="text-2xl font-bold mb-2">Languages</h2>
            <p className="text-gray-300 flex gap-4 md:justify-end">
              <span>English</span>
              <span className="text-white/20">•</span>
              <span>Hindi</span>
              <span className="text-white/20">•</span>
              <span>Marathi</span>
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
