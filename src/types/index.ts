export interface Lead {
    industry: string;
    globalPresence: boolean;
    languages: string[];
    serviceChannels: string[];
}

export interface Proposal {
    clientName: string;
    projectDescription: string;
    pricingSummary: PricingData;
    qualifications: Lead;
}

export interface PricingData {
    platform: string;
    translationVolume: number;
    agents: number;
    estimatedCost: number;
}