// Legal Document Templates and Placeholder Data
const legalTemplates = [
    {
        id: 'nda-mutual',
        name: 'Mutual Non-Disclosure Agreement',
        category: 'Confidentiality',
        description: 'Protects confidential information shared between two parties',
        placeholders: [
            { name: '[PARTY_A_NAME]', type: 'text', label: 'First Party Name', required: true },
            { name: '[PARTY_A_ADDRESS]', type: 'text', label: 'First Party Address', required: true },
            { name: '[PARTY_B_NAME]', type: 'text', label: 'Second Party Name', required: true },
            { name: '[PARTY_B_ADDRESS]', type: 'text', label: 'Second Party Address', required: true },
            { name: '[AGREEMENT_DATE]', type: 'date', label: 'Agreement Date', required: true },
            { name: '[DURATION_YEARS]', type: 'number', label: 'Confidentiality Duration (Years)', required: true },
            { name: '[PURPOSE]', type: 'text', label: 'Purpose of Information Sharing', required: true },
            { name: '[GOVERNING_LAW]', type: 'select', label: 'Governing Law State', options: ['California', 'New York', 'Texas', 'Delaware'], required: true }
        ],
        content: `MUTUAL NON-DISCLOSURE AGREEMENT

This Mutual Non-Disclosure Agreement ("Agreement") is entered into on [AGREEMENT_DATE] by and between:

[PARTY_A_NAME], a company having its principal place of business at [PARTY_A_ADDRESS] ("Party A");

AND

[PARTY_B_NAME], a company having its principal place of business at [PARTY_B_ADDRESS] ("Party B").

Collectively, the parties may be referred to as the "Parties" and individually as a "Party."

1. PURPOSE
The Parties wish to explore a business opportunity together and in connection with this opportunity, each party may disclose certain confidential or proprietary information to the other party for the purpose of [PURPOSE] (the "Purpose").

2. DEFINITION OF CONFIDENTIAL INFORMATION
"Confidential Information" means any and all information disclosed by either party to the other party, whether orally, in writing, or in any other form, that is designated as confidential or that reasonably should be understood to be confidential given the nature of the information and the circumstances of disclosure.

3. OBLIGATIONS OF RECEIVING PARTY
Each party agrees to hold and maintain all Confidential Information received from the other party in strict confidence and not to disclose such information to any third parties without prior written consent.

4. TERM
The obligations of the Parties under this Agreement shall survive for a period of [DURATION_YEARS] years from the date of this Agreement.

5. GOVERNING LAW
This Agreement shall be governed by and construed in accordance with the laws of the State of [GOVERNING_LAW].

IN WITNESS WHEREOF, the Parties have executed this Agreement as of the date first written above.

[PARTY_A_NAME]                    [PARTY_B_NAME]
By: _____________________          By: _____________________
Name: ___________________          Name: ___________________
Title: ___________________          Title: ___________________
Date: ___________________          Date: ___________________`
    },
    {
        id: 'employment-agreement',
        name: 'Employment Agreement',
        category: 'Employment',
        description: 'Standard employment contract with compensation and benefits',
        placeholders: [
            { name: '[EMPLOYEE_NAME]', type: 'text', label: 'Employee Full Name', required: true },
            { name: '[EMPLOYEE_ADDRESS]', type: 'text', label: 'Employee Address', required: true },
            { name: '[COMPANY_NAME]', type: 'text', label: 'Company Name', required: true },
            { name: '[COMPANY_ADDRESS]', type: 'text', label: 'Company Address', required: true },
            { name: '[POSITION_TITLE]', type: 'text', label: 'Job Title', required: true },
            { name: '[START_DATE]', type: 'date', label: 'Employment Start Date', required: true },
            { name: '[SALARY_AMOUNT]', type: 'currency', label: 'Annual Salary', required: true },
            { name: '[SALARY_FREQUENCY]', type: 'select', label: 'Pay Frequency', options: ['Monthly', 'Bi-weekly', 'Weekly'], required: true },
            { name: '[BONUS_PERCENTAGE]', type: 'number', label: 'Bonus Percentage (%)', required: false },
            { name: '[VACATION_DAYS]', type: 'number', label: 'Annual Vacation Days', required: true },
            { name: '[REPORTING_MANAGER]', type: 'text', label: 'Reporting Manager', required: true },
            { name: '[WORK_LOCATION]', type: 'select', label: 'Work Location', options: ['Office', 'Remote', 'Hybrid'], required: true },
            { name: '[PROBATION_PERIOD]', type: 'number', label: 'Probation Period (Months)', required: false }
        ],
        content: `EMPLOYMENT AGREEMENT

This Employment Agreement ("Agreement") is entered into on [START_DATE] between:

[COMPANY_NAME], a corporation having its principal place of business at [COMPANY_ADDRESS] ("Employer");

AND

[EMPLOYEE_NAME], residing at [EMPLOYEE_ADDRESS] ("Employee").

1. POSITION AND DUTIES
Employer hereby employs Employee as [POSITION_TITLE]. Employee shall report to [REPORTING_MANAGER] and shall perform such duties as may be assigned by the Employer from time to time.

2. COMPENSATION
Employee shall receive an annual salary of $[SALARY_AMOUNT], payable [SALARY_FREQUENCY]. Employee shall be eligible for an annual bonus of up to [BONUS_PERCENTAGE]% of base salary based on performance metrics established by the Employer.

3. BENEFITS
Employee shall be entitled to participate in all benefit plans generally available to employees of the Company, including but not limited to health insurance, retirement plans, and [VACATION_DAYS] days of paid vacation per year.

4. WORK LOCATION
Employee's work location shall be [WORK_LOCATION]. Any changes to work location shall be subject to mutual agreement between the parties.

5. PROBATIONARY PERIOD
Employee's employment shall be subject to a probationary period of [PROBATION_PERIOD] months, during which either party may terminate this Agreement with or without cause upon written notice.

6. CONFIDENTIALITY
Employee acknowledges that they will have access to confidential information of the Employer and agrees to maintain the confidentiality of such information both during and after employment.

7. TERMINATION
This Agreement may be terminated by either party with [NOTICE_PERIOD] days written notice. Employer may terminate Employee immediately for cause, including but not limited to breach of this Agreement.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.

[COMPANY_NAME]                    [EMPLOYEE_NAME]
By: _____________________          _____________________
Name: ___________________          [EMPLOYEE_NAME]
Title: ___________________          Date: ___________________
Date: ___________________`
    },
    {
        id: 'service-agreement',
        name: 'Professional Services Agreement',
        category: 'Services',
        description: 'Agreement for professional consulting or service provision',
        placeholders: [
            { name: '[CLIENT_NAME]', type: 'text', label: 'Client Name', required: true },
            { name: '[CLIENT_ADDRESS]', type: 'text', label: 'Client Address', required: true },
            { name: '[PROVIDER_NAME]', type: 'text', label: 'Service Provider Name', required: true },
            { name: '[PROVIDER_ADDRESS]', type: 'text', label: 'Service Provider Address', required: true },
            { name: '[SERVICE_DESCRIPTION]', type: 'textarea', label: 'Service Description', required: true },
            { name: '[PROJECT_DURATION]', type: 'text', label: 'Project Duration', required: true },
            { name: '[TOTAL_FEE]', type: 'currency', label: 'Total Project Fee', required: true },
            { name: '[PAYMENT_SCHEDULE]', type: 'textarea', label: 'Payment Schedule', required: true },
            { name: '[DELIVERABLES]', type: 'textarea', label: 'Project Deliverables', required: true },
            { name: '[START_DATE]', type: 'date', label: 'Project Start Date', required: true },
            { name: '[END_DATE]', type: 'date', label: 'Project End Date', required: true },
            { name: '[GOVERNING_LAW]', type: 'select', label: 'Governing Law', options: ['California', 'New York', 'Texas', 'Delaware', 'Florida'], required: true }
        ],
        content: `PROFESSIONAL SERVICES AGREEMENT

This Professional Services Agreement ("Agreement") is entered into on [START_DATE] by and between:

[CLIENT_NAME], having its principal place of business at [CLIENT_ADDRESS] ("Client");

AND

[PROVIDER_NAME], having its principal place of business at [PROVIDER_ADDRESS] ("Service Provider").

1. SCOPE OF SERVICES
Service Provider agrees to provide the following services to Client: [SERVICE_DESCRIPTION] (the "Services").

2. PROJECT TIMELINE
The Services shall be performed from [START_DATE] to [END_DATE]. The total project duration is estimated to be [PROJECT_DURATION].

3. DELIVERABLES
Service Provider shall deliver the following to Client: [DELIVERABLES]. All deliverables shall be completed in a professional and workmanlike manner.

4. COMPENSATION
Client agrees to pay Service Provider a total fee of $[TOTAL_FEE] for the Services. Payment shall be made according to the following schedule: [PAYMENT_SCHEDULE].

5. CONFIDENTIALITY
Both parties acknowledge that they may receive confidential information from the other party and agree to maintain the confidentiality of such information.

6. INTELLECTUAL PROPERTY
All work product and deliverables created by Service Provider in the performance of the Services shall be owned by Client upon full payment of all fees due under this Agreement.

7. TERMINATION
Either party may terminate this Agreement with [NOTICE_PERIOD] days written notice. Upon termination, Service Provider shall be compensated for all services performed up to the date of termination.

8. GOVERNING LAW
This Agreement shall be governed by and construed in accordance with the laws of the State of [GOVERNING_LAW].

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.

[CLIENT_NAME]                    [PROVIDER_NAME]
By: _____________________          By: _____________________
Name: ___________________          Name: ___________________
Title: ___________________          Title: ___________________
Date: ___________________          Date: ___________________`
    },
    {
        id: 'lease-agreement',
        name: 'Commercial Lease Agreement',
        category: 'Real Estate',
        description: 'Commercial property lease agreement for business tenants',
        placeholders: [
            { name: '[LANDLORD_NAME]', type: 'text', label: 'Landlord Name', required: true },
            { name: '[LANDLORD_ADDRESS]', type: 'text', label: 'Landlord Address', required: true },
            { name: '[TENANT_NAME]', type: 'text', label: 'Tenant Name', required: true },
            { name: '[TENANT_ADDRESS]', type: 'text', label: 'Tenant Address', required: true },
            { name: '[PROPERTY_ADDRESS]', type: 'text', label: 'Property Address', required: true },
            { name: '[LEASE_START_DATE]', type: 'date', label: 'Lease Start Date', required: true },
            { name: '[LEASE_END_DATE]', type: 'date', label: 'Lease End Date', required: true },
            { name: '[MONTHLY_RENT]', type: 'currency', label: 'Monthly Rent Amount', required: true },
            { name: '[SECURITY_DEPOSIT]', type: 'currency', label: 'Security Deposit', required: true },
            { name: '[SQUARE_FOOTAGE]', type: 'text', label: 'Property Square Footage', required: true },
            { name: '[PERMITTED_USE]', type: 'textarea', label: 'Permitted Use of Property', required: true },
            { name: '[LATE_FEE_AMOUNT]', type: 'currency', label: 'Late Fee Amount', required: false }
        ],
        content: `COMMERCIAL LEASE AGREEMENT

This Commercial Lease Agreement ("Lease") is entered into on [LEASE_START_DATE] by and between:

[LANDLORD_NAME], having its principal place of business at [LANDLORD_ADDRESS] ("Landlord");

AND

[TENANT_NAME], having its principal place of business at [TENANT_ADDRESS] ("Tenant").

1. PREMISES
Landlord hereby leases to Tenant the premises located at [PROPERTY_ADDRESS], consisting of approximately [SQUARE_FOOTAGE] square feet of [PROPERTY_TYPE] space (the "Premises").

2. TERM
The lease term shall commence on [LEASE_START_DATE] and shall expire on [LEASE_END_DATE], unless sooner terminated in accordance with the terms hereof.

3. RENT
Tenant agrees to pay monthly rent in the amount of $[MONTHLY_RENT], due on the first day of each month. Rent shall be paid to Landlord at the address specified above or such other address as Landlord may designate.

4. SECURITY DEPOSIT
Upon execution of this Lease, Tenant shall deposit with Landlord the sum of $[SECURITY_DEPOSIT] as security for performance of Tenant's obligations.

5. USE OF PREMISES
The Premises shall be used solely for [PERMITTED_USE] and for no other purpose without prior written consent of Landlord.

6. MAINTENANCE
Tenant shall maintain the Premises in good condition and repair, excluding structural repairs which shall be Landlord's responsibility.

7. DEFAULT AND REMEDIES
If Tenant fails to pay rent when due, Tenant shall pay a late fee of $[LATE_FEE_AMOUNT] in addition to the overdue rent. Continued default may result in termination of this Lease.

8. ASSIGNMENT AND SUBLETTING
Tenant shall not assign this Lease or sublet the Premises without prior written consent of Landlord, which consent shall not be unreasonably withheld.

9. ADDITIONAL PROVISIONS
[ADDITIONAL_TERMS]

IN WITNESS WHEREOF, the parties have executed this Lease as of the date first written above.

[LANDLORD_NAME]                    [TENANT_NAME]
By: _____________________          By: _____________________
Name: ___________________          Name: ___________________
Title: ___________________          Title: ___________________
Date: ___________________          Date: ___________________`
    },
    {
        id: 'independent-contractor',
        name: 'Independent Contractor Agreement',
        category: 'Employment',
        description: 'Agreement for independent contractor services',
        placeholders: [
            { name: '[COMPANY_NAME]', type: 'text', label: 'Company Name', required: true },
            { name: '[COMPANY_ADDRESS]', type: 'text', label: 'Company Address', required: true },
            { name: '[CONTRACTOR_NAME]', type: 'text', label: 'Contractor Name', required: true },
            { name: '[CONTRACTOR_ADDRESS]', type: 'text', label: 'Contractor Address', required: true },
            { name: '[SERVICES_DESCRIPTION]', type: 'textarea', label: 'Services to be Provided', required: true },
            { name: '[CONTRACT_START_DATE]', type: 'date', label: 'Contract Start Date', required: true },
            { name: '[CONTRACT_END_DATE]', type: 'date', label: 'Contract End Date', required: false },
            { name: '[TOTAL_COMPENSATION]', type: 'currency', label: 'Total Compensation', required: true },
            { name: '[PAYMENT_TERMS]', type: 'select', label: 'Payment Terms', options: ['Net 15', 'Net 30', 'Net 45', 'Upon Completion'], required: true },
            { name: '[WORK_LOCATION]', type: 'select', label: 'Work Location', options: ['Remote', 'On-site', 'Client Site'], required: true },
            { name: '[DELIVERABLES]', type: 'textarea', label: 'Expected Deliverables', required: true },
            { name: '[CONFIDENTIALITY_PERIOD]', type: 'number', label: 'Confidentiality Period (Years)', required: true }
        ],
        content: `INDEPENDENT CONTRACTOR AGREEMENT

This Independent Contractor Agreement ("Agreement") is entered into on [CONTRACT_START_DATE] by and between:

[COMPANY_NAME], a company having its principal place of business at [COMPANY_ADDRESS] ("Company");

AND

[CONTRACTOR_NAME], having its principal place of business at [CONTRACTOR_ADDRESS] ("Contractor").

1. SERVICES
Contractor agrees to provide the following services to Company: [SERVICES_DESCRIPTION] (the "Services").

2. TERM
This Agreement shall commence on [CONTRACT_START_DATE] and shall continue until [CONTRACT_END_DATE] unless earlier terminated in accordance with the provisions of this Agreement.

3. COMPENSATION
Company agrees to pay Contractor [TOTAL_COMPENSATION] for the Services. Payment shall be made according to the following terms: [PAYMENT_TERMS].

4. DELIVERABLES
Contractor shall deliver the following to Company: [DELIVERABLES]. All deliverables shall be completed in a professional and workmanlike manner.

5. INDEPENDENT CONTRACTOR STATUS
Contractor is an independent contractor and not an employee of Company. Contractor is responsible for all taxes, insurance, and benefits.

6. CONFIDENTIALITY
Contractor acknowledges that they may receive confidential information from Company and agrees to maintain the confidentiality of such information for a period of [CONFIDENTIALITY_PERIOD] years following the termination of this Agreement.

7. INTELLECTUAL PROPERTY
All work product and deliverables created by Contractor in the performance of the Services shall be owned by Company upon full payment of all fees due under this Agreement.

8. TERMINATION
Either party may terminate this Agreement with [NOTICE_PERIOD] days written notice. Upon termination, Contractor shall be compensated for all services performed up to the date of termination.

9. COMPLIANCE
Contractor shall comply with all applicable laws and regulations in the performance of the Services.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.

[COMPANY_NAME]                    [CONTRACTOR_NAME]
By: _____________________          _____________________
Name: ___________________          [CONTRACTOR_NAME]
Title: ___________________          Date: ___________________
Date: ___________________`
    },
    {
        id: 'partnership-agreement',
        name: 'Partnership Agreement',
        category: 'Business Formation',
        description: 'Agreement for forming a business partnership',
        placeholders: [
            { name: '[PARTNERSHIP_NAME]', type: 'text', label: 'Partnership Name', required: true },
            { name: '[PARTNER1_NAME]', type: 'text', label: 'First Partner Name', required: true },
            { name: '[PARTNER1_ADDRESS]', type: 'text', label: 'First Partner Address', required: true },
            { name: '[PARTNER2_NAME]', type: 'text', label: 'Second Partner Name', required: true },
            { name: '[PARTNER2_ADDRESS]', type: 'text', label: 'Second Partner Address', required: true },
            { name: '[PARTNERSHIP_ADDRESS]', type: 'text', label: 'Partnership Business Address', required: true },
            { name: '[FORMATION_DATE]', type: 'date', label: 'Partnership Formation Date', required: true },
            { name: '[PARTNER1_CONTRIBUTION]', type: 'currency', label: 'Partner 1 Initial Contribution', required: true },
            { name: '[PARTNER2_CONTRIBUTION]', type: 'currency', label: 'Partner 2 Initial Contribution', required: true },
            { name: '[PROFIT_SHARING]', type: 'select', label: 'Profit Sharing Ratio', options: ['50/50', '60/40', '70/30', 'Custom'], required: true },
            { name: '[BUSINESS_PURPOSE]', type: 'textarea', label: 'Partnership Business Purpose', required: true }
        ],
        content: `PARTNERSHIP AGREEMENT

This Partnership Agreement ("Agreement") is entered into on [FORMATION_DATE] by and between:

[PARTNER1_NAME], residing at [PARTNER1_ADDRESS] ("Partner 1");

AND

[PARTNER2_NAME], residing at [PARTNER2_ADDRESS] ("Partner 2").

The parties hereby form a general partnership under the laws of the State of [GOVERNING_LAW] pursuant to the terms and conditions of this Agreement.

1. PARTNERSHIP NAME AND ADDRESS
The name of the partnership shall be [PARTNERSHIP_NAME] and its principal place of business shall be located at [PARTNERSHIP_ADDRESS].

2. BUSINESS PURPOSE
The purpose of the partnership shall be to conduct the business of [BUSINESS_PURPOSE] and any other lawful business as the partners may determine.

3. TERM
The partnership shall commence on [FORMATION_DATE] and shall continue until terminated in accordance with the provisions of this Agreement.

4. CAPITAL CONTRIBUTIONS
The partners shall make the following initial capital contributions:
- Partner 1: $[PARTNER1_CONTRIBUTION]
- Partner 2: $[PARTNER2_CONTRIBUTION]

5. PROFIT AND LOSS SHARING
Profits and losses of the partnership shall be shared among the partners in the following ratio: [PROFIT_SHARING].

6. MANAGEMENT AND AUTHORITY
All partners shall have equal rights in the management and control of the partnership business. Major decisions requiring unanimous consent include:
(a) Admission of new partners
(b) Sale of partnership assets
(c) Incurring partnership debt over $[DEBT_THRESHOLD]
(d) Change in business purpose

7. ACCOUNTING AND RECORDS
The partnership shall maintain accurate books and records at the partnership's principal place of business. Each partner shall have access to all partnership records.

8. DISSOLUTION
The partnership may be dissolved upon:
(a) Unanimous written consent of all partners
(b) Withdrawal, death, or incapacity of a partner
(c) Court order
(d) Bankruptcy of the partnership

9. DISPUTE RESOLUTION
Any disputes arising under this Agreement shall be resolved through mediation, and if unsuccessful, through binding arbitration in accordance with the rules of the American Arbitration Association.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.

[PARTNER1_NAME]                    [PARTNER2_NAME]
_____________________          _____________________
Date: ___________________          Date: ___________________`
    }
];

