export interface LegalPolicySection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  note?: string;
}

export interface LegalPolicyPart {
  id: string;
  label: string;
  title: string;
  intro?: string;
  sections: LegalPolicySection[];
}

export interface LegalCrossLink {
  label: string;
  href: string;
  description: string;
}

export type LegalPolicySlug =
  | 'privacy-policy'
  | 'terms-and-conditions'
  | 'payment-policy'
  | 'refund-and-cancellation-policy'
  | 'service-delivery-policy';

export interface LegalPolicyData {
  slug: LegalPolicySlug;
  path: string;
  navLabel: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  summary: string;
  lastUpdated: string;
  effectiveDate: string;
  updateNotice: string;
  /** Single-part policies use sections; dual-division policies use parts. */
  sections?: LegalPolicySection[];
  parts?: LegalPolicyPart[];
  crossLinks: LegalCrossLink[];
  confirmationItems: string[];
}

/**
 * Actual implementation date used uniformly across all five policy pages.
 */
export const LEGAL_POLICY_LAST_UPDATED = 'December 28, 2026';
export const LEGAL_POLICY_EFFECTIVE_DATE = 'December 28, 2026';
export const LEGAL_POLICY_UPDATE_NOTICE =
  'Updates to this policy may be published directly on this website with a revised Last Updated date. Individual notification is not guaranteed unless a separate notification process is formally adopted and communicated.';

/**
 * Official verified business details only.
 * Do not add unconfirmed GST numbers, registration numbers, licences, bank details, or addresses.
 */
export const LEGAL_BUSINESS_INFO = {
  name: 'AS Creative Hub',
  positioning: 'AS Creative Hub – Digital Services & Professional Skill Development Academy',
  location: 'Kovilpatti, Tamil Nadu, India',
  email: 'ascreativehub88@gmail.com',
  emailHref: 'mailto:ascreativehub88@gmail.com',
  phone: '8072068427',
  phoneHref: 'tel:+918072068427',
  website: 'https://as-creative-hub.ai.studio/',
  divisions: ['Digital Services', 'Professional Courses & Skill Development'] as const,
  trainingMode: 'Online',
  classType: 'Live and Recorded',
} as const;

export const LEGAL_POLICY_LINKS: ReadonlyArray<{
  slug: LegalPolicySlug;
  label: string;
  href: string;
}> = [
  { slug: 'privacy-policy', label: 'Privacy Policy', href: '/privacy-policy' },
  { slug: 'terms-and-conditions', label: 'Terms & Conditions', href: '/terms-and-conditions' },
  { slug: 'payment-policy', label: 'Payment Policy', href: '/payment-policy' },
  {
    slug: 'refund-and-cancellation-policy',
    label: 'Refund & Cancellation Policy',
    href: '/refund-and-cancellation-policy',
  },
  {
    slug: 'service-delivery-policy',
    label: 'Service Delivery Policy',
    href: '/service-delivery-policy',
  },
];

