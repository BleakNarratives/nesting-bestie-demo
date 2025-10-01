
export interface UserProfile {
  householdSize: number;
  monthlyIncome: number;
  zipCode: string;
  utilityProvider: string;
  needs: string[];
}

// Fix: Add Requirement interface for detailed eligibility checklists
export interface Requirement {
  name: string;
  description: string;
  met: boolean;
}

export interface Program {
  tier: number;
  programName: string;
  description: string;
  nextSteps: string;
  requirements?: Requirement[];
}

export interface Resource {
  tier: number;
  resourceName: string;
  description: string;
  // Fix: Made contactInfo required to match the API response schema.
  contactInfo: string;
}

export interface EligibilityResults {
  eligiblePrograms: Program[];
  otherResources: Resource[];
}