// Placeholder categories for organization
const placeholderCategories = {
    'Personal Information': ['[EMPLOYEE_NAME]', '[CLIENT_NAME]', '[PARTY_A_NAME]', '[PARTY_B_NAME]', '[LANDLORD_NAME]', '[TENANT_NAME]', '[CONTRACTOR_NAME]', '[PARTNER1_NAME]', '[PARTNER2_NAME]'],
    'Contact Details': ['[EMPLOYEE_ADDRESS]', '[CLIENT_ADDRESS]', '[PARTY_A_ADDRESS]', '[PARTY_B_ADDRESS]', '[LANDLORD_ADDRESS]', '[TENANT_ADDRESS]', '[COMPANY_ADDRESS]', '[PROVIDER_ADDRESS]', '[CONTRACTOR_ADDRESS]'],
    'Financial Terms': ['[SALARY_AMOUNT]', '[TOTAL_FEE]', '[MONTHLY_RENT]', '[SECURITY_DEPOSIT]', '[TOTAL_COMPENSATION]', '[PARTNER1_CONTRIBUTION]', '[PARTNER2_CONTRIBUTION]'],
    'Time & Duration': ['[START_DATE]', '[END_DATE]', '[AGREEMENT_DATE]', '[LEASE_START_DATE]', '[LEASE_END_DATE]', '[DURATION_YEARS]', '[PROBATION_PERIOD]'],
    'Legal Terms': ['[GOVERNING_LAW]', '[PURPOSE]', '[BUSINESS_PURPOSE]', '[PERMITTED_USE]', '[CONFIDENTIALITY_PERIOD]'],
    'Project Details': ['[POSITION_TITLE]', '[SERVICES_DESCRIPTION]', '[DELIVERABLES]', '[PROJECT_DURATION]', '[WORK_LOCATION]']
};

