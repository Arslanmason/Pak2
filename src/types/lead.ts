export type LeadStatus = 
  | 'NEW'
  | 'UNDER REVIEW'
  | 'CONTACTED'
  | 'QUALIFIED'
  | 'PROPOSAL SENT'
  | 'IN PROGRESS'
  | 'COMPLETED'
  | 'CLOSED'
  | 'DECLINED';

export interface LeadAttachment {
  id: string;
  name: string;
  size: number;
  type: string;
  category?: string;
  url?: string;
}

export interface LeadEnquiry {
  id?: string;
  enquiryId: string; // e.g. PAK-REQ-2026-892341
  dateSubmitted: string; // ISO string or formatted timestamp
  clientName: string;
  fullName?: string;
  company: string;
  companyName?: string;
  email: string;
  phone: string;
  country: string;
  vesselName: string;
  vesselType: string;
  vesselLocation: string;
  serviceRequested: string;
  serviceRequired?: string;
  projectDescription: string;
  timeline: string;
  preferredTimeline?: string;
  attachments: LeadAttachment[];
  status: LeadStatus;
  internalNotes?: string;
  assignedTeamMember?: string;
  lastUpdated: string;
  source?: string;
}
