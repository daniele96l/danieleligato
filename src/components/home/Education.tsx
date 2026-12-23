import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

const education = [
  {
    institution: 'Oxford',
    degree: 'Machine Learning Summer School',
    period: '2020',
    location: '',
  },
  {
    institution: 'Polytechnic of Milan',
    degree: 'Master in Computer Science and Engineering for Machine Learning and AI',
    period: '09/2019 - 02/2022',
    location: 'Erasmus exchange in Warsaw 02/2021 - 07/2021',
    thesis: {
      label: 'Read thesis',
      href: '/thesis',
    },
  },
  {
    institution: 'University of Pavia',
    degree: 'Bachelor in Computer Engineering',
    period: '09/2015 - 04/2018',
    location: 'Erasmus internship in Oporto 04/2018 - 07/2018',
  },
];

export const Education = () => {
  return (
    <section id="education" className="py-24 border-b border-border scroll-mt-8">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <GraduationCap className="w-5 h-5 text-muted-foreground" />
            <h2 className="font-heading text-2xl md:text-3xl font-bold">Education</h2>
          </div>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-8 text-left">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h3 className="font-heading text-lg font-semibold">{edu.institution}</h3>
              <p className="text-muted-foreground">{edu.degree}</p>
              <p className="text-sm text-muted-foreground">{edu.period}</p>
              {edu.location && (
                <p className="text-sm text-muted-foreground italic mt-1">{edu.location}</p>
              )}
              {'thesis' in edu && edu.thesis && (
                <Link
                  to={edu.thesis.href}
                  className="inline-flex items-center gap-1 mt-3 text-xs bg-foreground text-background px-3 py-1.5 rounded hover:bg-foreground/80 transition-colors"
                >
                  {edu.thesis.label} <span className="text-[10px]">↗</span>
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
