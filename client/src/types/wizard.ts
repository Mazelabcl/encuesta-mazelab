export interface ContactInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company: string;
  jobTitle?: string;
}

export interface CompanyProfile {
  businessFocus: string;
  companySize: string;
  industry?: string;
  website?: string;
}

export interface ProjectRequirements {
  clientSectors: string[];
  budget: string;
  projectDescription?: string;
}

export interface Preferences {
  painPoints: string[];
  priorities: Record<string, string>;
  contactPreference: string;
}

export interface WizardFormData {
  contactInfo: ContactInfo;
  companyProfile: CompanyProfile;
  projectRequirements: ProjectRequirements;
  preferences: Preferences;
}

export type WizardStep = 'welcome' | 'contact' | 'company-profile' | 'project-requirements' | 'preferences' | 'thank-you';
