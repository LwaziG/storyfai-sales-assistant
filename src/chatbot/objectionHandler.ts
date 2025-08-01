export class ObjectionHandler {
    private objections: { [key: string]: string };

    constructor() {
        this.objections = {
            "cost": "I understand that cost is a concern. However, our solutions provide significant ROI through increased efficiency and reduced operational costs.",
            "accuracy": "Our technology is built on advanced algorithms that ensure high accuracy rates, which have been validated by numerous case studies.",
            "competitors": "While there are other options available, our unique features and dedicated support set us apart from the competition.",
            // Add more objections and responses as needed
        };
    }

    public handleObjection(objection: string): string {
        const response = this.objections[objection.toLowerCase()];
        return response ? response : "That's a great question! Let me gather more information to provide you with the best answer.";
    }
}