export const PRIVACY_POLICY: LegalPolicyData = {
  slug: 'privacy-policy',
  path: '/privacy-policy',
  navLabel: 'Privacy Policy',
  title: 'Privacy Policy',
  seoTitle: 'AS Creative Hub | Privacy Policy',
  metaDescription:
    'Read how AS Creative Hub handles name, email address, and phone number submitted for Digital Services and online Professional Courses inquiries.',
  eyebrow: 'Legal & Policies · Privacy',
  summary:
    'This Privacy Policy explains how AS Creative Hub handles personal information shared directly by visitors, clients, and learners in connection with Digital Services and Professional Courses & Skill Development.',
  lastUpdated: LEGAL_POLICY_LAST_UPDATED,
  effectiveDate: LEGAL_POLICY_EFFECTIVE_DATE,
  updateNotice: LEGAL_POLICY_UPDATE_NOTICE,
  sections: [
    {
      id: 'introduction',
      number: '1',
      title: 'Introduction',
      paragraphs: [
        'AS Creative Hub ("we", "us", or "our") operates as AS Creative Hub – Digital Services & Professional Skill Development Academy, based in Kovilpatti, Tamil Nadu, India, with its official website at https://as-creative-hub.ai.studio/.',
        'We offer two core divisions: Digital Services and Professional Courses & Skill Development (delivered online via live and recorded classes). This Privacy Policy describes, in clear and transparent terms, how personal information voluntarily shared with us may be handled.',
        'We do not claim legal certification or government approval for this policy. Users should review this page alongside our Terms & Conditions to understand the general basis on which enquiries, projects, and online courses are coordinated.',
      ],
    },
    {
      id: 'information-we-collect',
      number: '2',
      title: 'Information We Collect',
      paragraphs: [
        'We only seek personal information that is relevant to responding to your enquiry, coordinating a Digital Services project, or assisting with Professional Courses & Skill Development registration and communication.',
        'This policy does not claim that we collect sensitive financial credentials, biometric identifiers, government ID numbers, or automated behavioural tracking data that has not been formally confirmed as part of our operational process.',
      ],
    },
    {
      id: 'personal-information-collected',
      number: '3',
      title: 'Personal Information Collected',
      paragraphs: [
        'When you voluntarily contact AS Creative Hub or submit an enquiry or registration request, the personal information collected is limited to:',
      ],
      bullets: ['Name', 'Email Address', 'Phone Number'],
      note: 'If any specific project or course registration requires additional details in the future (such as project briefs, reference files, or transaction reference numbers for payment verification), those details will be requested transparently before collection.',
    },
    {
      id: 'how-we-use-personal-information',
      number: '4',
      title: 'How We Use Personal Information',
      paragraphs: ['Where provided by you, your name, email address, and phone number may be used to:'],
      bullets: [
        'Respond to enquiries about Digital Services or Professional Courses & Skill Development.',
        'Communicate project scope, revision updates, delivery handovers, or agreed schedules.',
        'Share online course details, live or recorded class access instructions, and learner support updates.',
        'Verify payment communications or resolve billing, cancellation, or service-related questions.',
        'Maintain basic business records and respond to lawful obligations where applicable.',
      ],
    },
    {
      id: 'information-protection-and-security',
      number: '5',
      title: 'Information Protection and Security',
      paragraphs: [
        'We aim to handle personal information responsibly and restrict internal access to what is reasonably needed to respond to enquiries, deliver projects, or coordinate online classes.',
        'No website, email service, messaging platform, or electronic storage system can be guaranteed to be 100% secure. Accordingly, we do not claim absolute security or unsupported technical security certifications.',
        'Please avoid sending unnecessary sensitive personal information, banking passwords, OTPs, or payment card numbers through open enquiry forms or unverified channels.',
      ],
    },
    {
      id: 'information-sharing-and-disclosure',
      number: '6',
      title: 'Information Sharing and Disclosure',
      paragraphs: [
        'We do not sell your personal information. Personal information is shared only where there is an appropriate and lawful basis, such as:',
      ],
      bullets: [
        'With your consent or direct request to coordinate a project or course activity.',
        'With service providers strictly necessary to communicate or operate the website or requested service, subject to their applicable terms.',
        'Where disclosure is required to comply with applicable law, court order, or lawful government request in India.',
      ],
    },
    {
      id: 'data-retention',
      number: '7',
      title: 'Data Retention',
      paragraphs: [
        'Personal information is intended to be retained only for as long as reasonably necessary to fulfil the purpose for which it was shared—such as completing an enquiry, delivering a project, supporting an online course, or meeting applicable legal or record-keeping obligations.',
        'Exact retention durations may depend on the nature of the enquiry, project agreement, or course enrolment and are subject to operational confirmation by AS Creative Hub.',
      ],
      note: 'Operational detail requiring confirmation: exact retention schedule for closed project records, archived enquiries, and completed course records.',
    },
    {
      id: 'user-privacy-rights',
      number: '8',
      title: 'User Privacy Rights',
      paragraphs: [
        'In line with applicable Indian data protection principles—including the Digital Personal Data Protection Act, 2023 ("DPDP Act, 2023") and the phased commencement of the Digital Personal Data Protection Rules, 2025 (where core definitions and the Data Protection Board framework commenced on November 13, 2025, consent-manager provisions commenced on November 13, 2026, and full substantive Data Fiduciary compliance obligations are scheduled to take effect on May 13, 2027)—individuals may request information about, correction of, or deletion of personal information they have shared with us, subject to applicable legal exceptions.',
        'During the statutory transition period prior to May 13, 2027, applicable provisions of the Information Technology Act, 2000 and existing rules may continue to apply where relevant. We do not claim formal statutory certification or completed full compliance under future-commencing rules.',
        'To request access, correction, withdrawal of consent, or erasure of your personal information, please contact us using the official details listed at the end of this policy. We may request reasonable verification to confirm your identity before acting on a request.',
      ],
    },
    {
      id: 'third-party-services',
      number: '9',
      title: 'Third-Party Services, Where Applicable',
      paragraphs: [
        'Certain website links, communication tools, registration forms, or external portfolio links may direct you to third-party platforms governed by their own privacy policies and terms.',
        'AS Creative Hub does not control the privacy practices of independent third-party platforms. We encourage you to review the privacy notice of any external service before sharing personal information on that platform.',
        'This policy does not invent or claim third-party analytics, advertising pixels, or undisclosed data-sharing integrations.',
      ],
    },
    {
      id: 'childrens-privacy',
      number: '10',
      title: "Children's Privacy",
      paragraphs: [
        'Where an online learner or enquirer is under 18 years of age, involvement of a parent or lawful guardian is recommended before sharing personal information, registering for a course, or making a payment.',
        'Under the DPDP Act, 2023 and applicable DPDP Rules, 2025 (with full child-data compliance obligations scheduled to take effect on May 13, 2027), verifiable parental or guardian consent requirements apply where personal data of a child is processed. Operational age-verification and guardian-consent procedures should be confirmed before enrolling minors.',
      ],
      note: 'Requires confirmation: whether minors under 18 are eligible to enrol directly or require parent/guardian registration details.',
    },
    {
      id: 'policy-updates',
      number: '11',
      title: 'Policy Updates',
      paragraphs: [
        'AS Creative Hub may update this Privacy Policy periodically to reflect operational changes or updates in applicable Indian law.',
        LEGAL_POLICY_UPDATE_NOTICE,
      ],
    },
    {
      id: 'contact-information',
      number: '12',
      title: 'Contact Information',
      paragraphs: [
        'If you have questions, correction requests, consent-withdrawal requests, or concerns regarding your personal information, please contact AS Creative Hub:',
      ],
      bullets: [
        `Business Name: ${LEGAL_BUSINESS_INFO.name}`,
        `Location: ${LEGAL_BUSINESS_INFO.location}`,
        `Official Email: ${LEGAL_BUSINESS_INFO.email}`,
        `Contact Number: ${LEGAL_BUSINESS_INFO.phone}`,
        `Website: ${LEGAL_BUSINESS_INFO.website}`,
      ],
    },
  ],
  crossLinks: [
    {
      label: 'Terms & Conditions',
      href: '/terms-and-conditions',
      description: 'Review general terms governing Digital Services projects and Professional Courses.',
    },
    {
      label: 'Payment Policy',
      href: '/payment-policy',
      description: 'Understand accepted payment methods and verification details.',
    },
  ],
  confirmationItems: [
    'Confirm exact retention timelines for completed enquiries, project files, and student records.',
    'Confirm formal grievance-officer contact details and response workflow prior to May 13, 2027 DPDP Rules full commencement.',
    'Confirm whether learners under 18 are enrolled only through a parent or lawful guardian.',
    'Confirm any specific third-party forms, hosting, or communication platforms disclosed in internal records.',
  ],
};

