// LegalDoc Automator - Main JavaScript Functionality
// Complete legal document automation with conversational AI

class LegalDocumentAutomator {
    constructor() {
        this.currentStep = 1;
        this.uploadedDocument = null;
        this.placeholders = [];
        this.completedPlaceholders = {};
        this.currentPlaceholderIndex = 0;
        this.zoomLevel = 100;
        this.conversationHistory = [];
        
        // Sample templates for demonstration
        this.sampleTemplates = {
            nda: {
                name: "Mutual Non-Disclosure Agreement",
                content: `MUTUAL NON-DISCLOSURE AGREEMENT

This Mutual Non-Disclosure Agreement ("Agreement") is entered into on [DATE] by and between:

[PARTY_A_NAME], a company having its principal place of business at [PARTY_A_ADDRESS] ("Party A");

AND

[PARTY_B_NAME], a company having its principal place of business at [PARTY_B_ADDRESS] ("Party B").

1. PURPOSE
The Parties wish to explore a business opportunity together and in connection with this opportunity, each party may disclose certain confidential or proprietary information to the other party for the purpose of [PURPOSE] (the "Purpose").

2. DEFINITION OF CONFIDENTIAL INFORMATION
"Confidential Information" means any and all information disclosed by either party to the other party, whether orally, in writing, or in any other form, that is designated as confidential or that reasonably should be understood to be confidential given the nature of the information and the circumstances of disclosure.

3. OBLIGATIONS OF RECEIVING PARTY
Each party agrees to hold and maintain all Confidential Information received from the other party in strict confidence and not to disclose such information to any third parties without prior written consent.

4. TERM
The obligations of the Parties under this Agreement shall survive for a period of [DURATION] years from the date of this Agreement.

5. GOVERNING LAW
This Agreement shall be governed by and construed in accordance with the laws of the State of [GOVERNING_LAW].

IN WITNESS WHEREOF, the Parties have executed this Agreement as of the date first written above.

[PARTY_A_NAME]                    [PARTY_B_NAME]
By: _____________________          By: _____________________
Name: ___________________          Name: ___________________
Title: ___________________          Title: ___________________
Date: ___________________          Date: ___________________`,
                placeholders: [
                    { name: '[DATE]', label: 'Agreement Date', type: 'date', required: true },
                    { name: '[PARTY_A_NAME]', label: 'First Party Name', type: 'text', required: true },
                    { name: '[PARTY_A_ADDRESS]', label: 'First Party Address', type: 'text', required: true },
                    { name: '[PARTY_B_NAME]', label: 'Second Party Name', type: 'text', required: true },
                    { name: '[PARTY_B_ADDRESS]', label: 'Second Party Address', type: 'text', required: true },
                    { name: '[PURPOSE]', label: 'Purpose of Information Sharing', type: 'text', required: true },
                    { name: '[DURATION]', label: 'Confidentiality Duration (Years)', type: 'number', required: true },
                    { name: '[GOVERNING_LAW]', label: 'Governing Law State', type: 'select', options: ['California', 'New York', 'Texas', 'Delaware'], required: true }
                ]
            },
            employment: {
                name: "Employment Agreement",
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
Date: ___________________`,
                placeholders: [
                    { name: '[START_DATE]', label: 'Employment Start Date', type: 'date', required: true },
                    { name: '[COMPANY_NAME]', label: 'Company Name', type: 'text', required: true },
                    { name: '[COMPANY_ADDRESS]', label: 'Company Address', type: 'text', required: true },
                    { name: '[EMPLOYEE_NAME]', label: 'Employee Full Name', type: 'text', required: true },
                    { name: '[EMPLOYEE_ADDRESS]', label: 'Employee Address', type: 'text', required: true },
                    { name: '[POSITION_TITLE]', label: 'Job Title', type: 'text', required: true },
                    { name: '[SALARY_AMOUNT]', label: 'Annual Salary', type: 'currency', required: true },
                    { name: '[SALARY_FREQUENCY]', label: 'Pay Frequency', type: 'select', options: ['Monthly', 'Bi-weekly', 'Weekly'], required: true },
                    { name: '[BONUS_PERCENTAGE]', label: 'Bonus Percentage (%)', type: 'number', required: false },
                    { name: '[VACATION_DAYS]', label: 'Annual Vacation Days', type: 'number', required: true },
                    { name: '[REPORTING_MANAGER]', label: 'Reporting Manager', type: 'text', required: true },
                    { name: '[WORK_LOCATION]', label: 'Work Location', type: 'select', options: ['Office', 'Remote', 'Hybrid'], required: true },
                    { name: '[PROBATION_PERIOD]', label: 'Probation Period (Months)', type: 'number', required: false },
                    { name: '[NOTICE_PERIOD]', label: 'Notice Period (Days)', type: 'number', required: true }
                ]
            }
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeAnimations();
        this.updateStepIndicator();
    }

    setupEventListeners() {
        // File upload handlers
        const uploadZone = document.getElementById('uploadZone');
        const fileInput = document.getElementById('fileInput');
        
        if (uploadZone) {
            uploadZone.addEventListener('dragover', this.handleDragOver.bind(this));
            uploadZone.addEventListener('dragleave', this.handleDragLeave.bind(this));
            uploadZone.addEventListener('drop', this.handleDrop.bind(this));
        }
        
        if (fileInput) {
            fileInput.addEventListener('change', this.handleFileSelect.bind(this));
        }

        // Chat handlers
        const chatInput = document.getElementById('chatInput');
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.sendMessage();
            });
        }
    }

    initializeAnimations() {
        // Initialize text splitting for animations
        if (typeof Splitting !== 'undefined') {
            Splitting();
        }
    }

    // File Upload Handlers
    handleDragOver(e) {
        e.preventDefault();
        e.currentTarget.classList.add('dragover');
    }

    handleDragLeave(e) {
        e.currentTarget.classList.remove('dragover');
    }

    handleDrop(e) {
        e.preventDefault();
        e.currentTarget.classList.remove('dragover');
        
        const files = Array.from(e.dataTransfer.files);
        this.processFiles(files);
    }

    handleFileSelect(e) {
        const files = Array.from(e.target.files);
        this.processFiles(files);
    }

    processFiles(files) {
        files.forEach(file => {
            if (this.validateFile(file)) {
                this.uploadFile(file);
            }
        });
    }

    validateFile(file) {
        const allowedTypes = ['.docx'];
        const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
        const maxSize = 10 * 1024 * 1024; // 10MB

        if (!allowedTypes.includes(fileExtension)) {
            this.showNotification('Please upload .docx files only.', 'error');
            return false;
        }

        if (file.size > maxSize) {
            this.showNotification('File size must be less than 10MB.', 'error');
            return false;
        }

        return true;
    }

    uploadFile(file) {
        const uploadProgress = document.getElementById('uploadProgress');
        const progressBar = document.querySelector('.progress-bar');
        
        if (uploadProgress) {
            uploadProgress.classList.remove('hidden');
            
            // Simulate upload progress
            anime({
                targets: progressBar,
                scaleX: [0, 1],
                duration: 2000,
                easing: 'easeInOutQuad',
                complete: () => {
                    this.processDocument(file);
                    uploadProgress.classList.add('hidden');
                    progressBar.style.transform = 'scaleX(0)';
                }
            });
        }
    }

    processDocument(file) {
        // Create a mock document object
        this.uploadedDocument = {
            id: 'doc_' + Date.now(),
            name: file.name,
            size: this.formatFileSize(file.size),
            uploadDate: new Date().toISOString().split('T')[0],
            status: 'processed'
        };

        // Simulate placeholder extraction
        this.extractPlaceholders(file.name);
        this.showNotification('Document uploaded and processed successfully!', 'success');
        
        // Move to next step
        setTimeout(() => {
            this.nextStep();
        }, 1000);
    }

    extractPlaceholders(filename) {
        // Simulate placeholder extraction based on filename
        if (filename.toLowerCase().includes('nda')) {
            this.loadTemplate(this.sampleTemplates.nda);
        } else if (filename.toLowerCase().includes('employment') || filename.toLowerCase().includes('contract')) {
            this.loadTemplate(this.sampleTemplates.employment);
        } else {
            // Default to NDA template
            this.loadTemplate(this.sampleTemplates.nda);
        }
    }

    loadSampleTemplate(templateType) {
        const template = this.sampleTemplates[templateType];
        if (template) {
            this.loadTemplate(template);
            this.uploadedDocument = {
                id: 'sample_' + Date.now(),
                name: template.name + '.docx',
                size: '24 KB',
                uploadDate: new Date().toISOString().split('T')[0],
                status: 'processed'
            };
            this.nextStep();
        }
    }

    loadTemplate(template) {
        this.currentTemplate = template;
        this.placeholders = [...template.placeholders];
        this.currentPlaceholderIndex = 0;
        this.completedPlaceholders = {};
        
        // Update document title
        document.getElementById('documentStatus').textContent = template.name;
        
        // Render document preview
        this.renderDocumentPreview();
        
        // Start conversation
        this.initializeConversation();
    }

    // Step Management
    nextStep() {
        this.currentStep++;
        this.updateStepIndicator();
        this.showStep(this.currentStep);
    }

    updateStepIndicator() {
        const steps = ['uploadSection', 'processingSection', 'downloadSection'];
        const indicators = ['step1', 'step2', 'step3'];
        const progressBars = ['progress1', 'progress2'];
        const descriptions = [
            'Upload your legal document to begin',
            'Answer questions to complete your document',
            'Download your completed legal document'
        ];

        // Update step indicators
        indicators.forEach((id, index) => {
            const indicator = document.getElementById(id);
            if (index + 1 < this.currentStep) {
                indicator.className = 'step-indicator completed w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium';
                indicator.innerHTML = '✓';
            } else if (index + 1 === this.currentStep) {
                indicator.className = 'step-indicator active w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium';
                indicator.innerHTML = index + 1;
            } else {
                indicator.className = 'step-indicator w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium';
                indicator.innerHTML = index + 1;
            }
        });

        // Update progress bars
        progressBars.forEach((id, index) => {
            const progressBar = document.getElementById(id);
            if (index + 1 < this.currentStep) {
                progressBar.className = 'w-12 h-1 bg-sage-green rounded';
            }
        });

        // Update description
        document.getElementById('stepDescription').textContent = descriptions[this.currentStep - 1];
    }

    showStep(stepNumber) {
        // Hide all steps
        document.querySelectorAll('.step-content').forEach(section => {
            section.classList.add('hidden');
        });

        // Show current step
        const stepSections = ['uploadSection', 'processingSection', 'downloadSection'];
        const currentSection = document.getElementById(stepSections[stepNumber - 1]);
        if (currentSection) {
            currentSection.classList.remove('hidden');
            currentSection.classList.add('fade-in');
        }

        // Special handling for processing step
        if (stepNumber === 2) {
            setTimeout(() => {
                this.startConversation();
            }, 500);
        }
    }

    // Conversation Management
    initializeConversation() {
        const chatMessages = document.getElementById('chatMessages');
        if (!chatMessages || !this.currentTemplate) return;

        // Welcome message
        const welcomeMessage = `Hello! I'm your legal document assistant. I'll help you complete this ${this.currentTemplate.name}. Let's start with the first field.`;
        this.displayChatMessage('bot', welcomeMessage);
        
        // Ask first question after delay
        setTimeout(() => {
            this.askNextQuestion();
        }, 1500);
    }

    startConversation() {
        if (this.placeholders.length > 0) {
            this.askNextQuestion();
        }
    }

    askNextQuestion() {
        if (this.currentPlaceholderIndex >= this.placeholders.length) {
            this.completeDocument();
            return;
        }

        const placeholder = this.placeholders[this.currentPlaceholderIndex];
        const question = this.generateQuestion(placeholder);
        
        this.displayChatMessage('bot', question);
        this.updateProgress();
    }

    generateQuestion(placeholder) {
        const questions = {
            '[DATE]': "What's the date for this agreement? (e.g., January 1, 2025)",
            '[PARTY_A_NAME]': "What's the name of the first party or company?",
            '[PARTY_A_ADDRESS]': "What's the address of the first party?",
            '[PARTY_B_NAME]': "What's the name of the second party or company?",
            '[PARTY_B_ADDRESS]': "What's the address of the second party?",
            '[PURPOSE]': "What's the purpose for sharing confidential information? (e.g., 'evaluation of potential business partnership')",
            '[DURATION]': "For how many years should the confidentiality obligations last? (typically 2-5 years)",
            '[GOVERNING_LAW]': "Which state's law should govern this agreement?",
            '[START_DATE]': "What's the employment start date?",
            '[COMPANY_NAME]': "What's the company name?",
            '[COMPANY_ADDRESS]': "What's the company address?",
            '[EMPLOYEE_NAME]': "What's the employee's full name?",
            '[EMPLOYEE_ADDRESS]': "What's the employee's address?",
            '[POSITION_TITLE]': "What's the job title?",
            '[SALARY_AMOUNT]': "What's the annual salary amount?",
            '[SALARY_FREQUENCY]': "How often will the employee be paid?",
            '[BONUS_PERCENTAGE]': "What's the annual bonus percentage? (optional)",
            '[VACATION_DAYS]': "How many vacation days per year?",
            '[REPORTING_MANAGER]': "Who will the employee report to?",
            '[WORK_LOCATION]': "Where will the employee work?",
            '[PROBATION_PERIOD]': "How long is the probation period in months? (optional)",
            '[NOTICE_PERIOD]': "How many days notice required for termination?"
        };

        return questions[placeholder.name] || `Please provide the ${placeholder.label.toLowerCase()}:`;
    }

    sendMessage() {
        const chatInput = document.getElementById('chatInput');
        const message = chatInput.value.trim();
        
        if (!message) return;

        this.displayChatMessage('user', message);
        chatInput.value = '';

        // Process the user's answer
        this.processUserAnswer(message);
    }

    processUserAnswer(answer) {
        if (this.currentPlaceholderIndex >= this.placeholders.length) return;

        const placeholder = this.placeholders[this.currentPlaceholderIndex];
        this.completedPlaceholders[placeholder.name] = answer;

        // Show confirmation
        const confirmation = `Thank you! I've recorded the ${placeholder.label}.`;
        this.displayChatMessage('bot', confirmation);

        // Update document preview
        this.renderDocumentPreview();

        // Move to next question
        this.currentPlaceholderIndex++;
        
        setTimeout(() => {
            this.askNextQuestion();
        }, 1500);
    }

    displayChatMessage(type, message) {
        const chatMessages = document.getElementById('chatMessages');
        if (!chatMessages) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message flex ${type === 'user' ? 'justify-end' : 'justify-start'} mb-4`;
        
        if (type === 'user') {
            messageDiv.innerHTML = `
                <div class="max-w-xs px-4 py-3 rounded-lg bg-sage-green text-white">
                    ${message}
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="flex items-start space-x-2">
                    <div class="w-8 h-8 bg-muted-blue rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        AI
                    </div>
                    <div class="max-w-xs px-4 py-3 rounded-lg bg-gray-100 text-deep-navy">
                        ${message}
                    </div>
                </div>
            `;
        }
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Add to conversation history
        this.conversationHistory.push({ type, message });
    }

    // Document Preview
    renderDocumentPreview() {
        const previewContent = document.getElementById('previewContent');
        if (!previewContent || !this.currentTemplate) return;

        let content = this.currentTemplate.content;
        
        // Replace placeholders with values or highlight unfilled ones
        content = content.replace(/\[([^\]]+)\]/g, (match, placeholderName) => {
            const value = this.completedPlaceholders[placeholderName];
            if (value) {
                return `<span class="text-sage-green font-semibold">${value}</span>`;
            } else {
                return `<span class="placeholder-highlight">[${placeholderName}]</span>`;
            }
        });

        // Replace newlines with HTML line breaks
        content = content.replace(/\n/g, '<br>');

        previewContent.innerHTML = content;
    }

    updateProgress() {
        const total = this.placeholders.length;
        const completed = Object.keys(this.completedPlaceholders).length;
        const progress = Math.round((completed / total) * 100);

        const progressBar = document.getElementById('completionBar');
        const progressText = document.getElementById('completionProgress');
        
        if (progressBar && progressText) {
            progressBar.style.transform = `scaleX(${progress / 100})`;
            progressText.textContent = `${progress}%`;
        }
    }

    completeDocument() {
        this.displayChatMessage('bot', 'Perfect! I have all the information needed. Your document is now complete and ready for download.');
        
        // Show download button
        document.getElementById('downloadBtn').classList.remove('hidden');
        
        // Move to download step
        setTimeout(() => {
            this.nextStep();
        }, 2000);
    }

    // Download Functionality
    downloadDocument(format) {
        if (!this.currentTemplate) return;

        let content = this.currentTemplate.content;
        
        // Replace all placeholders with completed values
        Object.keys(this.completedPlaceholders).forEach(placeholder => {
            const value = this.completedPlaceholders[placeholder];
            const regex = new RegExp(placeholder.replace(/[\[\]]/g, '\\$&'), 'g');
            content = content.replace(regex, value);
        });

        // Create downloadable file
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = this.generateFilename(format);
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showNotification(`Document downloaded as ${format.toUpperCase()}!`, 'success');
    }

    generateFilename(format) {
        const timestamp = new Date().toISOString().slice(0, 10);
        const baseName = this.currentTemplate.name.replace(/\s+/g, '_');
        return `${baseName}_${timestamp}.${format}`;
    }

    // Utility Functions
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 px-6 py-4 rounded-lg shadow-lg z-50 ${
            type === 'success' ? 'bg-sage-green text-white' : 
            type === 'error' ? 'bg-soft-red text-white' : 
            'bg-muted-blue text-white'
        }`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        anime({
            targets: notification,
            translateX: [300, 0],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuad'
        });
        
        // Remove after 3 seconds
        setTimeout(() => {
            anime({
                targets: notification,
                translateX: [0, 300],
                opacity: [1, 0],
                duration: 300,
                easing: 'easeInQuad',
                complete: () => {
                    document.body.removeChild(notification);
                }
            });
        }, 3000);
    }

    // Editor Functions
    zoomIn() {
        this.zoomLevel = Math.min(this.zoomLevel + 25, 200);
        this.updateZoom();
    }

    zoomOut() {
        this.zoomLevel = Math.max(this.zoomLevel - 25, 50);
        this.updateZoom();
    }

    updateZoom() {
        const previewContent = document.getElementById('previewContent');
        const zoomLevelSpan = document.getElementById('zoomLevel');
        
        if (previewContent && zoomLevelSpan) {
            previewContent.style.transform = `scale(${this.zoomLevel / 100})`;
            previewContent.style.transformOrigin = 'top left';
            zoomLevelSpan.textContent = `${this.zoomLevel}%`;
        }
    }

    // Navigation Functions
    startOver() {
        this.currentStep = 1;
        this.uploadedDocument = null;
        this.placeholders = [];
        this.completedPlaceholders = {};
        this.currentPlaceholderIndex = 0;
        this.conversationHistory = [];
        
        // Reset UI
        document.getElementById('downloadBtn').classList.add('hidden');
        this.updateStepIndicator();
        this.showStep(1);
        
        // Clear chat
        const chatMessages = document.getElementById('chatMessages');
        if (chatMessages) {
            chatMessages.innerHTML = '';
        }
        
        // Reset progress
        const progressBar = document.getElementById('completionBar');
        const progressText = document.getElementById('completionProgress');
        if (progressBar && progressText) {
            progressBar.style.transform = 'scaleX(0)';
            progressText.textContent = '0%';
        }
        
        document.getElementById('documentStatus').textContent = 'Ready to upload';
    }

    showFinalPreview() {
        // Create a modal or new window with the final document
        const finalContent = this.currentTemplate.content;
        const completedContent = finalContent.replace(/\[([^\]]+)\]/g, (match, placeholderName) => {
            return this.completedPlaceholders[placeholderName] || match;
        });

        const previewWindow = window.open('', '_blank');
        previewWindow.document.write(`
            <html>
                <head>
                    <title>Document Preview - ${this.currentTemplate.name}</title>
                    <style>
                        body { font-family: 'Times New Roman', serif; line-height: 1.6; max-width: 800px; margin: 40px auto; padding: 20px; }
                        .placeholder { background-color: #dbeafe; color: #1e40af; padding: 2px 4px; border-radius: 4px; font-weight: 500; }
                    </style>
                </head>
                <body>
                    <pre>${completedContent}</pre>
                </body>
            </html>
        `);
    }
}

// Global Functions
function sendMessage() {
    automator.sendMessage();
}

function zoomIn() {
    automator.zoomIn();
}

function zoomOut() {
    automator.zoomOut();
}

function downloadDocument(format) {
    automator.downloadDocument(format);
}

function startOver() {
    automator.startOver();
}

function showFinalPreview() {
    automator.showFinalPreview();
}

function loadSampleTemplate(type) {
    automator.loadSampleTemplate(type);
}

// Initialize Application
let automator;
document.addEventListener('DOMContentLoaded', () => {
    automator = new LegalDocumentAutomator();
});