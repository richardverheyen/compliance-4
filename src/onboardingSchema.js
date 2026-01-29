export const schema = {
    type: "object",
    properties: {
      businessName: { type: "string", title: "Business Name" },
      employeeCount: { type: "number", title: "Number of Employees" },
      location: {
        type: "string",
        title: "Primary Jurisdiction",
        enum: ["Australia", "United States", "European Union", "United Kingdom", "Singapore"]
      },
      foundingYear: {
        type: "integer",
        title: "Year Founded",
        enum: Array.from({ length: 50 }, (_, i) => 2024 - i)
      },
      services: {
        type: "array",
        title: "Services Provided",
        items: {
          type: "string",
          enum: [
            // AML Regulated
            "Accepting deposits", "Making a loan", "Exchanging currency", 
            "Money transfers", "Digital currency exchange", "Bullion dealing", 
            "Gaming services", "Acting as trustee", "Custodial services",
            "Issuing credit cards",
            // Unregulated / Different Regulations
            "Software development", "Marketing consultancy", "E-commerce retail", 
            "Cloud hosting", "Agriculture", "Healthcare services", 
            "Manufacturing", "Education & Training", "Legal services", "Logistics"
          ]
        },
        uniqueItems: true
      }
    },
    required: ["businessName", "location", "services"]
  };
  
  export const uischema = {
    type: "VerticalLayout",
    elements: [
      { type: "Control", scope: "#/properties/businessName" },
      { type: "Control", scope: "#/properties/location" },
      { type: "Control", scope: "#/properties/foundingYear" },
      { 
        type: "Control", 
        scope: "#/properties/services",
        options: { format: "checkbox" }
      }
    ]
  };