export class PitchAssistant {
    private positioningStatements: { [key: string]: string } = {
        costSavings: "Our solutions can significantly reduce operational costs while enhancing efficiency.",
        ai: "Leverage cutting-edge AI technology to stay ahead of the competition.",
        security: "We prioritize security, ensuring your data is protected at all times."
    };

    private valuePropositions: { [key: string]: string } = {
        increasedEfficiency: "Experience a boost in productivity with our streamlined processes.",
        enhancedCustomerExperience: "Deliver exceptional service to your clients with our innovative solutions.",
        scalability: "Our solutions grow with your business, adapting to your changing needs."
    };

    public recommendPositioning(clientPriority: string): string {
        return this.positioningStatements[clientPriority] || "We offer a range of solutions tailored to your needs.";
    }

    public recommendValueProposition(clientPriority: string): string {
        return this.valuePropositions[clientPriority] || "Our offerings are designed to provide maximum value.";
    }
}