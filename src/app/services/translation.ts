import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private currentLang = 'ar';
  private translations: any = {
    ar: {
      // Header
      settings: "الإعدادات",
      logout: "تسجيل الخروج",
      
      // Sidebar Menu
      mainMenu: "القائمة الرئيسية",
      home: "الرئيسية",
      companySettings: "الشركات",
      governance: "الحوكمة",
      generalAssembly: "الجمعية العمومية",
      boardOfDirectors: "مجلس الإدارة",
      committees: "اللجان",
      internalAudit: "المراجع الداخلية",
      risks: "المخاطر",
      compliance: "الالتزام",
      consultations: "الاستشارات",
      activities: "الأنشطة",
      
      // Home Page
      companyFiles: "ملفات الشركة",
      boardStartDate: "بداية دورة المجلس",
      boardEndDate: "نهاية دورة المجلس",
      view: "عرض",
      download: "تحميل",
      delete: "حذف",
      upload: "رفع",
      
      // Governance
      organizationalStructure: "الهيكل التنظيمي",
      policiesRegulations: "السياسات واللوائح",
      boardPolicies: "سياسات المجلس",
      committeePolicies: "سياسات اللجان",
      internalPolicies: "السياسات الداخلية",
      boardReport: "تقرير المجلس",
      currentReport: "التقرير الحالي",
      previousReports: "التقارير السابقة",
      complianceMatrix: "مصفوفة الالتزام",
      permissionsMatrix: "مصفوفة الصلاحيات",
      
      // General Assembly
      searchByName: "البحث باسم الجمعية",
      searchPlaceholder: "اكتب اسم الجمعية...",
      meetingDate: "تاريخ الانعقاد",
      assemblyStatus: "حالة الجمعية",
      selectStatus: "-- اختر الحالة --",
      upcoming: "قادمة",
      active: "مباشرة",
      finished: "منتهية",
      assemblyType: "نوع الجمعية",
      selectType: "-- اختر النوع --",
      normal: "عادية",
      extraordinary: "غير عادية",
      assemblyDetails: "تفاصيل الجمعية",
      attendees: "عدد المساهمين الحاضرين",
      attendanceRate: "نسبة الحضور",
      sharesPresent: "عدد الأسهم الحاضرة",
      assemblyFiles: "ملفات الجمعية",
      invitation: "دعوة الجمعية",
      voteCount: "محضر فرز الأصوات",
      attendance: "كشف الحضور",
      votes: "بطاقات التصويت",
      assemblyMinutes: "محضر الجمعية",
      
      // Board of Directors
      currentBoard: "مجلس الإدارة الحالي",
      previousBoard: "مجلس الإدارة السابق",
      meetingsCount: "عدد الاجتماعات",
      membersCount: "عدد أعضاء المجلس",
      termStartDate: "تاريخ بداية الدورة",
      termEndDate: "تاريخ نهاية الدورة",
      boardMeetings: "اجتماعات مجلس الإدارة",
      meeting: "الاجتماع",
      first: "الأول",
      second: "الثاني",
      third: "الثالث",
      attachments: "المرفقات",
      uploadNewFile: "رفع ملف جديد",
      meetingLocation: "مكان الانعقاد",
      meetingDateLabel: "تاريخ الانعقاد",
      
      // Committees
      auditCommittee: "لجنة المراجعة",
      rewardCommittee: "لجنة المكافآت والترشيحات",
      investmentCommittee: "لجنة الاستثمار",
      executiveCommittee: "اللجنة التنفيذية",
      committeeChair: "رئيس اللجنة",
      meetings: "الاجتماعات",
      
      // Common
      deleteConfirm: "هل أنت متأكد من حذف",
      deleteSuccess: "تم الحذف بنجاح",
      uploadSuccess: "تم الرفع بنجاح",
      downloadFile: "جاري تحميل",
      viewFile: "جاري عرض",
      editFile: "جاري تعديل",
      fileDeleted: "تم حذف الملف",
      fileUploaded: "تم رفع الملف بنجاح",
      noFile: "لا يوجد ملف مرفق",
      uploadFile: "رفع ملف",
      noReport: "لا يوجد تقرير للعام الحالي",
      uploadReport: "رفع تقرير",
      
      // Footer
      copyright: "جميع الحقوق محفوظة",
      
      // Settings
      language: "اللغة",
      arabic: "العربية",
      english: "English",
      companiesList: "قائمة الشركات",
      searchCompanies: "البحث في الشركات",
      searchCompaniesPlaceholder: "ابحث بالاسم أو رقم السجل التجاري...",
      addNewCompany: "إضافة شركة جديدة",
      companyNameAr: "الاسم عربي",
      companyNameEn: "الاسم انجليزي",
      commercialRegisterNumber: "رقم السجل التجاري",
      sharesCount: "عدد الأسهم",
      shareholdersCount: "عدد المساهمين",
      capital: "رأس المال",
      nominalShareValue: "القيمة الاسمية للسهم",
      paidValue: "القيمة المدفوعة",
      companyAddress: "عنوان الشركة الرئيسي",
      companyLogo: "شعار الشركة",
      companyStamp: "ختم الشركة",
      companyAdministrator: "مسؤول الشركة",
      administratorEmail: "البريد الالكتروني لمسؤول الشركة",
      administratorPhone: "رقم الهاتف لمسؤول الشركة",
      administratorName: "اسم مسؤول الشركة",
      administratorId: "رقم الهوية لمسؤول الشركة",
      shareholderRelations: "علاقات المساهمين",
      shareholderRelationsPhone: "رقم جوال علاقات المساهمين",
      shareholderRelationsEmail: "البريد الالكتروني لعلاقات المساهمين",
      required: "مطلوب",
      optional: "اختياري",
      cancel: "إلغاء",
      submit: "إرسال",
      edit: "تعديل",
      actions: "الإجراءات",
      noCompaniesFound: "لا توجد شركات",
      
      // Dialog messages
      fillAllFields: "يرجى ملء جميع الحقول المطلوبة",
      warning: "تحذير",
      success: "نجح",
      error: "خطأ",
      info: "معلومة",
      confirmDelete: "تأكيد الحذف",
      yes: "نعم",
      userUpdatedSuccessfully: "تم تحديث المستخدم بنجاح",
      userAddedSuccessfully: "تم إضافة المستخدم بنجاح",
      userDeletedSuccessfully: "تم حذف المستخدم بنجاح",
      confirmDeleteUser: "هل أنت متأكد من حذف هذا المستخدم؟",
      serviceRequestSent: "تم إرسال طلب الخدمة بنجاح! سيتم التواصل معك قريباً.",
      riskAddedSuccessfully: "تم إضافة الخطر بنجاح",
      actionAddedSuccessfully: "تم إضافة الإجراء بنجاح",
      fileDeletedSuccessfully: "تم حذف الملف بنجاح",
      fileUploadedSuccessfully: "تم رفع الملف بنجاح",
      reportAddedSuccessfully: "تم إضافة التقرير بنجاح",
      reportDeletedSuccessfully: "تم حذف التقرير بنجاح",
      confirmDeleteFile: "هل أنت متأكد من حذف الملف",
      confirmDeleteReport: "هل أنت متأكد من حذف تقرير",
      enterYearAndUpload: "يرجى إدخال السنة ورفع الملف",
      processingPayment: "جاري معالجة الدفع للفاتورة",
      downloadingInvoice: "جاري تحميل الفاتورة",
      exportingReport: "جاري تصدير التقرير بصيغة",
      assigningConsultant: "سيتم تعيين مستشار للخطر",
      consultantAssigned: "تم تعيين المستشار بنجاح",
      assigningAuditor: "سيتم تعيين مراجع للمراجعة",
      auditorAssigned: "تم تعيين المراجع بنجاح",
      
      // File operations
      fileNotFound: "الملف غير موجود أو منتهي الصلاحية",
      fileDownloaded: "تم تحميل الملف",
      downloadError: "حدث خطأ أثناء تحميل الملف",
      viewError: "حدث خطأ أثناء عرض الملف",
      deleteError: "حدث خطأ أثناء حذف الملف",
      uploadError: "حدث خطأ أثناء رفع الملف",
      fileTooLarge: "حجم الملف كبير جداً. الحد الأقصى 50 ميجابايت",
      editingFile: "جاري تعديل"
    },
    en: {
      // Header
      settings: "Settings",
      logout: "Logout",
      
      // Sidebar Menu
      mainMenu: "Main Menu",
      home: "Home",
      companySettings: "Companies",
      governance: "Governance",
      generalAssembly: "General Assembly",
      boardOfDirectors: "Board of Directors",
      committees: "Committees",
      internalAudit: "Internal Audit",
      risks: "Risks",
      compliance: "Compliance",
      consultations: "Consultations",
      activities: "Activities",
      
      // Home Page
      companyFiles: "Company Files",
      boardStartDate: "Board Term Start",
      boardEndDate: "Board Term End",
      view: "View",
      download: "Download",
      delete: "Delete",
      upload: "Upload",
      
      // Governance
      organizationalStructure: "Organizational Structure",
      policiesRegulations: "Policies & Regulations",
      boardPolicies: "Board Policies",
      committeePolicies: "Committee Policies",
      internalPolicies: "Internal Policies",
      currentReport: "Current Report",
      previousReports: "Previous Reports",
      complianceMatrix: "Compliance Matrix",
      permissionsMatrix: "Permissions Matrix",
      
      // General Assembly
      searchByName: "Search by Name",
      searchPlaceholder: "Type assembly name...",
      meetingDate: "Meeting Date",
      assemblyStatus: "Assembly Status",
      selectStatus: "-- Select Status --",
      upcoming: "Upcoming",
      active: "Active",
      finished: "Finished",
      assemblyType: "Assembly Type",
      selectType: "-- Select Type --",
      normal: "Normal",
      extraordinary: "Extraordinary",
      assemblyDetails: "Assembly Details",
      attendees: "Number of Attendees",
      attendanceRate: "Attendance Rate",
      sharesPresent: "Number of Shares Present",
      assemblyFiles: "Assembly Files",
      invitation: "Assembly Invitation",
      voteCount: "Vote Count Report",
      attendance: "Attendance Sheet",
      votes: "Voting Cards",
      boardReport: "Board Report",
      assemblyMinutes: "Assembly Minutes",
      
      // Board of Directors
      currentBoard: "Current Board",
      previousBoard: "Previous Board",
      meetingsCount: "Number of Meetings",
      membersCount: "Number of Board Members",
      termStartDate: "Term Start Date",
      termEndDate: "Term End Date",
      boardMeetings: "Board Meetings",
      meeting: "Meeting",
      first: "First",
      second: "Second",
      third: "Third",
      attachments: "Attachments",
      uploadNewFile: "Upload New File",
      meetingLocation: "Meeting Location",
      meetingDateLabel: "Meeting Date",
      
      // Committees
      auditCommittee: "Audit Committee",
      rewardCommittee: "Rewards & Nominations Committee",
      investmentCommittee: "Investment Committee",
      executiveCommittee: "Executive Committee",
      committeeMembersCount: "Number of Members",
      committeeChair: "Committee Chair",
      meetings: "Meetings",
      
      // Common
      deleteConfirm: "Are you sure you want to delete",
      deleteSuccess: "Deleted successfully",
      uploadSuccess: "Uploaded successfully",
      downloadFile: "Downloading",
      viewFile: "Viewing",
      editFile: "Editing",
      fileDeleted: "File deleted",
      fileUploaded: "File uploaded successfully",
      noFile: "No file attached",
      uploadFile: "Upload File",
      noReport: "No report for current year",
      uploadReport: "Upload Report",
      
      // Footer
      copyright: "All rights reserved",
      
      // Settings
      language: "Language",
      arabic: "العربية",
      english: "English",
      companiesList: "Companies List",
      searchCompanies: "Search Companies",
      searchCompaniesPlaceholder: "Search by name or commercial register number...",
      addNewCompany: "Add New Company",
      companyNameAr: "Company Name (Arabic)",
      companyNameEn: "Company Name (English)",
      commercialRegisterNumber: "Commercial Register Number",
      sharesCount: "Shares Count",
      shareholdersCount: "Shareholders Count",
      capital: "Capital",
      nominalShareValue: "Nominal Share Value",
      paidValue: "Paid Value",
      companyAddress: "Company Main Address",
      companyLogo: "Company Logo",
      companyStamp: "Company Stamp",
      companyAdministrator: "Company Administrator",
      administratorEmail: "Administrator Email",
      administratorPhone: "Administrator Phone",
      administratorName: "Administrator Name",
      administratorId: "Administrator ID",
      shareholderRelations: "Shareholder Relations",
      shareholderRelationsPhone: "Shareholder Relations Phone",
      shareholderRelationsEmail: "Shareholder Relations Email",
      required: "Required",
      optional: "Optional",
      cancel: "Cancel",
      submit: "Submit",
      edit: "Edit",
      actions: "Actions",
      noCompaniesFound: "No companies found",
      
      // Dialog messages
      fillAllFields: "Please fill all required fields",
      warning: "Warning",
      success: "Success",
      error: "Error",
      info: "Information",
      confirmDelete: "Confirm Delete",
      yes: "Yes",
      userUpdatedSuccessfully: "User updated successfully",
      userAddedSuccessfully: "User added successfully",
      userDeletedSuccessfully: "User deleted successfully",
      confirmDeleteUser: "Are you sure you want to delete this user?",
      serviceRequestSent: "Service request sent successfully! We will contact you soon.",
      riskAddedSuccessfully: "Risk added successfully",
      actionAddedSuccessfully: "Action added successfully",
      fileDeletedSuccessfully: "File deleted successfully",
      fileUploadedSuccessfully: "File uploaded successfully",
      reportAddedSuccessfully: "Report added successfully",
      reportDeletedSuccessfully: "Report deleted successfully",
      confirmDeleteFile: "Are you sure you want to delete the file",
      confirmDeleteReport: "Are you sure you want to delete the report",
      enterYearAndUpload: "Please enter the year and upload the file",
      processingPayment: "Processing payment for invoice",
      downloadingInvoice: "Downloading invoice",
      exportingReport: "Exporting report in format",
      assigningConsultant: "A consultant will be assigned to risk",
      consultantAssigned: "Consultant assigned successfully",
      assigningAuditor: "An auditor will be assigned to audit",
      auditorAssigned: "Auditor assigned successfully",
      
      // File operations
      fileNotFound: "File not found or expired",
      fileDownloaded: "File downloaded",
      downloadError: "Error downloading file",
      viewError: "Error viewing file",
      deleteError: "Error deleting file",
      uploadError: "Error uploading file",
      fileTooLarge: "File size is too large. Maximum 50 MB",
      editingFile: "Editing"
    }
  };

  constructor() {
    const savedLang = (localStorage.getItem('language') || 'ar') as 'ar' | 'en';
    this.setLanguage(savedLang);
  }

  setLanguage(lang: 'ar' | 'en') {
    this.currentLang = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  t(key: string): string {
    return this.translations[this.currentLang]?.[key] || key;
  }

  getCurrentLang(): string {
    return this.currentLang;
  }
}
