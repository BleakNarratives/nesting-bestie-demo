import { GoogleGenAI, Type } from "@google/genai";
// Fix: Import from the correct types file path within the same directory
import { UserProfile, EligibilityResults } from './types';

// IMPORTANT: This key is managed externally and will be available in the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const kansasResourceContext = `
I. Strategic Overview and Kansas Resource Mapping
1.1 Project Architecture Objectives and Low-Code Rationale (Sheets/Apps Script/Sites)
The ModMind/EquiNex prototype is engineered upon the integrated Google Workspace low-code stack—Google Sheets for data persistence and configuration, Google Apps Script (GAS) for operational logic and backend functions, and Google Sites for the public-facing user interface. This choice facilitates rapid development and leverages familiarity with the Google ecosystem. However, operational design must be highly optimized to counter the inherent limitations of Apps Script, particularly concerning daily quotas and shared resource utilization. 
A paramount architectural objective is Performance through Batching. The system must rigorously enforce the practice of minimizing external service calls, favoring JavaScript operations within the script execution context, which are considerably faster than remote calls to Google services. Specifically, interaction with the Google Sheets database must rely on batch operations (.getValues() and .setValues()) to read large ranges of data (such as the entire eligibility criteria table) in a single, efficient call. This approach is crucial for mitigating execution time limits and maximizing script efficiency under load. 
A second critical objective is Security via Execution Context. For a public-facing application handling sensitive financial data, the Apps Script Web App must be deployed to run as the script owner, while being accessible by anonymous users. This deployment configuration establishes a strict security boundary: anonymous users interact only through controlled server-side functions (doPost/doGet), preventing them from having any direct read or modify access to the underlying Google Sheets database, thus protecting the stored PII and proprietary logic. 
Finally, the architecture targets Transparency and Auditability. By utilizing Google Sheets as the host for the EquiNex Rules Engine criteria, administrative or policy staff—who may not be developers—can review, understand, and update eligibility thresholds directly within a familiar spreadsheet interface. This configuration permits externalizing the business logic, allowing criterion modifications without requiring code changes and re-deployment of the Apps Script. The necessity for high-efficiency design means that security, which mandates running the app as the owner, fundamentally conflicts with scaling, as all public traffic is bottlenecked through the owner's quota. This demands extreme optimization in every transaction cycle. 
1.2 Defining the Kansas Resource Landscape (Public, Private, and "Hidden Gems")
The resource catalog integrated into the application must be comprehensive, reflecting the specific resource requirements and vulnerabilities identified in Kansas communities, particularly the high incidence of households forced to choose between paying for food and utilities. 
Tier 1: Core Federal/State Programs (SNAP/DCF)
Eligibility checks must align closely with the application requirements set by the Kansas Department for Children and Families (DCF), which administers federal programs like the Supplemental Nutrition Assistance Program (SNAP). Federal policy provides a critical mandate: state agencies must accept any SNAP application and establish a filing date if it contains only the applicant's name, address, and signature. The ModMind Profile Schema is designed to minimally capture these three required data points to ensure compliance and allow immediate application filing, streamlining access to high-impact aid. The income eligibility standards for SNAP must be dynamically referenced, using criteria such as gross and net income limits relative to household size. 
Tier 2: Key Utility and Community Action Resources
Kansas features specific regional utility assistance programs that rely on partnership networks. The system must include detailed criteria for programs such as "Sharing the Warmth" (available to Atmos Energy customers in 33 counties served by the Salvation Army Kansas & Western Missouri) and "HeatShare" (for Black Hills Energy customers and specific cooperatives/cities). These programs often impose strict eligibility requirements, typically mandating gross family income at or below 200% of the federal poverty level. The ModMind schema must therefore collect utility provider information to accurately filter for these specialized regional resources, including those offered by Catholic Charities of Northeast Kansas across its 21-county service area. 
Tier 3: Hidden Gems (NGOs and Private Trusts)
The most nuanced challenge lies in cataloging and surfacing localized or niche aid often missed by large state portals. The United Way's 211 service serves as the primary, standardized database for local community services (Food, Housing, Utilities, Health) across Kansas. The application will leverage pre-processed 211 data, filtered by zip code or county, as its central source for localized referrals. 
The term "Hidden Gems" refers to highly specific private foundations and trusts. Examples include specialized grants targeting women and girls' self-sufficiency in the Kansas City region, such as the SkillBuilders Fund and the Wagy Fund, which focus on educational or entrepreneurial skills , or ongoing financial assistance grants for single mothers across the state. To ensure these resources are legitimate and auditable, their inclusion relies on cross-referencing against the Kansas Attorney General’s registration directory for charitable organizations. 
A critical observation derived from analyzing participation data suggests that many eligible households face administrative or awareness barriers: 82% of households using food pantries are SNAP-eligible, yet only 41% participate. This gap indicates that the highest functional value of the ModMind/EquiNex system is not merely providing referrals, but actively reducing the friction of the application process for major public aid programs. The subsequent focus on pre-filled application generation becomes the most essential functional requirement, transforming information into immediate, actionable documents. 
`;

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    eligiblePrograms: {
      type: Type.ARRAY,
      description: "List of programs the user is likely eligible for.",
      items: {
        type: Type.OBJECT,
        properties: {
          tier: { type: Type.INTEGER, description: "The tier of the program (1-3)." },
          programName: { type: Type.STRING, description: "Name of the program." },
          description: { type: Type.STRING, description: "Brief description of the program." },
          nextSteps: { type: Type.STRING, description: "Actionable next steps for the user to apply or learn more." },
          requirements: {
            type: Type.ARRAY,
            description: "List of key requirements and whether the user meets them.",
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Name of the requirement (e.g., 'Income')." },
                description: { type: Type.STRING, description: "A user-friendly description of the requirement check." },
                met: { type: Type.BOOLEAN, description: "True if the user's profile meets this requirement." },
              },
              required: ["name", "description", "met"],
            },
          },
        },
        required: ["tier", "programName", "description", "nextSteps"],
      },
    },
    otherResources: {
      type: Type.ARRAY,
      description: "List of other potentially helpful resources, regardless of strict eligibility.",
      items: {
        type: Type.OBJECT,
        properties: {
          tier: { type: Type.INTEGER, description: "The tier of the resource (1-3)." },
          resourceName: { type: Type.STRING, description: "Name of the resource." },
          description: { type: Type.STRING, description: "Brief description of the resource." },
          contactInfo: { type: Type.STRING, description: "Contact information (phone, website, address)." },
        },
        required: ["tier", "resourceName", "description", "contactInfo"],
      },
    },
  },
  required: ["eligiblePrograms", "otherResources"],
};


export const getEligibility = async (profile: UserProfile): Promise<EligibilityResults> => {
    const prompt = `
        User Profile:
        - Household Size: ${profile.householdSize}
        - Gross Monthly Income: $${profile.monthlyIncome}
        - Zip Code: ${profile.zipCode}
        - Primary Utility Provider: ${profile.utilityProvider || 'Not specified'}
        - Primary Needs: ${profile.needs.join(', ')}

        Based on this user profile and the provided Kansas resource landscape, determine likely eligibility for programs and suggest other relevant resources.
        Provide a detailed analysis for each program, especially for Tier 1 and 2, explaining why the user is or isn't likely eligible.
        For each program the user is eligible for, list the key requirements and indicate whether the user's profile meets them.
        Return the results in the specified JSON format.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                systemInstruction: `You are an expert assistant for Kansas social services. Your goal is to help users find support programs based on their profile. Use the following context about the Kansas resource landscape to inform your response. Adhere strictly to the provided JSON schema for your output. \n\nCONTEXT:\n${kansasResourceContext}`,
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });
        
        const jsonText = response.text.trim();
        const parsedResult = JSON.parse(jsonText) as EligibilityResults;
        
        if (!parsedResult.eligiblePrograms || !parsedResult.otherResources) {
            throw new Error("Invalid response structure from API.");
        }

        return parsedResult;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get eligibility results from the AI service.");
    }
};
