# StoryfAI Sales Assistant Copilot

The StoryfAI Sales Assistant Copilot is a chatbot designed to assist sales representatives in qualifying leads, preparing pitches, handling objections, estimating pricing, and generating client-ready proposals. This project is built using TypeScript and is intended to be deployed within the Microsoft Teams environment.

## Features

- **Lead Qualification**: Guided questions to assess client fit based on industry, global presence, languages, and service channels.
- **Pitch Assistant**: Recommendations for positioning statements and value propositions tailored to client priorities.
- **Objection Handler**: Smart responses to common client concerns, enhancing the sales representative's confidence.
- **Pricing Estimator**: Generation of pricing summaries using client inputs and generative AI.
- **Proposal Generator**: Creation of comprehensive client-facing proposal summaries based on collected data.

## Project Structure

```
storyfai-sales-assistant
├── src
│   ├── index.ts                # Entry point of the application
│   ├── chatbot
│   │   ├── leadQualification.ts # Handles lead qualification
│   │   ├── pitchAssistant.ts    # Assists with pitch preparation
│   │   ├── objectionHandler.ts   # Manages objection responses
│   │   ├── pricingEstimator.ts   # Estimates pricing
│   │   └── proposalGenerator.ts  # Generates proposals
│   └── types
│       └── index.ts             # Type definitions
├── package.json                 # NPM configuration
├── tsconfig.json                # TypeScript configuration
└── README.md                    # Project documentation
```

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   cd storyfai-sales-assistant
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Build the project:
   ```
   npm run build
   ```

4. Deploy the chatbot to Microsoft Teams following your organization's deployment guidelines.

## Usage Guidelines

- Sales representatives can interact with the chatbot directly within Microsoft Teams.
- The assistant will guide users through the sales engagement process, ensuring a structured approach to client interactions.

## Future Enhancements

- Integration with CRM systems for automatic data syncing.
- Support for exporting proposals to SharePoint for archiving and analytics.
- Multilingual support for sales representatives in non-English regions.

For any issues or support, please contact the Pre-Sales Enablement Team or your local IT support.