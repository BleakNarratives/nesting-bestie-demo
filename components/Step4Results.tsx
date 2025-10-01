import React, { useState } from 'react';
import { EligibilityResults, UserProfile } from '../services/types';
import ResourceCard from './ResourceCard';
import { SadFaceIcon } from './icons/SadFaceIcon';
import { ParentingResources } from './ParentingResources';

interface Step4ResultsProps {
  results: EligibilityResults | null;
  userProfile: UserProfile | null;
  error: string | null;
  onReset: () => void;
}

const Step4Results: React.FC<Step4ResultsProps> = ({ results, userProfile, error, onReset }) => {
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (name: string) => {
    setFavorites(prev => 
      prev.includes(name) ? prev.filter(fav => fav !== name) : [...prev, name]
    );
  };

  if (error) {
    return (
      <div className="text-center animate-fadeIn">
        <SadFaceIcon className="h-16 w-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-brand-text-dark">An Error Occurred</h2>
        <p className="text-brand-text mt-2 mb-6">{error}</p>
        <button onClick={onReset} className="bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-2 px-6 rounded-full transition-colors">
          Start Over
        </button>
      </div>
    );
  }

  if (!results) {
    return <div className="text-center">No results found.</div>;
  }
  
  const allItems = [
    ...results.eligiblePrograms.map(p => ({ ...p, type: 'program' as const })),
    ...results.otherResources.map(r => ({ ...r, type: 'resource' as const }))
  ];

  const favoriteItems = allItems.filter(item => favorites.includes(item.type === 'program' ? item.programName : item.resourceName));
  const otherItems = allItems.filter(item => !favorites.includes(item.type === 'program' ? item.programName : item.resourceName));
  
  const isNewParent = userProfile && userProfile.householdSize > 1 && (userProfile.needs.includes("Healthcare") || userProfile.needs.includes("Food"));

  return (
    <div className="space-y-12 animate-fadeIn">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-brand-text-dark tracking-tight">Your Eligibility Results</h2>
        <p className="mt-2 max-w-2xl mx-auto text-md text-brand-text">
          Based on your profile, here are some programs and resources that may be able to help.
        </p>
      </div>
      
      {allItems.length === 0 ? (
         <div className="text-center py-10">
            <SadFaceIcon className="h-16 w-16 text-brand-primary-dark mx-auto mb-4" />
            <h3 className="text-xl font-bold text-brand-text-dark">No specific programs found</h3>
            <p className="text-brand-text mt-2">We couldn't find specific programs based on your profile, but the United Way's 211 service is an excellent resource. Dial 2-1-1 or visit their website for personalized assistance.</p>
        </div>
      ) : (
        <div>
          {favoriteItems.length > 0 && (
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-brand-text-dark mb-6 text-center border-b pb-3">⭐ Your Saved Resources</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {favoriteItems.map(item => (
                  <ResourceCard 
                    key={item.type === 'program' ? item.programName : item.resourceName} 
                    item={item}
                    isFavorite={true}
                    onToggleFavorite={() => toggleFavorite(item.type === 'program' ? item.programName : item.resourceName)}
                  />
                ))}
              </div>
            </div>
          )}

          <h3 className="text-2xl font-bold text-brand-text-dark mb-6 text-center">{favoriteItems.length > 0 ? "All Other Resources" : "Recommended Resources"}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherItems.map(item => (
              <ResourceCard 
                key={item.type === 'program' ? item.programName : item.resourceName} 
                item={item} 
                isFavorite={false}
                onToggleFavorite={() => toggleFavorite(item.type === 'program' ? item.programName : item.resourceName)}
              />
            ))}
          </div>
        </div>
      )}

      {isNewParent && <ParentingResources />}
      
      <div className="text-center pt-8 border-t border-slate-200/80">
        <button onClick={onReset} className="bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-3 px-8 rounded-full transition-colors">
          Start a New Screening
        </button>
      </div>
    </div>
  );
};

export default Step4Results;