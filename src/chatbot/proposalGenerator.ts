export class ProposalGenerator {
    private leadData: any;
    private pricingData: any;

    constructor(leadData: any, pricingData: any) {
        this.leadData = leadData;
        this.pricingData = pricingData;
    }

    public generateProposal(): string {
        const proposalSummary = `
        Proposal for ${this.leadData.clientName}
        
        Client Industry: ${this.leadData.industry}
        Global Presence: ${this.leadData.globalPresence}
        Languages: ${this.leadData.languages}
        Service Channels: ${this.leadData.serviceChannels}
        
        Pricing Summary:
        ${this.generatePricingSummary()}
        
        Thank you for considering our proposal. We look forward to working with you!
        `;
        return proposalSummary;
    }

    private generatePricingSummary(): string {
        return `
        Estimated Cost: ${this.pricingData.estimatedCost}
        Breakdown:
        - Platform: ${this.pricingData.platformCost}
        - Translation Volume: ${this.pricingData.translationVolumeCost}
        - Agents: ${this.pricingData.agentsCost}
        `;
    }
}