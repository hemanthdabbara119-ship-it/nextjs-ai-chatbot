export interface Benefit {
  code: string;
  title: string;
  plainLanguageSummary: string;
  eligibilityRule: {
    conditions?: string[];
    documentation?: string[];
    quantityLimits?: string[];
    productRequirements?: string[];
    priorAuthorization?: string[];
  };
  sourceCitation: string;
  sourceUrl: string;
}

export const BENEFITS_TABLE: Benefit[] = [
  {
    code: "cgm-coverage",
    title: "Continuous Glucose Monitor (CGM)",
    plainLanguageSummary:
      "Medi-Cal Rx may cover a contracted CGM with prior authorization when the member meets established clinical criteria.",
    eligibilityRule: {
      conditions: [
        "Meets an established CGM clinical criterion, such as insulin dependence or documented problematic hypoglycemia.",
        "For pregnancy-related diabetes, approval is limited to the pregnancy and up to 12 months postpartum."
      ],
      documentation: [
        "A recent HbA1c value must be documented on the PA request.",
        "The PA request must include the required clinical documentation supporting the applicable criterion."
      ],
      productRequirements: [
        "The CGM system must be on the List of Contracted Continuous Glucose Monitoring (CGM) Systems."
      ],
      priorAuthorization: [
        "An approved PA is required for Medi-Cal Rx CGM coverage.",
        "Initial authorization and reauthorization are for one year; each fill may be up to a 90-day supply."
      ]
    },
    sourceCitation:
      "DHCS Medi-Cal Rx Monthly Bulletin, December 1, 2023, §12/CGM PA bundling and §5/common CGM quantity limits; current rule cross-checked against Medi-Cal Rx Provider Manual, §13.3, 09/01/2026.",
    sourceUrl:
      "https://medi-calrx.dhcs.ca.gov/cms/medicalrx/static-assets/documents/provider/pharmacy-news/2023.12_B_Monthly_Bulletin.pdf"
  },
  {
    code: "blood-glucose-test-strips",
    title: "Blood Glucose Test Strips",
    plainLanguageSummary:
      "Medi-Cal Rx covers contracted blood-glucose test strips subject to quantity limits based on insulin use or pregnancy-related blood-glucose monitoring.",
    eligibilityRule: {
      productRequirements: [
        "The test strip must be a contracted product on the applicable Medi-Cal Rx covered-products list."
      ],
      quantityLimits: [
        "Up to 1 blood-glucose test strip per day for a member not using insulin and without a pregnancy-related diagnosis.",
        "Up to 6 blood-glucose test strips per day for a member with historical paid insulin claims or a qualifying pregnancy-related diagnosis."
      ],
      priorAuthorization: [
        "A PA establishing medical necessity is required for quantities exceeding the stated quantity limits."
      ]
    },
    sourceCitation:
      "DHCS Medi-Cal Rx Monthly Bulletin, May 1, 2024, §8, “Diabetic Test Strips and Lancets: Updates to the Code I Diagnosis and Quantity Limit Restrictions.”",
    sourceUrl:
      "https://medi-calrx.dhcs.ca.gov/cms/medicalrx/static-assets/documents/provider/pharmacy-news/2024.05_B_Monthly_Bulletin.pdf"
  },
  {
    code: "home-blood-pressure-monitor",
    title: "Personal Home Blood Pressure Monitor",
    plainLanguageSummary:
      "Medi-Cal Rx can cover a personal home blood-pressure monitor when it is a contracted product and the applicable prescription and billing requirements are met.",
    eligibilityRule: {
      productRequirements: [
        "The monitor must be listed on the List of Contracted Blood Pressure Monitors and Cuffs.",
        "The product billed must exactly match a Medi-Cal Rx billing code."
      ],
      documentation: [
        "Medical-supply prescription requirements apply."
      ],
      quantityLimits: [
        "The current Medi-Cal Rx Provider Manual lists a quantity limit of 1 personal home blood-pressure monitoring device every 5 years."
      ],
      priorAuthorization: [
        "Some contracted products require an approved PA demonstrating medical necessity."
      ]
    },
    sourceCitation:
      "DHCS Medi-Cal Rx Monthly Bulletin, August 1, 2025, §4, “Medical Supplies: Updates to the List of Contracted Blood Pressure Monitors and Cuffs, Effective September 1, 2025”; current rule cross-checked against Medi-Cal Rx Provider Manual, §13.4 and §15.1.2, 09/01/2026.",
    sourceUrl:
      "https://medi-calrx.dhcs.ca.gov/cms/medicalrx/static-assets/documents/provider/publications/2025.08_B_Monthly_Bulletin.pdf"
  }
];