export const TERMS_AND_CONDITIONS: LegalPolicyData = {
  slug: 'terms-and-conditions',
  path: '/terms-and-conditions',
  navLabel: 'Terms & Conditions',
  title: 'Terms & Conditions',
  seoTitle: 'AS Creative Hub | Terms & Conditions',
  metaDescription:
    'Terms & Conditions for AS Creative Hub Digital Services (scope, two free revisions, source files) and Professional Courses (online live and recorded classes).',
  eyebrow: 'Legal & Policies · Terms',
  summary:
    'These Terms & Conditions set out fair and transparent expectations for both divisions of AS Creative Hub: Digital Services and Professional Courses & Skill Development.',
  lastUpdated: LEGAL_POLICY_LAST_UPDATED,
  effectiveDate: LEGAL_POLICY_EFFECTIVE_DATE,
  updateNotice: LEGAL_POLICY_UPDATE_NOTICE,
  parts: [
    {
      id: 'digital-services',
      label: 'Part A',
      title: 'A. Digital Services',
      intro:
        'Applicable to creative, design, web, media, AI, and business digital services coordinated with AS Creative Hub. Specific deliverables and commercial arrangements are confirmed in writing for each project.',
      sections: [
        {
          id: 'ds-introduction-and-scope',
          number: '1',
          title: 'Introduction and Scope',
          paragraphs: [
            'By engaging AS Creative Hub for Digital Services, you agree to communicate project goals honestly and to confirm project scope, deliverables, and payment terms before work begins.',
            'These terms are intended to operate fairly alongside applicable Indian contract and consumer laws, including the Indian Contract Act, 1872 and, where applicable, the Consumer Protection Act, 2019.',
          ],
        },
        {
          id: 'ds-requirements-and-confirmation',
          number: '2',
          title: 'Project Requirements and Confirmation',
          paragraphs: [
            'Work begins only after the essential project requirements—such as content text, reference images, dimensions, target platform, and intended deliverables—have been shared and mutually confirmed.',
            'AS Creative Hub relies on the accuracy and completeness of the brief provided by the customer.',
          ],
        },
        {
          id: 'ds-scope-and-deliverables',
          number: '3',
          title: 'Project Scope and Deliverables',
          paragraphs: [
            'Each project is divided clearly into three categories to avoid confusion:',
          ],
          bullets: [
            'Agreed Deliverables: The specific designs, pages, edits, formats, and quantities explicitly confirmed before project commencement.',
            'Additional Requests: New items, extra formats, or supplementary work requested outside the confirmed deliverable list.',
            'Changes to Original Project Scope: Material modifications to the agreed concept, structure, dimensions, or direction after confirmation or work-in-progress approval.',
          ],
          note: 'Additional requests and changes to the original project scope are not automatically included in the agreed project price and require separate confirmation before work proceeds.',
        },
        {
          id: 'ds-payment-agreements',
          number: '4',
          title: 'Payment Agreements',
          paragraphs: [
            'Applicable project fees, advance payments, and milestone payments (where used) will be communicated and agreed upon before work starts.',
            'Please refer to our Payment Policy for accepted payment methods and verification details.',
          ],
        },
        {
          id: 'ds-project-timelines',
          number: '5',
          title: 'Project Timelines',
          paragraphs: [
            'Estimated timelines depend on project complexity, timely receipt of customer inputs, and prompt feedback during review stages.',
            'Delays in providing required materials, approvals, or revision notes may extend the estimated delivery timeline accordingly.',
          ],
        },
        {
          id: 'ds-revisions',
          number: '6',
          title: 'Revisions',
          paragraphs: ['AS Creative Hub applies the following revision terms to Digital Services projects:'],
          bullets: [
            'Two (2) free revisions are included per project within the agreed scope.',
            'Additional revisions beyond the two included rounds may involve extra charges.',
            'Any additional revision charges must be clearly communicated and agreed upon in advance before additional work is carried out.',
          ],
          note: 'A revision refines the agreed concept within the confirmed scope. Requests for a wholly new concept or unrelated deliverable are treated as a change in scope.',
        },
        {
          id: 'ds-source-file-delivery',
          number: '7',
          title: 'Source File Delivery',
          paragraphs: [
            'Source files (editable working files) are provided only where explicitly included in the agreed project agreement.',
            'Not every project automatically includes editable source files unless confirmed before project commencement.',
          ],
        },
        {
          id: 'ds-customer-responsibilities',
          number: '8',
          title: 'Customer Responsibilities',
          paragraphs: ['Customers are responsible for:'],
          bullets: [
            'Providing accurate text, spelling, prices, brand details, and legally usable images or assets.',
            'Confirming that materials submitted to AS Creative Hub do not infringe third-party rights.',
            'Reviewing drafts carefully for factual errors, typos, and layout accuracy before giving final approval.',
          ],
        },
        {
          id: 'ds-intellectual-property',
          number: '9',
          title: 'Intellectual Property and Usage Rights',
          paragraphs: [
            'Usage rights and ownership terms for final delivered work are governed by the applicable project agreement and subject to full settlement of agreed payments.',
            'AS Creative Hub retains ownership of underlying tools, reusable workflows, rejected concepts, and preliminary drafts unless expressly agreed otherwise in writing, subject to applicable Indian intellectual property laws (including the Copyright Act, 1957).',
          ],
        },
        {
          id: 'ds-third-party-assets',
          number: '10',
          title: 'Third-Party Assets and Licensing, Where Applicable',
          paragraphs: [
            'Where a project incorporates licensed fonts, stock photos, audio tracks, plugins, or third-party assets, the customer may be required to comply with the respective third-party licence terms or obtain a separate licence where applicable.',
            'AS Creative Hub does not guarantee ownership of independent third-party materials.',
          ],
        },
        {
          id: 'ds-project-cancellation',
          number: '11',
          title: 'Project Cancellation',
          paragraphs: [
            'Either party may request project cancellation by communicating clearly via official contact channels.',
            'Cancellation considerations and any applicable refund assessment are handled in accordance with our Refund & Cancellation Policy and the agreed project terms.',
          ],
        },
        {
          id: 'ds-disputes-and-communication',
          number: '12',
          title: 'Disputes and Communication',
          paragraphs: [
            'We encourage resolving any concern promptly through respectful, written communication via ascreativehub88@gmail.com or 8072068427.',
            'Nothing in these terms limits any mandatory rights available to consumers or businesses under applicable Indian law.',
          ],
        },
      ],
    },
    {
      id: 'professional-courses',
      label: 'Part B',
      title: 'B. Professional Courses & Skill Development',
      intro:
        'Applicable to online learning programmes offered by AS Creative Hub through live and recorded classes. Course-specific conditions must be communicated clearly before admission.',
      sections: [
        {
          id: 'pc-registration-and-admission',
          number: '1',
          title: 'Course Registration and Admission',
          paragraphs: [
            'Course registration and admission details—including the selected course topic, applicable fee, training mode (Online), class type (Live and Recorded), and any course-specific conditions—must be communicated before enrolment is finalised.',
            'Submitting an enquiry alone does not constitute confirmed admission.',
          ],
        },
        {
          id: 'pc-fees-and-payment',
          number: '2',
          title: 'Course Fees and Payment',
          paragraphs: [
            'Applicable course fees and payment arrangements are shared before payment is made. Accepted payment methods and verification details are set out in our Payment Policy.',
          ],
        },
        {
          id: 'pc-live-and-recorded-classes',
          number: '3',
          title: 'Live and Recorded Classes',
          paragraphs: [
            'Courses are delivered online through live and recorded classes as confirmed for the relevant course or batch.',
            'AS Creative Hub does not invent or guarantee fixed platform features beyond what is confirmed for a specific course at enrolment.',
          ],
        },
        {
          id: 'pc-student-responsibilities',
          number: '4',
          title: 'Student Responsibilities',
          paragraphs: ['Learners are expected to:'],
          bullets: [
            'Provide accurate contact details during registration.',
            'Maintain respectful conduct during live sessions and learner communications.',
            'Arrange their own internet connectivity and compatible device to access online classes.',
            'Review course instructions, schedules, and shared prerequisites prior to joining.',
          ],
        },
        {
          id: 'pc-learning-materials',
          number: '5',
          title: 'Learning Materials and Usage Restrictions',
          paragraphs: [
            'Recorded classes, slides, worksheets, notes, and course materials shared during training are intended solely for personal learning by the enrolled student.',
            'Redistribution, resale, public uploading, or unauthorised sharing of course recordings or materials without prior written permission from AS Creative Hub is not permitted.',
          ],
        },
        {
          id: 'pc-class-schedules-and-access',
          number: '6',
          title: 'Class Schedules and Access',
          paragraphs: [
            'Class schedules, access instructions, and any applicable recording access period must be communicated prior to or upon confirmed enrolment.',
            'We do not publish a single blanket access duration across all courses because access arrangements may vary by course batch.',
          ],
          note: 'Requires confirmation: specific recording access duration and rescheduling notice window for live sessions.',
        },
        {
          id: 'pc-course-participation',
          number: '7',
          title: 'Course Participation',
          paragraphs: [
            'Active participation helps learners gain practical benefit from training. We do not impose undisclosed attendance penalties or invented examination rules; any course-specific participation expectations will be communicated prior to admission.',
          ],
        },
        {
          id: 'pc-certificate-eligibility',
          number: '8',
          title: 'Certificate Eligibility',
          paragraphs: [
            'Where a course includes a completion certificate, the applicable eligibility criteria must be communicated clearly before admission.',
            'AS Creative Hub does not guarantee issuance of a certificate without meeting the applicable communicated eligibility criteria.',
          ],
        },
        {
          id: 'pc-course-cancellation',
          number: '9',
          title: 'Course Cancellation',
          paragraphs: [
            'Course cancellation requests must be submitted through official communication channels. Cancellation terms and considerations are explained in our Refund & Cancellation Policy.',
          ],
        },
        {
          id: 'pc-refund-terms',
          number: '10',
          title: 'Refund Terms',
          paragraphs: [
            'Applicable refund and cancellation terms must be communicated and agreed upon before payment or admission. We do not impose undisclosed blanket non-refundable clauses or promise automatic refunds. See our Refund & Cancellation Policy for full details.',
          ],
        },
        {
          id: 'pc-outcome-disclaimer',
          number: '11',
          title: 'Learning and Career Outcome Disclaimer',
          paragraphs: [
            'AS Creative Hub focuses on practical skill development and structured learning. Learning outcomes depend on individual effort, practice, prior experience, and market conditions.',
            'We do not guarantee employment, job placements, freelance clients, fixed income, earnings, or specific career outcomes.',
          ],
        },
      ],
    },
  ],
  crossLinks: [
    {
      label: 'Payment Policy',
      href: '/payment-policy',
      description: 'View accepted payment methods, advance payments, and verification steps.',
    },
    {
      label: 'Refund & Cancellation Policy',
      href: '/refund-and-cancellation-policy',
      description: 'Understand fair cancellation and refund considerations for services and courses.',
    },
    {
      label: 'Service Delivery Policy',
      href: '/service-delivery-policy',
      description: 'Review deliverable formats (PNG, JPG, PDF), revisions, and online class delivery.',
    },
  ],
  confirmationItems: [
    'Confirm governing jurisdiction/venue wording with a qualified Indian advocate before formal commercial contracts.',
    'Confirm course-specific eligibility, certificate criteria, and batch rescheduling rules before opening each batch.',
    'Confirm standard IP handover wording for projects with and without source file agreements.',
  ],
};