// Mock uploaded documents for demo
const mockUploadedDocuments = [
    {
        id: 'upload-1',
        name: 'Client_Service_Agreement_Template.docx',
        size: '245 KB',
        uploadDate: '2025-11-13',
        status: 'processed',
        placeholders: [
            { name: '[CLIENT_NAME]', type: 'text', label: 'Client Name', filled: false },
            { name: '[PROJECT_SCOPE]', type: 'textarea', label: 'Project Scope', filled: false },
            { name: '[TIMELINE]', type: 'text', label: 'Project Timeline', filled: false },
            { name: '[BUDGET]', type: 'currency', label: 'Project Budget', filled: false }
        ]
    },
    {
        id: 'upload-2',
        name: 'Vendor_Contract_Template.docx',
        size: '189 KB',
        uploadDate: '2025-11-12',
        status: 'processed',
        placeholders: [
            { name: '[VENDOR_NAME]', type: 'text', label: 'Vendor Name', filled: false },
            { name: '[SERVICE_DESCRIPTION]', type: 'textarea', label: 'Service Description', filled: false },
            { name: '[CONTRACT_VALUE]', type: 'currency', label: 'Contract Value', filled: false },
            { name: '[DELIVERY_DATE]', type: 'date', label: 'Delivery Date', filled: false }
        ]
    }
];

