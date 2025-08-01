class LeadQualification {
    private industry: string;
    private globalPresence: boolean;
    private languages: string[];
    private serviceChannels: string[];

    constructor() {
        this.industry = '';
        this.globalPresence = false;
        this.languages = [];
        this.serviceChannels = [];
    }

    askIndustry(): string {
        return "What industry does the client operate in?";
    }

    setIndustry(industry: string): void {
        this.industry = industry;
    }

    askGlobalPresence(): string {
        return "Does the client have a global presence? (yes/no)";
    }

    setGlobalPresence(response: string): void {
        this.globalPresence = response.toLowerCase() === 'yes';
    }

    askLanguages(): string {
        return "What languages does the client operate in? (Please list them)";
    }

    setLanguages(languages: string[]): void {
        this.languages = languages;
    }

    askServiceChannels(): string {
        return "What service channels does the client use? (e.g., online, in-person, etc.)";
    }

    setServiceChannels(channels: string[]): void {
        this.serviceChannels = channels;
    }

    getQualificationSummary(): object {
        return {
            industry: this.industry,
            globalPresence: this.globalPresence,
            languages: this.languages,
            serviceChannels: this.serviceChannels
        };
    }
}

export default LeadQualification;