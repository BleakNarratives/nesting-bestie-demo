import React, { useState } from 'react';
// Fix: Correct import path for types
import { Program, Resource } from '../services/types';
import { StarIcon } from './icons/StarIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { XCircleIcon } from './icons/XCircleIcon';
import { SparkleIcon } from './icons/SparkleIcon';

type Item = (Program & { type: 'program' }) | (Resource & { type: 'resource' });

interface ResourceCardProps {
  item: Item;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

const getTierColor = (tier: number) => {
  switch (tier) {
    case 1: return 'bg-green-100 text-green-800';
    case 2: return 'bg-sky-100 text-sky-800';
    case 3: return 'bg-amber-100 text-amber-800';
    default: return 'bg-slate-100 text-slate-800';
  }
};

const ResourceCard: React.FC<ResourceCardProps> = ({ item, isFavorite, onToggleFavorite }) => {
  const [showSparkle, setShowSparkle] = useState(false);
  
  if (!item) return null;

  const handleFavoriteClick = () => {
    onToggleFavorite();
    if (!isFavorite) {
      setShowSparkle(true);
      setTimeout(() => setShowSparkle(false), 500);
    }
  };

  const tier = item.tier;
  const name = item.type === 'program' ? item.programName : item.resourceName;
  const description = item.description;
  const nextSteps = 'nextSteps' in item ? item.nextSteps : null;
  const contactInfo = 'contactInfo' in item ? item.contactInfo : null;
  const requirements = 'requirements' in item ? item.requirements : null;

  return (
    <div className="bg-brand-surface rounded-xl shadow-md border border-slate-200 p-6 flex flex-col h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex-grow">
        <div className="flex justify-between items-start mb-3">
          <h4 className="text-lg font-bold text-brand-text-dark pr-4">{name}</h4>
          <div className="flex items-center gap-2">
            <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${getTierColor(tier)}`}>
              Tier {tier}
            </span>
            <button onClick={handleFavoriteClick} className="relative text-slate-400 hover:text-brand-accent-dark transition-colors" aria-label={isFavorite ? 'Unsave resource' : 'Save resource'}>
              <StarIcon className={`h-6 w-6 transition-all ${isFavorite ? 'text-brand-accent-dark fill-current' : ''}`} />
               {showSparkle && <SparkleIcon className="absolute -top-1 -left-1 h-8 w-8 text-brand-accent animate-sparkle" />}
            </button>
          </div>
        </div>
        <p className="text-sm text-brand-text mb-4">{description}</p>
      </div>
      
      {requirements && requirements.length > 0 && (
         <div className="my-4">
          <h5 className="text-sm font-semibold text-brand-text-dark mb-2">Requirements Checklist</h5>
          <ul className="space-y-2">
            {requirements.map(req => (
              <li key={req.name} className="flex items-start text-sm">
                {req.met
                  ? <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  : <XCircleIcon className="h-5 w-5 text-red-500 mr-2 flex-shrink-0 mt-0.5" />
                }
                <span className="text-brand-text">{req.description}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {nextSteps && (
        <div className="mt-auto pt-4 border-t border-slate-200/80">
          <h5 className="text-sm font-semibold text-brand-text-dark mb-2">Next Steps</h5>
          <p className="text-sm text-brand-text">{nextSteps}</p>
        </div>
      )}

      {contactInfo && (
        <div className="mt-auto pt-4 border-t border-slate-200/80">
          <h5 className="text-sm font-semibold text-brand-text-dark mb-2">How to Access</h5>
          <p className="text-sm text-brand-text">{contactInfo}</p>
        </div>
      )}
    </div>
  );
};

export default ResourceCard;
