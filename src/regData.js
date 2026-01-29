export const REGULATIONS_DATA = [
    {
      id: 'aml-ctf-rules',
      name: 'Anti-Money Laundering and Counter-Terrorism Financing Rules',
      agency: 'AUSTRAC',
      jurisdiction: 'Australia',
      applicableServices: ["Accepting deposits", "Making a loan", "Exchanging currency", "Money transfers", "Digital currency exchange", "Bullion dealing", "Gaming services", "Acting as trustee", "Custodial services", "Issuing credit cards"],
      requirements: [
        { 
          title: "AML/CTF Program & Risk Assessment", 
          steps: ["Risk Assessment", "Board/CEO Oversight", "Compliance Officer Appointment", "Employee Due Diligence", "Risk Awareness Training", "Reporting Obligations", "OCDD", "Independent Review"] 
        },
        { 
          title: "Customer Identification (ACIP)", 
          steps: [
            "Individuals: Name, DOB, Address Verification",
            "Companies: ABN/ACN & Beneficial Ownership",
            "Trusts: Trustee Capacity & Trust Deed Review",
            "Partnerships & Associations: Member Verification",
            "Registered Co-operatives: Registration Check",
            "Government Bodies: Legislative/Authority Review",
            "PEPs & Sanctions Screening"
          ] 
        }
      ]
    },
    {
      id: 'gdpr',
      name: 'General Data Protection Regulation (GDPR)',
      agency: 'European Commission',
      jurisdiction: 'European Union',
      applicableServices: ["Software development", "Cloud hosting", "E-commerce retail", "Healthcare services"],
      requirements: [
        { 
          title: "Data Subject Rights & Processing", 
          steps: [
            "Individuals (Data Subjects): Right to Access/Erasure",
            "Companies (Data Controllers): DPA Implementation",
            "Partnerships (Joint Controllers): Liability Agreements",
            "Government Bodies (Public Authorities): Statutory Compliance",
            "Privacy Impact Assessments"
          ] 
        }
      ]
    },
    {
      id: 'fca-handbook',
      name: 'FCA Handbook - Conduct of Business',
      agency: 'FCA',
      jurisdiction: 'United Kingdom',
      applicableServices: ["Making a loan", "Issuing credit cards", "Legal services"],
      requirements: [
        { 
          title: "Client Categorization & Protection", 
          steps: [
            "Retail Clients (Individuals): Enhanced Disclosure",
            "Professional Clients (Companies/Trusts): Suitability Test",
            "Eligible Counterparties (Govt/Institutions): Minimal Protections",
            "Consumer Duty Monitoring"
          ] 
        }
      ]
    }
  ];