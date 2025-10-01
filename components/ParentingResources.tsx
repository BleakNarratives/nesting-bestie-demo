import React from 'react';
import { SunflowerIcon } from './icons/SunflowerIcon';

const resources = [
  {
    title: "Parents as Teachers Kansas",
    description: "An in-home parent education program that supports parents in their role as their child's first and most influential teacher. They offer personalized home visits and group connections.",
    link: "https://www.parentsasteachers.org/kansas",
  },
  {
    title: "Kansas Children's Service League",
    description: "Offers parent support programs, educational groups, and resources to help prevent child abuse and neglect. They have local offices across the state providing a variety of services.",
    link: "https://www.kcsl.org/",
  },
  {
    title: "Zero to Three - Parenting Resources",
    description: "A national organization offering a wealth of free, science-based information and tools designed to help parents and caregivers support their child's development from birth to age three.",
    link: "https://www.zerotothree.org/resource-center/parenting",
  },
  {
    title: "Local Library Story Times & Events",
    description: "Your local public library is a fantastic free resource. Most offer regular story times, parenting workshops, and access to books and digital media on child development.",
    link: "https://kslib.info/p/kansas-public-libraries-on-the-web/201/205",
  },
];

export const ParentingResources: React.FC = () => {
  return (
    <section className="mt-12 pt-8 border-t border-dashed">
      <div className="text-center mb-8">
        <SunflowerIcon className="h-12 w-12 text-brand-accent-dark mx-auto mb-3" />
        <h3 className="text-2xl font-bold text-brand-text-dark">Support for New Parents</h3>
        <p className="mt-2 text-brand-text max-w-2xl mx-auto">Parenting is a journey! Here are some excellent, free resources in Kansas and beyond to help you along the way.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resources.map(resource => (
          <div key={resource.title} className="bg-white/70 p-6 rounded-lg border border-slate-200">
            <h4 className="font-bold text-brand-text-dark">{resource.title}</h4>
            <p className="text-sm text-brand-text mt-2 mb-4">{resource.description}</p>
            <a href={resource.link} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-brand-primary-dark hover:underline">
              Learn More &rarr;
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};