export const PAYMENT_POLICY: LegalPolicyData = {
  slug: 'payment-policy',
  path: '/payment-policy',
  navLabel: 'Payment Policy',
  title: 'Payment Policy',
  seoTitle: 'AS Creative Hub | Payment Policy',
  metaDescription:
    'Payment Policy for AS Creative Hub covering UPI, Google Pay, PhonePe, Bank Transfer, transaction references, project milestones, and course fee schedules.',
  eyebrow: 'Legal & Policies · Payments',
  summary:
    'This Payment Policy explains accepted payment methods, verification steps, and how Digital Services project payments differ from Professional Courses fee payments at AS Creative Hub.',
  lastUpdated: LEGAL_POLICY_LAST_UPDATED,
  effectiveDate: LEGAL_POLICY_EFFECTIVE_DATE,
  updateNotice: LEGAL_POLICY_UPDATE_NOTICE,
  sections: [
    {
      id: 'introduction',
      number: '1',
      title: 'Introduction',
      paragraphs: [
        'All applicable fees, payment amounts, and payment arrangements for Digital Services projects and Professional Courses & Skill Development are communicated and agreed upon before payment is requested.',
        'AS Creative Hub does not publish bank account numbers, UPI IDs, or open payment links on this policy page. Verified payment instructions are shared directly through official AS Creative Hub communication channels when confirming a project or course enrolment.',
      ],
    },
    {
      id: 'accepted-payment-methods',
      number: '2',
      title: 'Accepted Payment Methods',
      paragraphs: ['AS Creative Hub accepts the following confirmed payment methods:'],
      bullets: ['UPI', 'Google Pay', 'PhonePe', 'Bank Transfer'],
      note: 'Do not transfer funds to any account or UPI ID that has not been directly confirmed through official AS Creative Hub contact channels (ascreativehub88@gmail.com or 8072068427).',
    },
    {
      id: 'payment-verification',
      number: '3',
      title: 'Payment Verification',
      paragraphs: [
        'Because payments may be sent via UPI, Google Pay, PhonePe, or Bank Transfer, manual verification may be required before a project starts or course admission is confirmed.',
        'We do not promise immediate or automated payment verification.',
      ],
    },
    {
      id: 'transaction-reference-number',
      number: '4',
      title: 'Transaction Reference Number',
      paragraphs: [
        'After making a payment, you may be asked to share the transaction reference number (such as the UTR or UPI reference ID) along with your name and payment purpose (service project or course name) so the transfer can be accurately matched.',
      ],
    },
    {
      id: 'payment-screenshot-submission',
      number: '5',
      title: 'Payment Screenshot Submission, Where Required',
      paragraphs: [
        'Where required for verification, a clear screenshot or confirmation copy showing the transaction reference, amount, date, and status may be requested through official communication channels.',
        'Please avoid sharing full bank statements, account passwords, card details, or OTPs.',
      ],
    },
    {
      id: 'payment-receipts',
      number: '6',
      title: 'Payment Receipts, Where Applicable',
      paragraphs: [
        'Where applicable, confirmation or a payment receipt may be provided once the transaction has been verified.',
        'We do not claim instant automated receipt issuance or GST tax-invoice status unless formally confirmed for the transaction.',
      ],
      note: 'Requires confirmation: exact receipt format and applicable tax invoicing requirements.',
    },
    {
      id: 'advance-payments',
      number: '7',
      title: 'Advance Payments',
      paragraphs: [
        'Where an advance payment applies to reserve scheduling or initiate a project or course enrolment, the exact amount and purpose will be communicated and agreed upon before payment.',
        'No fixed blanket advance percentage is imposed across all engagements in this policy.',
      ],
    },
    {
      id: 'digital-service-project-payments',
      number: '8',
      title: 'Digital Service Project Payments',
      paragraphs: [
        'Digital Services payments relate to agreed creative, web, editing, branding, AI, or design deliverables described in the confirmed project brief.',
        'Additional requests, extra revisions beyond the two free revisions per project, or changes to the original project scope are quoted separately and require advance agreement before being billed.',
      ],
    },
    {
      id: 'project-milestone-payments',
      number: '9',
      title: 'Project Milestone Payments',
      paragraphs: [
        'For multi-stage or larger Digital Services projects, payments may be structured into milestones tied to mutually agreed project stages (for example, initiation, draft review, or final handover).',
        'Specific milestone amounts and stages are agreed upon in advance for each applicable project.',
      ],
    },
    {
      id: 'professional-course-fee-schedules',
      number: '10',
      title: 'Professional Course Fee Schedules',
      paragraphs: [
        'Professional Courses fee payments are separate from Digital Services project payments. Course fee amounts and any applicable payment schedule must be communicated and agreed upon prior to admission.',
        'We do not introduce undisclosed course fees, late penalties, or unconfirmed payment deadlines.',
      ],
    },
    {
      id: 'pending-payments',
      number: '11',
      title: 'Pending Payments',
      paragraphs: [
        'Where an agreed balance or milestone payment remains pending, AS Creative Hub may coordinate with the customer or learner to clarify status before releasing final deliverables, optional source files (if agreed), or further scheduled access.',
        'We do not invent penalty fees or interest charges in this policy. Any specific payment timeline must be communicated and agreed upon before engagement.',
      ],
    },
    {
      id: 'payment-confirmation',
      number: '12',
      title: 'Payment Confirmation',
      paragraphs: [
        'A payment is treated as confirmed only once funds are verified as received by AS Creative Hub—not solely upon screenshot submission.',
      ],
    },
    {
      id: 'payment-related-enquiries',
      number: '13',
      title: 'Payment-Related Enquiries',
      paragraphs: [
        'If a transfer is delayed, duplicated, failed, or shows a mismatch, please reach out promptly with the transaction reference number so we can review and assist you transparently.',
        'For refund or cancellation considerations after payment, please review our Refund & Cancellation Policy.',
      ],
    },
    {
      id: 'contact-information',
      number: '14',
      title: 'Contact Information',
      paragraphs: ['For verified payment instructions or payment enquiries, contact AS Creative Hub:'],
      bullets: [
        `Business Name: ${LEGAL_BUSINESS_INFO.name}`,
        `Location: ${LEGAL_BUSINESS_INFO.location}`,
        `Official Email: ${LEGAL_BUSINESS_INFO.email}`,
        `Contact Number: ${LEGAL_BUSINESS_INFO.phone}`,
        `Website: ${LEGAL_BUSINESS_INFO.website}`,
      ],
    },
  ],
  crossLinks: [
    {
      label: 'Refund & Cancellation Policy',
      href: '/refund-and-cancellation-policy',
      description: 'Review how cancellations and refund requests are assessed after payment.',
    },
    {
      label: 'Terms & Conditions',
      href: '/terms-and-conditions',
      description: 'Read agreed project scope, revision charges, and course admission terms.',
    },
  ],
  confirmationItems: [
    'Confirm official payment verification turnaround window before quoting a timeline publicly.',
    'Confirm whether GST applies to Digital Services or courses and update receipt/invoice wording accordingly.',
    'Confirm standard advance/milestone structure (if any) per service or course category.',
  ],
};

