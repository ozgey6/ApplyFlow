export const translations = {
  tr: {
    app: {
      name: "ApplyVault",
      dashboard: "Gösterge Paneli",
      newApplication: "Yeni Başvuru",
      settings: "Ayarlar",
      language: "Dil Seçimi"
    },
    dashboard: {
      totalApplications: "Toplam Başvuru",
      interviews: "Mülakat",
      rejected: "Reddedildi",
      accepted: "Kabul Edildi",
      searchCompany: "Şirket ara...",
      filterStatus: "Durum filtresi",
      allStatuses: "Tümü",
      noApplications: "Henüz başvuru eklenmedi.",
      addNew: "Yeni Ekle"
    },
    table: {
      company: "Şirket",
      position: "Pozisyon",
      date: "Tarih",
      platform: "Platform",
      status: "Durum",
      hr: "İK",
      team: "Ekip",
      email: "E-posta",
      actions: "İşlemler",
      edit: "Düzenle",
      delete: "Sil",
      deleteConfirm: "Bu başvuruyu silmek istediğinize emin misiniz?",
      deleteCancel: "İptal",
      deleteConfirmBtn: "Sil",
      viewDetails: "Detaylar",
      emailSent: "Gönderildi"
    },
    form: {
      newTitle: "Yeni Başvuru",
      editTitle: "Başvuruyu Düzenle",
      companyName: "Şirket Adı",
      positionName: "Pozisyon",
      platform: "Platform",
      applicationDate: "Başvuru Tarihi",
      status: "Durum",
      notes: "Notlar",
      cvFileName: "CV Dosya Adı",
      coverLetterFileName: "Ön Yazı Dosya Adı",
      linkedinSection: "LinkedIn Takibi",
      hrContacted: "İK ile iletişime geçildi mi?",
      teamContacted: "Ekip ile iletişime geçildi mi?",
      linkedinNote: "LinkedIn Notu",
      emailSection: "E-posta Takibi",
      emailSent: "E-posta gönderildi mi?",
      emailAddress: "E-posta Adresi",
      emailDate: "E-posta Tarihi",
      emailNote: "E-posta Notu",
      save: "Kaydet",
      cancel: "İptal",
      selectDate: "Tarih seçin",
      optional: "(İsteğe bağlı)",
      saveSuccess: "Başvuru başarıyla kaydedildi.",
      deleteSuccess: "Başvuru silindi."
    },
    status: {
      "Başvuruldu": "Başvuruldu",
      "Beklemede": "Beklemede",
      "Mülakat": "Mülakat",
      "Reddedildi": "Reddedildi",
      "Kabul edildi": "Kabul edildi"
    },
    platforms: {
      "LinkedIn": "LinkedIn",
      "Youthall": "Youthall",
      "Kariyer.net": "Kariyer.net",
      "E-posta": "E-posta",
      "Şirket sitesi": "Şirket sitesi",
      "Diğer": "Diğer"
    },
    details: {
      title: "Başvuru Detayları",
      back: "Geri Dön",
      edit: "Düzenle",
      generalInfo: "Genel Bilgiler",
      files: "Dosyalar",
      tracking: "Takip",
      createdAt: "Oluşturulma Tarihi"
    }
  },
  en: {
    app: {
      name: "ApplyVault",
      dashboard: "Dashboard",
      newApplication: "New Application",
      settings: "Settings",
      language: "Language"
    },
    dashboard: {
      totalApplications: "Total Applications",
      interviews: "Interviews",
      rejected: "Rejected",
      accepted: "Accepted",
      searchCompany: "Search company...",
      filterStatus: "Filter status",
      allStatuses: "All",
      noApplications: "No applications added yet.",
      addNew: "Add New"
    },
    table: {
      company: "Company",
      position: "Position",
      date: "Date",
      platform: "Platform",
      status: "Status",
      hr: "HR",
      team: "Team",
      email: "Email",
      actions: "Actions",
      edit: "Edit",
      delete: "Delete",
      deleteConfirm: "Are you sure you want to delete this application?",
      deleteCancel: "Cancel",
      deleteConfirmBtn: "Delete",
      viewDetails: "View Details",
      emailSent: "Sent"
    },
    form: {
      newTitle: "New Application",
      editTitle: "Edit Application",
      companyName: "Company Name",
      positionName: "Position",
      platform: "Platform",
      applicationDate: "Application Date",
      status: "Status",
      notes: "Notes",
      cvFileName: "CV File Name",
      coverLetterFileName: "Cover Letter File Name",
      linkedinSection: "LinkedIn Tracking",
      hrContacted: "HR contacted?",
      teamContacted: "Team contacted?",
      linkedinNote: "LinkedIn Note",
      emailSection: "Email Tracking",
      emailSent: "Email sent?",
      emailAddress: "Email Address",
      emailDate: "Email Date",
      emailNote: "Email Note",
      save: "Save",
      cancel: "Cancel",
      selectDate: "Select date",
      optional: "(Optional)",
      saveSuccess: "Application saved successfully.",
      deleteSuccess: "Application deleted."
    },
    status: {
      "Başvuruldu": "Applied",
      "Beklemede": "Pending",
      "Mülakat": "Interview",
      "Reddedildi": "Rejected",
      "Kabul edildi": "Accepted"
    },
    platforms: {
      "LinkedIn": "LinkedIn",
      "Youthall": "Youthall",
      "Kariyer.net": "Kariyer.net",
      "E-posta": "Email",
      "Şirket sitesi": "Company site",
      "Diğer": "Other"
    },
    details: {
      title: "Application Details",
      back: "Go Back",
      edit: "Edit",
      generalInfo: "General Information",
      files: "Files",
      tracking: "Tracking",
      createdAt: "Created At"
    }
  }
};

export type Language = "tr" | "en";
