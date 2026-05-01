export type ApplicationStatus = "Başvuruldu" | "Beklemede" | "Mülakat" | "Reddedildi" | "Kabul edildi";
export type Platform = "LinkedIn" | "Youthall" | "Kariyer.net" | "E-posta" | "Şirket sitesi" | "Diğer";
export type DeadlineType = "Video mülakat" | "Case study" | "Evrak gönderimi" | "Follow-up" | "Diğer";

export interface Application {
  id: string;
  companyName: string;
  position: string;
  platform: Platform;
  applicationDate: string;
  status: ApplicationStatus;
  notes?: string;
  applicationLink?: string;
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

  // Deadline
  hasDeadline: boolean;
  deadlineType?: DeadlineType;
  deadlineDate?: string;
  deadlineNote?: string;
  deadlineCompleted?: boolean;

  createdAt: string;
}