export const REFUND_AND_CANCELLATION_POLICY: LegalPolicyData = {
  slug: 'refund-and-cancellation-policy',
  path: '/refund-and-cancellation-policy',
  navLabel: 'Refund & Cancellation Policy',
  title: 'Refund & Cancellation Policy',
  seoTitle: 'AS Creative Hub | Refund & Cancellation Policy',
  metaDescription:
    'Transparent Refund & Cancellation Policy for AS Creative Hub Digital Services projects and Professional Courses, aligned with fair pre-agreed terms.',
  eyebrow: 'Legal & Policies · Refunds',
  summary:
    'AS Creative Hub handles cancellation and refund requests transparently and fairly across both Digital Services and Professional Courses, based on agreed terms communicated before payment or admission.',
  lastUpdated: LEGAL_POLICY_LAST_UPDATED,
  effectiveDate: LEGAL_POLICY_EFFECTIVE_DATE,
  updateNotice: LEGAL_POLICY_UPDATE_NOTICE,
  parts: [
    {
      id: 'digital-services',
      label: 'Part A',
      title: 'A. Digital Services',
      intro:
        'We do not promise automatic refunds and we do not impose blanket non-refundable conditions. Every request is reviewed fairly based on the project agreement, work completed, and payments made.',
      sections: [
        {
          id: 'ds-cancellation-requests',
          number: '1',
          title: 'Project Cancellation Requests',
          paragraphs: [
            'To cancel a Digital Services project, please send a clear written request via our official email (ascreativehub88@gmail.com) or phone/contact channel (8072068427) mentioning your name and project details.',
          ],
        },
        {
          id: 'ds-before-commencement',
          number: '2',
          title: 'Cancellation Before Project Commencement',
          paragraphs: [
            'If a cancellation request is received before work has commenced, any applicable refund consideration will be reviewed based on the agreed project terms and whether any preliminary scheduling, third-party purchase, or preparation cost has already been incurred with your agreement.',
          ],
        },
        {
          id: 'ds-after-commencement',
          number: '3',
          title: 'Cancellation After Project Commencement',
          paragraphs: [
            'If work has already commenced, refund considerations will be evaluated fairly taking into account the portion of work completed, resources committed, and terms agreed before starting.',
          ],
        },
        {
          id: 'ds-work-already-completed',
          number: '4',
          title: 'Work Already Completed',
          paragraphs: [
            'Work already completed, delivered, or approved in accordance with the agreed project scope will generally be accounted for when assessing any remaining balance or refund amount.',
          ],
        },
        {
          id: 'ds-ongoing-projects',
          number: '5',
          title: 'Ongoing Projects',
          paragraphs: [
            'For ongoing or multi-milestone projects, cancellation pauses further stages upon written acknowledgement. Completed stages and in-progress effort are reviewed transparently against payments received.',
          ],
        },
        {
          id: 'ds-advance-payments',
          number: '6',
          title: 'Advance Payments',
          paragraphs: [
            'Treatment of any advance payment depends on the terms agreed before payment, whether project work has started, and work completed up to the cancellation request. We do not apply undisclosed blanket non-refundable rules.',
          ],
        },
        {
          id: 'ds-refund-considerations',
          number: '7',
          title: 'Project-Specific Refund Considerations',
          paragraphs: ['Any refund consideration for Digital Services may depend on:'],
          bullets: [
            'The specific project agreement communicated before commencement.',
            'Work already completed.',
            'Current project progress.',
            'Payments already made.',
            'Applicable agreed cancellation terms.',
          ],
        },
        {
          id: 'ds-agreed-terms',
          number: '8',
          title: 'Agreed Payment and Cancellation Terms',
          paragraphs: [
            'Where special cancellation terms apply to a particular project (such as custom third-party asset purchases or urgent turnarounds), those terms must be communicated and agreed upon before payment.',
            'For details on how payments and milestones work, please review our Payment Policy.',
          ],
        },
        {
          id: 'ds-dispute-resolution',
          number: '9',
          title: 'Dispute Resolution',
          paragraphs: [
            'If you disagree with a cancellation or refund assessment, please reply in writing with relevant project notes or payment references so we can review the concern in good faith. Nothing in this policy restricts mandatory consumer rights under applicable Indian law, including the Consumer Protection Act, 2019 where applicable.',
          ],
        },
        {
          id: 'ds-contact',
          number: '10',
          title: 'Communication and Contact',
          paragraphs: ['For Digital Services cancellation or refund enquiries:'],
          bullets: [
            `Official Email: ${LEGAL_BUSINESS_INFO.email}`,
            `Contact Number: ${LEGAL_BUSINESS_INFO.phone}`,
            `Location: ${LEGAL_BUSINESS_INFO.location}`,
          ],
        },
      ],
    },
    {
      id: 'professional-courses',
      label: 'Part B',
      title: 'B. Professional Courses & Skill Development',
      intro:
        'Applicable refund and cancellation terms for online courses must be communicated and agreed upon before payment or admission. We do not promise automatic refunds or impose blanket non-refundable conditions.',
      sections: [
        {
          id: 'pc-cancellation-requests',
          number: '1',
          title: 'Course Cancellation Requests',
          paragraphs: [
            'Learners may request cancellation of an online course enrolment by contacting AS Creative Hub through official channels with their name, registered email address or phone number, and course name.',
          ],
        },
        {
          id: 'pc-before-commencement',
          number: '2',
          title: 'Cancellation Before Course Commencement',
          paragraphs: [
            'Cancellation requests submitted before course classes or learning access begin are assessed based on the agreed enrolment terms communicated prior to payment.',
          ],
        },
        {
          id: 'pc-after-commencement',
          number: '3',
          title: 'Cancellation After Course Commencement',
          paragraphs: [
            'Once a course has commenced, any refund consideration depends on the course-specific terms agreed before admission, the extent of live or recorded class access provided, and any learning materials already shared.',
          ],
        },
        {
          id: 'pc-access-and-participation',
          number: '4',
          title: 'Course Access and Participation',
          paragraphs: [
            'Whether live sessions were attended, recorded classes were accessed, or downloadable learning materials were delivered may be considered as part of a fair review. Missing a live class does not by itself guarantee an automatic refund.',
          ],
        },
        {
          id: 'pc-refund-considerations',
          number: '5',
          title: 'Applicable Refund Considerations',
          paragraphs: [
            'We do not publish arbitrary refund deadlines or unconfirmed processing periods. Where a refund is agreed, the applicable refund method and timeline will be communicated clearly in writing.',
            'Where a payment failed, was duplicated, or was sent in error, please share the transaction reference number so we can verify and coordinate resolution.',
          ],
        },
        {
          id: 'pc-agreed-terms',
          number: '6',
          title: 'Course-Specific Agreed Terms',
          paragraphs: [
            'Each course batch may carry specific cancellation or transfer options communicated before payment or admission. Such terms must always be transparent and consistent with our Terms & Conditions and Payment Policy.',
          ],
        },
        {
          id: 'pc-request-procedure',
          number: '7',
          title: 'Refund Request Procedure',
          paragraphs: ['To submit a refund consideration request, please include:'],
          bullets: [
            'Full name and registered email address or phone number.',
            'Course name (or Digital Services project reference).',
            'Transaction reference number (where payment was completed).',
            'Clear reason for the cancellation or refund request.',
          ],
          note: 'Requests are reviewed manually. Please allow reasonable communication time—no specific SLA or automatic approval timeframe is implied by this policy.',
        },
        {
          id: 'pc-contact',
          number: '8',
          title: 'Communication and Contact',
          paragraphs: ['For Professional Courses cancellation or refund enquiries:'],
          bullets: [
            `Official Email: ${LEGAL_BUSINESS_INFO.email}`,
            `Contact Number: ${LEGAL_BUSINESS_INFO.phone}`,
            `Location: ${LEGAL_BUSINESS_INFO.location}`,
          ],
        },
      ],
    },
  ],
  crossLinks: [
    {
      label: 'Payment Policy',
      href: '/payment-policy',
      description: 'Review accepted payment methods, advance payments, and payment verification.',
    },
    {
      label: 'Terms & Conditions',
      href: '/terms-and-conditions',
      description: 'Read Digital Services scope and Professional Courses enrolment terms.',
    },
  ],
  confirmationItems: [
    'Confirm specific cancellation cut-off windows or batch-transfer options (if offered) before admission.',
    'Confirm typical bank/UPI refund processing timeframe once a refund is approved.',
    'Confirm refund rules when a batch is postponed or cancelled by AS Creative Hub.',
  ],
};

