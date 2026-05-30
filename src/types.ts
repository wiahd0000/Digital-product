export interface PhotoshootOrder {
  id: string;
  fullName: string;
  whatsappNumber: string;
  email?: string;
  serviceNeeded: string;
  designType: string;
  packageSelected: string;
  priceAmount: string;
  dateNeeded: string;
  instructions: string;
  paymentMethod: string;
  agreementConfirmed: boolean;
  uploadedPhotosCount: number;
  uploadedPhotoNames: string[];
  paymentScreenshotName?: string;
  timestamp: string;
  status: 'Pending' | 'Confirmed' | 'In Progress' | 'Completed';
}

export interface WebsiteRequest {
  id: string;
  fullName: string;
  whatsappNumber: string;
  email: string;
  businessName: string;
  websiteType: string;
  description: string;
  budget?: string;
  deadline: string;
  additionalInstructions?: string;
  timestamp: string;
  status: 'Pending' | 'Reviewing' | 'Accepted' | 'Contacted';
}

export interface Ebook {
  id: string;
  title: string;
  description: string;
  priceString: string;
  imageUrl: string;
  selarLink: string;
  category: string;
  author: string;
  rating: number;
  readsCount: number;
}

export interface Testimony {
  id: string;
  fullName: string;
  whatsappNumber?: string;
  rating: number; // 1 to 5 stars
  serviceType: string; // "Photoshoot Design", "Web Development", "eBook Reader" etc.
  feedback: string;
  timestamp: string;
  approved: boolean; // For manual management
  avatarUrl?: string; // Optional custom avatar
  clientTitle?: string; // Optional client job title (e.g., "Marketing Director", "CEO")
}