// Demo conversation flows for chatbot
const demoConversationFlows = {
    'nda-mutual': [
        { type: 'bot', message: "Hi! I'm your legal document assistant. I'll help you complete this Mutual NDA. Let's start with the first party information." },
        { type: 'bot', message: "What's the full legal name of the first party?" },
        { type: 'user', placeholder: '[PARTY_A_NAME]' },
        { type: 'bot', message: "Great! What's the address of [PARTY_A_NAME]?" },
        { type: 'user', placeholder: '[PARTY_A_ADDRESS]' },
        { type: 'bot', message: "Perfect! Now let's get the second party information. What's their full legal name?" },
        { type: 'user', placeholder: '[PARTY_B_NAME]' },
        { type: 'bot', message: "And what's the address of [PARTY_B_NAME]?" },
        { type: 'user', placeholder: '[PARTY_B_ADDRESS]' },
        { type: 'bot', message: "Excellent! When should this agreement be dated?" },
        { type: 'user', placeholder: '[AGREEMENT_DATE]' },
        { type: 'bot', message: "For how many years should the confidentiality obligations last? (Typically 2-5 years)" },
        { type: 'user', placeholder: '[DURATION_YEARS]' },
        { type: 'bot', message: "What's the purpose for sharing confidential information? (e.g., 'evaluation of potential business partnership')" },
        { type: 'user', placeholder: '[PURPOSE]' },
        { type: 'bot', message: "Which state's law should govern this agreement?" },
        { type: 'user', placeholder: '[GOVERNING_LAW]' },
        { type: 'bot', message: "Perfect! I've gathered all the information needed. Your NDA is ready for review and download." }
    ]
};

export { legalTemplates, placeholderCategories, mockUploadedDocuments, demoConversationFlows };