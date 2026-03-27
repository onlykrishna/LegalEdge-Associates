import { z } from 'zod';

export const contactSchema = z.object({
  fullName: z.string().min(2, "Full name is required (minimum 2 characters)"),
  email: z.string().email("A valid corporate or personal email is required"),
  org: z.string().min(2, "Organization is required"),
  matterType: z.string().min(1, "Please select a matter domain"),
  message: z.string().min(20, "Briefing summary is too short (min 20 chars)"),
  urgency: z.enum(['Standard', 'Immediate', 'Critical']),
  pgpConsent: z.boolean().refine(val => val === true, "Secure protocol consent required")
});

export const inquirySchema = z.object({
  fullName: z.string().min(2, "Full name is required (minimum 2 characters)"),
  email: z.string().email("A valid corporate or personal email is required"),
  phone: z.string().optional(),
  company: z.string().min(2, "Company name or 'Individual' is required"),
  practiceArea: z.enum(['Corporate Law', 'Strategic Litigation', 'Intellectual Property', 'Employment Law', 'Mergers & Acquisitions', 'Regulatory Compliance', 'Other']),
  message: z.string().min(20, "Please provide a more detailed summary of your matter (minimum 20 characters)"),
  urgency: z.enum(['Low', 'Medium', 'High', 'Critical']),
  pgpConsent: z.boolean().refine(val => val === true, "PGP encryption consent is required for secure communication"),
  privacyConsent: z.boolean().refine(val => val === true, "Privacy policy agreement is required"),
});
