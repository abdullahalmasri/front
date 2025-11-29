// Internationalization (i18n) System
const translations = {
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
    complianceRisks: "الالتزام والمخاطر",
    consultations: "الاستشارات",
    activities: "الأنشطة",
    
    // Home Page
    companyFiles: "ملفات الشركة",
    boardOfDirectors: "مجلس الإدارة",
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
    generalAssembly: "الجمعية العامة",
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
    boardReport: "تقرير مجلس الإدارة",
    assemblyMinutes: "محضر الجمعية",
    
    // Board of Directors
    boardOfDirectors: "مجلس الإدارة",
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
    committees: "اللجان",
    auditCommittee: "لجنة المراجعة",
    rewardCommittee: "لجنة المكافآت والترشيحات",
    investmentCommittee: "لجنة الاستثمار",
    executiveCommittee: "اللجنة التنفيذية",
    membersCount: "عدد الأعضاء",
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
    noCompaniesFound: "لا توجد شركات"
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
    complianceRisks: "Compliance & Risks",
    consultations: "Consultations",
    activities: "Activities",
    
    // Home Page
    companyFiles: "Company Files",
    boardOfDirectors: "Board of Directors",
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
    boardReport: "Board Report",
    assemblyMinutes: "Assembly Minutes",
    currentReport: "Current Report",
    previousReports: "Previous Reports",
    complianceMatrix: "Compliance Matrix",
    permissionsMatrix: "Permissions Matrix",
    
    // General Assembly
    generalAssembly: "General Assembly",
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
    boardOfDirectors: "Board of Directors",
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
    committees: "Committees",
    auditCommittee: "Audit Committee",
    rewardCommittee: "Rewards & Nominations Committee",
    investmentCommittee: "Investment Committee",
    executiveCommittee: "Executive Committee",
    membersCount: "Number of Members",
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
    noCompaniesFound: "No companies found"
  }
};

// Get current language from localStorage or default to Arabic
let currentLang = localStorage.getItem('language') || 'ar';

// Function to set language
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('language', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  translatePage();
}

// Function to get translation
function t(key) {
  return translations[currentLang][key] || key;
}

// Function to translate page
function translatePage() {
  // Translate all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[currentLang][key]) {
      element.textContent = t(key);
    }
  });
  
  // Translate all elements with data-i18n-placeholder attribute
  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    const key = element.getAttribute('data-i18n-placeholder');
    if (translations[currentLang][key]) {
      element.placeholder = t(key);
    }
  });
  
  // Translate all elements with data-i18n-title attribute
  document.querySelectorAll('[data-i18n-title]').forEach(element => {
    const key = element.getAttribute('data-i18n-title');
    if (translations[currentLang][key]) {
      element.title = t(key);
    }
  });
  
  // Translate all elements with data-i18n-value attribute (for options)
  document.querySelectorAll('[data-i18n-value]').forEach(element => {
    const key = element.getAttribute('data-i18n-value');
    if (translations[currentLang][key]) {
      element.textContent = t(key);
    }
  });
  
  // Update page direction and language
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.body.className = document.body.className.replace(/lang-\w+/g, '');
  document.body.classList.add(`lang-${currentLang}`);
  
  // Update HTML lang and dir attributes
  if (document.documentElement) {
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  setLanguage(currentLang);
});

