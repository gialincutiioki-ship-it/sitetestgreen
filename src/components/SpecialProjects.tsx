import React from 'react';
import { SPECIAL_PROJECTS } from '../data/trees';
import { MapPin, Sparkles, Building2, Calendar } from 'lucide-react';

export const SpecialProjects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-paper-dark text-[#f7f5f0] relative overflow-hidden">
      {/* Animated 2D Translucent Diagonal Stripes Layer */}
      <div className="bg-diagonal-stripes-animated pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/30 text-[#e2d1a6] text-xs tracking-wide uppercase mb-4">
            <Building2 className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>Портфолио Резиденций & Пентхаусов</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f7f5f0] mb-4 tracking-tight">
            Спецпроекты Для Первых Лиц
          </h2>
          <p className="text-[#c2cbbe] text-base sm:text-lg font-normal leading-relaxed">
            Примеры реализации индивидуальных концепций оформления в загородных резиденциях, атриумах и премиальных апартаментах.
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SPECIAL_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="bg-paper-card rounded-2xl border border-[#c5a059]/25 overflow-hidden shadow-2xl hover:border-[#c5a059]/60 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden bg-black/40">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08140e] via-transparent to-black/30 pointer-events-none" />

                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-[#08140e]/85 backdrop-blur-md border border-[#c5a059]/30 text-[#e2d1a6] text-[11px] font-mono flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#c5a059]" /> {project.location}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-4">
                    <span className="px-2.5 py-1 rounded-lg bg-[#c5a059]/20 backdrop-blur-md border border-[#c5a059]/40 text-[#e2d1a6] text-[10px] font-mono flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#e2d1a6]" /> {project.year}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="text-xs text-[#c5a059] font-mono font-bold uppercase tracking-wider">
                    {project.treeName} ({project.height})
                  </div>
                  <h3 className="text-xl font-bold text-[#f7f5f0] group-hover:text-[#e2d1a6] transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#c2cbbe] font-normal leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-[#c5a059]/15">
                <span className="text-[11px] text-[#e2d1a6]/90 italic flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" /> Концепт под ключ: Декор, Спецмонтаж & Обслуживание
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
