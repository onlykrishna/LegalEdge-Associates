import { collection, getDocs, query, orderBy, where } from 'firebase/firestore';
import { db } from '../firebase';
import { z } from 'zod';

// Define the schema for a case result
export const CaseResultSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(3),
  area: z.enum(['Corporate Law', 'Strategic Litigation', 'Intellectual Property', 'Employment Law', 'Mergers & Acquisitions', 'Regulatory Compliance']),
  outcome: z.string(),
  summary: z.string(),
  year: z.number().int().min(1974),
  confidentialId: z.string(),
  isLandmark: z.boolean().default(false),
});

const CASES_COLLECTION = 'cases';

export const getCases = async (filterArea = 'All') => {
  try {
    const casesRef = collection(db, CASES_COLLECTION);
    let q = query(casesRef, orderBy('year', 'desc'));
    
    if (filterArea && filterArea !== 'All') {
      q = query(casesRef, where('area', '==', filterArea), orderBy('year', 'desc'));
    }
    
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) {
        return getFallbackCases();
    }
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error fetching cases: ", error);
    return getFallbackCases();
  }
};

export const getFallbackCases = () => {
  return [
    { id: '1', title: 'Corporate Contract Dispute 2024', area: 'Strategic Litigation', outcome: 'High Court Victory', summary: 'Successfully defended a Fortune 500 company in a $250M contract dispute.', year: 2024, confidentialId: 'LEA-2024-884-X', isLandmark: true },
    { id: '2', title: 'Cross-Border M&A Transaction', area: 'Mergers & Acquisitions', outcome: 'Successful Closing', summary: 'Orchestrated a $1.2B merger between European and Asian tech conglomerates.', year: 2024, confidentialId: 'LEA-2024-112-M', isLandmark: false },
    { id: '3', title: 'International Patent Defense', area: 'Intellectual Property', outcome: 'Favorable Settlement', summary: 'Defended a global pharmaceutical leader against a massive patent infringement claim.', year: 2023, confidentialId: 'LEA-2023-745-P', isLandmark: true },
  ];
};

export const caseResultsService = {
    getAllCases: getCases,
    getCases: getCases
};
