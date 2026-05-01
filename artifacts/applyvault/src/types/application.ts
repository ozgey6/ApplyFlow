export type ApplicationStatus = "Başvuruldu" | "Beklemede" | "Mülakat" | "Reddedildi" | "Kabul edildi";
export type Platform = "LinkedIn" | "Youthall" | "Kariyer.net" | "E-posta" | "Şirket sitesi" | "Diğer";

export interface Application {
  id: string;
  companyName: string;
  position: string;
  platform: Platform;
  applicationDate: string; // ISO date string
  status: ApplicationStatus;
  notes?: string;
  cvFileName?: string;
  coverLetterFileName?: string;
  
  // LinkedIn tracking
  linkedinHrContacted: boolean;
  linkedinTeamContacted: boolean;
  linkedinNote?: string;
  
  // Email tracking
  emailSent: boolean;
  emailAddress?: string;
  emailDate?: string;
  emailNote?: string;
  
  createdAt: string;
}