export const SERVICE_DELIVERY_POLICY: LegalPolicyData = {
  slug: 'service-delivery-policy',
  path: '/service-delivery-policy',
  navLabel: 'Service Delivery Policy',
  title: 'Service Delivery Policy',
  seoTitle: 'AS Creative Hub | Service Delivery Policy',
  metaDescription:
    'Service Delivery Policy for AS Creative Hub covering PNG, JPG, and PDF deliverables, two free revisions, and online live and recorded course delivery.',
  eyebrow: 'Legal & Policies · Delivery',
  summary:
    'This Service Delivery Policy explains how deliverables are handed over for Digital Services projects and how online live and recorded classes are delivered for Professional Courses & Skill Development.',
  lastUpdated: LEGAL_POLICY_LAST_UPDATED,
  effectiveDate: LEGAL_POLICY_EFFECTIVE_DATE,
  updateNotice: LEGAL_POLICY_UPDATE_NOTICE,
  parts: [
    {
      id: 'digital-services-delivery',
      label: 'Part A',
      title: 'A. Digital Services Delivery',
      intro:
        'Delivery expectations for graphic design, branding, social media, web, editing, AI, and business digital services are confirmed per project before commencement.',
      sections: [
        {
          id: 'dsd-project-confirmation',
          number: '1',
          title: 'Project Confirmation',
          paragraphs: [
            'Project delivery planning begins once the agreed requirements, deliverables, file formats, revision terms, and applicable payment arrangement have been confirmed.',
          ],
        },
        {
          id: 'dsd-project-requirements',
          number: '2',
          title: 'Project Requirements',
          paragraphs: [
            'Timely delivery relies on receiving complete and accurate content, brand assets, copy, and feedback from the customer.',
          ],
        },
        {
          id: 'dsd-delivery-timelines',
          number: '3',
          title: 'Delivery Timelines',
          paragraphs: [
            'Estimated delivery timelines are shared per project based on complexity and current workload. We do not guarantee fixed universal delivery dates that have not been explicitly confirmed for your project.',
          ],
        },
        {
          id: 'dsd-customer-updates',
          number: '4',
          title: 'Customer Updates',
          paragraphs: [
            'Customers receive progress updates through the mutually agreed official communication channel (such as email or contact number) at key draft and review stages.',
          ],
        },
        {
          id: 'dsd-progress-communication',
          number: '5',
          title: 'Project Progress Communication',
          paragraphs: [
            'We aim to communicate clearly if additional inputs are required, if a requested change impacts the original scope, or if an estimated schedule needs adjustment.',
          ],
        },
        {
          id: 'dsd-final-deliverables',
          number: '6',
          title: 'Final Deliverables',
          paragraphs: [
            'Final deliverables are provided digitally according to the agreed project scope once final approval and applicable agreed payments are completed.',
          ],
        },
        {
          id: 'dsd-accepted-file-formats',
          number: '7',
          title: 'Accepted File Formats',
          paragraphs: [
            'Standard final digital deliverables are provided in the following formats, as applicable to the project:',
          ],
          bullets: ['PNG', 'JPG', 'PDF'],
          note: 'Any specialised or additional output format outside PNG, JPG, or PDF should be confirmed during project scoping.',
        },
        {
          id: 'dsd-revisions',
          number: '8',
          title: 'Revisions',
          paragraphs: ['Consistent with our Terms & Conditions:'],
          bullets: [
            'Two (2) agreed free revisions are included per project within the confirmed scope.',
            'Additional revisions beyond the two included rounds may be chargeable.',
            'Any applicable additional charges must be communicated and agreed upon in advance before revision work begins.',
          ],
        },
        {
          id: 'dsd-source-file-delivery',
          number: '9',
          title: 'Source File Delivery',
          paragraphs: [
            'Editable source files are delivered only where included in the agreed project agreement. Not every project includes source files automatically.',
          ],
        },
        {
          id: 'dsd-final-handover',
          number: '10',
          title: 'Final Delivery and Handover',
          paragraphs: [
            'Once final files are sent through the agreed digital channel, please download and store backup copies promptly.',
          ],
          note: 'Requires confirmation: how long AS Creative Hub keeps archived backup copies of final deliverables after handover.',
        },
        {
          id: 'dsd-technical-issues',
          number: '11',
          title: 'Technical or File-Related Issues',
          paragraphs: [
            'If a delivered file fails to open, appears corrupted, or does not match the agreed PNG, JPG, or PDF specification, please report the issue through official channels so we can inspect and assist with a corrected export.',
          ],
        },
        {
          id: 'dsd-customer-responsibilities',
          number: '12',
          title: 'Customer Responsibilities',
          paragraphs: ['Customers are responsible for:'],
          bullets: [
            'Verifying spelling, dates, contact details, and visual accuracy during draft review.',
            'Ensuring they have compatible software/devices to open standard PNG, JPG, or PDF files.',
            'Maintaining backups of delivered files after handover.',
          ],
        },
      ],
    },
    {
      id: 'professional-courses-delivery',
      label: 'Part B',
      title: 'B. Professional Courses Delivery',
      intro:
        'Applicable to online learning delivered through live and recorded classes under AS Creative Hub – Professional Courses & Skill Development.',
      sections: [
        {
          id: 'pcd-online-course-delivery',
          number: '1',
          title: 'Online Course Delivery',
          paragraphs: [
            'All AS Creative Hub Professional Courses & Skill Development programmes listed under this policy are delivered in Online mode through live and recorded classes.',
          ],
        },
        {
          id: 'pcd-live-classes',
          number: '2',
          title: 'Live Classes',
          paragraphs: [
            'Live online sessions are conducted according to the batch schedule communicated to enrolled learners prior to commencement.',
          ],
        },
        {
          id: 'pcd-recorded-classes',
          number: '3',
          title: 'Recorded Classes',
          paragraphs: [
            'Recorded classes are provided as applicable to the enrolled course to support review and self-paced practice. We do not invent or guarantee uniform recording access durations across all courses.',
          ],
          note: 'Requires confirmation: exact recording access duration and whether recordings are downloadable or stream-only.',
        },
        {
          id: 'pcd-course-access-information',
          number: '4',
          title: 'Course Access Information',
          paragraphs: [
            'Access details for live sessions or recorded classes are shared with enrolled learners through confirmed official communication channels after enrolment and applicable payment verification are completed.',
          ],
        },
        {
          id: 'pcd-class-schedules',
          number: '5',
          title: 'Class Schedules',
          paragraphs: [
            'Session timings and any schedule adjustments are shared with enrolled learners through official course communication channels.',
          ],
        },
        {
          id: 'pcd-learning-material-delivery',
          number: '6',
          title: 'Learning Material Delivery',
          paragraphs: [
            'Where a course includes supplementary notes, slides, guides, or practice materials, those materials are shared digitally as communicated for the respective course.',
          ],
        },
        {
          id: 'pcd-student-participation',
          number: '7',
          title: 'Student Participation',
          paragraphs: [
            'Students are encouraged to attend scheduled live classes, review recordings, and complete practical exercises. Specific participation criteria (where linked to completion certificates) must be communicated before admission.',
          ],
        },
        {
          id: 'pcd-technical-issues',
          number: '8',
          title: 'Technical Issues',
          paragraphs: [
            'Learners are responsible for their own device, browser, audio, and internet connection. Where an access link or shared learning material experiences a technical issue on our side, learners should report it so we can work to restore access.',
          ],
        },
        {
          id: 'pcd-support-and-reporting',
          number: '9',
          title: 'Support and Issue Reporting',
          paragraphs: [
            'Course delivery questions or access issues can be reported via ascreativehub88@gmail.com or 8072068427.',
            'We do not promise 24/7 support or specific guaranteed response times.',
          ],
        },
        {
          id: 'pcd-course-communication',
          number: '10',
          title: 'Course Communication',
          paragraphs: [
            'Important updates regarding online classes, recordings, schedules, or materials are shared via official AS Creative Hub communication channels confirmed during admission.',
          ],
        },
      ],
    },
  ],
  crossLinks: [
    {
      label: 'Terms & Conditions',
      href: '/terms-and-conditions',
      description: 'Review agreed project scope, revisions, IP rights, and course conditions.',
    },
    {
      label: 'Refund & Cancellation Policy',
      href: '/refund-and-cancellation-policy',
      description: 'Check cancellation and refund considerations if plans change.',
    },
  ],
  confirmationItems: [
    'Confirm official delivery channel(s) used for final Digital Services files (e.g., email, cloud link).',
    'Confirm backup retention duration for completed client deliverables.',
    'Confirm exact recording access duration and course communication platform for live/recorded batches.',
  ],
};

export const ALL_LEGAL_POLICIES: ReadonlyArray<LegalPolicyData> = [
  PRIVACY_POLICY,
  TERMS_AND_CONDITIONS,
  PAYMENT_POLICY,
  REFUND_AND_CANCELLATION_POLICY,
  SERVICE_DELIVERY_POLICY,
];

export function getLegalPolicyBySlug(slug: LegalPolicySlug): LegalPolicyData {
  const match = ALL_LEGAL_POLICIES.find((p) => p.slug === slug);
  return match ?? PRIVACY_POLICY;
}
