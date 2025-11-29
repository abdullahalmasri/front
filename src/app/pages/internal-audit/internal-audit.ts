import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslationService } from '../../services/translation';
import { DataService } from '../../services/data';
import { DialogService } from '../../services/dialog.service';

declare var bootstrap: any;

@Component({
  selector: 'app-internal-audit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './internal-audit.html',
  styleUrl: './internal-audit.css'
})
export class InternalAuditComponent implements OnInit, AfterViewInit {
  activeSection = 'dashboard';
  currentChatId: number | null = null;
  currentAuditId: number | null = null;
  documentFilter = 'all';
  
  auditServices = [
    {
      id: 1,
      name: 'مراجعة داخلية شاملة',
      description: 'مراجعة شاملة لجميع العمليات والإجراءات والأنظمة الداخلية في المؤسسة',
      price: '15,000',
      duration: '4-6 أسابيع',
      icon: 'fa-clipboard-check',
      color: 'blue'
    },
    {
      id: 2,
      name: 'مراجعة الامتثال ISO',
      description: 'مراجعة الامتثال لمعايير ISO والتأكد من تطبيق جميع المتطلبات',
      price: '12,000',
      duration: '3-4 أسابيع',
      icon: 'fa-certificate',
      color: 'green'
    },
    {
      id: 3,
      name: 'تقييم نظم الرقابة الداخلية',
      description: 'تقييم شامل لنظم الرقابة الداخلية وتحديد نقاط الضعف والقوة',
      price: '10,000',
      duration: '2-3 أسابيع',
      icon: 'fa-shield-alt',
      color: 'purple'
    },
    {
      id: 4,
      name: 'مراجعة إجراءات الجودة',
      description: 'مراجعة إجراءات نظام إدارة الجودة وضمان الامتثال للمعايير',
      price: '8,000',
      duration: '2-3 أسابيع',
      icon: 'fa-award',
      color: 'orange'
    }
  ];

  auditsData = [
    {
      id: 1,
      serviceName: 'مراجعة داخلية شاملة',
      company: 'شركة التقنية المتقدمة',
      status: 'in-progress',
      progress: 65,
      startDate: '2025-01-10',
      expectedEndDate: '2025-02-20',
      currentStage: 'تحت المراجعة الميدانية',
      auditor: 'أحمد العلي',
      findings: 5,
      comments: 3
    },
    {
      id: 2,
      serviceName: 'مراجعة الامتثال ISO',
      company: 'شركة التصنيع الحديث',
      status: 'pending',
      progress: 30,
      startDate: '2025-01-15',
      expectedEndDate: '2025-02-15',
      currentStage: 'بانتظار مستندات',
      auditor: 'سارة محمد',
      findings: 2,
      comments: 1
    },
    {
      id: 3,
      serviceName: 'تقييم نظم الرقابة الداخلية',
      company: 'شركة الخدمات المالية',
      status: 'completed',
      progress: 100,
      startDate: '2024-12-01',
      endDate: '2024-12-20',
      currentStage: 'تقرير نهائي جاهز',
      auditor: 'محمد الخالد',
      findings: 8,
      comments: 0
    },
    {
      id: 4,
      serviceName: 'مراجعة إجراءات الجودة',
      company: 'شركة الإنتاج الصناعي',
      status: 'in-progress',
      progress: 45,
      startDate: '2025-01-05',
      expectedEndDate: '2025-02-10',
      currentStage: 'قيد التحليل',
      auditor: 'فاطمة السعيد',
      findings: 3,
      comments: 2
    },
    {
      id: 5,
      serviceName: 'مراجعة داخلية شاملة',
      company: 'شركة التجارة الدولية',
      status: 'completed',
      progress: 100,
      startDate: '2024-11-15',
      endDate: '2024-12-30',
      currentStage: 'تمت',
      auditor: 'خالد النور',
      findings: 12,
      comments: 0
    },
    {
      id: 6,
      serviceName: 'مراجعة الامتثال ISO',
      company: 'شركة التطوير التقني',
      status: 'pending',
      progress: 20,
      startDate: '2025-01-20',
      expectedEndDate: '2025-02-25',
      currentStage: 'بانتظار مستندات',
      auditor: 'نورا العبدالله',
      findings: 1,
      comments: 0
    },
    {
      id: 7,
      serviceName: 'تقييم نظم الرقابة الداخلية',
      company: 'شركة الاستثمار العقاري',
      status: 'in-progress',
      progress: 55,
      startDate: '2025-01-08',
      expectedEndDate: '2025-02-18',
      currentStage: 'تحت المراجعة الميدانية',
      auditor: 'عبدالله المالك',
      findings: 4,
      comments: 2
    },
    {
      id: 8,
      serviceName: 'مراجعة إجراءات الجودة',
      company: 'شركة الخدمات اللوجستية',
      status: 'closed',
      progress: 100,
      startDate: '2024-10-01',
      endDate: '2024-10-25',
      currentStage: 'مغلقة',
      auditor: 'ريم الفهد',
      findings: 6,
      comments: 0
    }
  ];

  notificationsData = [
    {
      id: 1,
      type: 'update',
      message: 'تم تحديث حالة المراجعة: مراجعة داخلية شاملة - شركة التقنية المتقدمة',
      date: '2025-01-20 10:30',
      read: false
    },
    {
      id: 2,
      type: 'comment',
      message: 'تعليق جديد من المراجع أحمد العلي على المراجعة #1',
      date: '2025-01-20 09:15',
      read: false
    },
    {
      id: 3,
      type: 'document',
      message: 'تم رفع تقرير جديد: تقرير المراجعة النهائي - شركة الخدمات المالية',
      date: '2025-01-19 16:45',
      read: true
    },
    {
      id: 4,
      type: 'request',
      message: 'طلب جديد: مراجعة الامتثال ISO - شركة التصنيع الحديث',
      date: '2025-01-19 14:20',
      read: true
    }
  ];

  chatData = [
    {
      id: 1,
      auditor: 'أحمد العلي',
      auditId: 1,
      messages: [
        { type: 'received', text: 'مرحباً، أود مناقشة بعض النقاط في المراجعة', time: '10:30 صباحاً' },
        { type: 'sent', text: 'مرحباً، أنا جاهز للمناقشة', time: '10:32 صباحاً' },
        { type: 'received', text: 'هل يمكنك توفير المستندات المطلوبة بحلول نهاية الأسبوع؟', time: '10:35 صباحاً' }
      ]
    },
    {
      id: 2,
      auditor: 'سارة محمد',
      auditId: 2,
      messages: [
        { type: 'received', text: 'نحتاج إلى بعض المستندات الإضافية لإكمال المراجعة', time: '09:15 صباحاً' }
      ]
    }
  ];

  timelineStages = [
    { id: 'received', name: 'تم الاستلام', icon: 'fa-check-circle' },
    { id: 'analysis', name: 'قيد التحليل', icon: 'fa-search' },
    { id: 'field', name: 'تحت المراجعة الميدانية', icon: 'fa-building' },
    { id: 'final', name: 'تقرير نهائي جاهز', icon: 'fa-file-pdf' }
  ];

  documents: any[] = [];

  // Request form data
  requestForm = {
    serviceType: '',
    auditScope: '',
    companyName: '',
    sector: '',
    companySize: '',
    preferredDate: '',
    paymentMethod: '',
    additionalNotes: ''
  };

  chatMessage = '';

  constructor(
    public translation: TranslationService,
    public dataService: DataService,
    private dialogService: DialogService
  ) {}

  ngOnInit() {
    // Load from localStorage if available
    const storedAudits = localStorage.getItem('auditsData');
    if (storedAudits) {
      this.auditsData = JSON.parse(storedAudits);
    }
  }

  ngAfterViewInit() {
    // Set default section to show first tab automatically
    setTimeout(() => {
      this.activeSection = 'dashboard';
    }, 0);
    
    // Load files from storage
    this.loadDocumentsFromStorage();
  }

  async loadDocumentsFromStorage() {
    try {
      const files = await this.dataService.fileStorage.getAllFiles('documents');
      if (files.length > 0) {
        // Load all files from storage
        this.documents = files.map((file, index) => ({
          id: index + 1,
          auditId: 1, // Default audit ID
          name: file.name,
          size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
          date: new Date(file.uploadTime).toISOString().split('T')[0],
          type: 'document',
          fileId: file.id
        }));
        
        console.log(`Loaded ${this.documents.length} documents from storage`);
      }
    } catch (error) {
      console.error('Error loading documents from storage:', error);
    }
  }

  toggleSection(sectionId: string) {
    if (this.activeSection === sectionId) {
      this.activeSection = '';
    } else {
      this.activeSection = sectionId;
    }
  }

  getStatusText(status: string): string {
    const statusMap: any = {
      'in-progress': 'جارية',
      'pending': 'بانتظار مستندات',
      'completed': 'تمت',
      'closed': 'مغلقة'
    };
    return statusMap[status] || status;
  }

  getStats() {
    return {
      inProgress: this.auditsData.filter(a => a.status === 'in-progress').length,
      pending: this.auditsData.filter(a => a.status === 'pending').length,
      completed: this.auditsData.filter(a => a.status === 'completed').length,
      closed: this.auditsData.filter(a => a.status === 'closed').length
    };
  }

  getRecentAudits() {
    return this.auditsData.slice(0, 5);
  }

  getRecentNotifications() {
    return this.notificationsData.slice(0, 5);
  }

  getUnreadNotificationsCount() {
    return this.notificationsData.filter(n => !n.read).length;
  }

  getCurrentStageIndex(audit: any): number {
    return this.timelineStages.findIndex(s => s.name === audit.currentStage);
  }

  getFilteredDocuments() {
    if (this.documentFilter === 'all') {
      return this.documents;
    }
    return this.documents.filter(d => d.auditId === parseInt(this.documentFilter));
  }

  getCurrentChat() {
    if (!this.currentChatId) return null;
    return this.chatData.find(c => c.id === this.currentChatId);
  }

  openRequestForm(serviceName: string = '') {
    if (serviceName) {
      const service = this.auditServices.find(s => s.name === serviceName);
      if (service) {
        this.requestForm.serviceType = service.id.toString();
      }
    }
    const modalElement = document.getElementById('requestServiceModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }

  async submitServiceRequest() {
    if (!this.requestForm.serviceType || !this.requestForm.companyName) {
      await this.dialogService.warning(this.translation.t('fillAllFields'), this.translation.t('warning'));
      return;
    }

    console.log('Service Request:', this.requestForm);
    await this.dialogService.success(this.translation.t('serviceRequestSent'), this.translation.t('success'));

    const modalElement = document.getElementById('requestServiceModal');
    if (modalElement) {
      const modal = bootstrap.Modal.getInstance(modalElement);
      if (modal) modal.hide();
    }

    // Reset form
    this.requestForm = {
      serviceType: '',
      auditScope: '',
      companyName: '',
      sector: '',
      companySize: '',
      preferredDate: '',
      paymentMethod: '',
      additionalNotes: ''
    };
  }

  openAuditDetails(auditId: number) {
    this.currentAuditId = auditId;
    const audit = this.auditsData.find(a => a.id === auditId);
    if (!audit) return;

    const modalElement = document.getElementById('auditDetailsModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }

  getAuditDetails(auditId: number): any | null {
    if (!auditId) return null;
    return this.auditsData.find(a => a.id === auditId) || null;
  }

  openChat(chatId: number) {
    this.currentChatId = chatId;
  }

  sendMessage() {
    if (!this.currentChatId || !this.chatMessage.trim()) return;

    const chat = this.chatData.find(c => c.id === this.currentChatId);
    if (!chat) return;

    const now = new Date();
    const time = this.dataService.formatTimeFromDate(now);

    chat.messages.push({
      type: 'sent',
      text: this.chatMessage,
      time: time
    });

    this.chatMessage = '';
  }

  handleChatKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.sendMessage();
    }
  }

  async assignAuditor(auditId?: number) {
    if (auditId) {
      await this.dialogService.info(this.translation.t('assigningAuditor') + ' #' + auditId, this.translation.t('info'));
    } else {
      await this.dialogService.success(this.translation.t('auditorAssigned'), this.translation.t('success'));
    }
  }

  viewFile(name: string) {
    // Try to find file by name to get fileId
    const doc = this.documents.find(d => d.name === name);
    if (doc && (doc as any).fileId) {
      this.dataService.viewFile((doc as any).fileId);
    } else {
      this.dataService.viewFile(name);
    }
  }

  downloadFile(name: string) {
    // Try to find file by name to get fileId
    const doc = this.documents.find(d => d.name === name);
    if (doc && (doc as any).fileId) {
      this.dataService.downloadFile((doc as any).fileId);
    } else {
      this.dataService.downloadFile(name);
    }
  }

  async uploadDocument() {
    await this.dataService.uploadFile('documents');
    // Reload documents after upload
    await this.loadDocumentsFromStorage();
  }

  getStrengths() {
    return [
      'نظام رقابة داخلية قوي',
      'توثيق ممتاز للإجراءات',
      'امتثال جيد لمعايير ISO',
      'فريق عمل متخصص'
    ];
  }

  getImprovements() {
    return [
      'تحسين نظام إدارة المخاطر',
      'تعزيز آليات المراقبة المستمرة',
      'تطوير برامج التدريب',
      'تحسين التواصل الداخلي'
    ];
  }

  getSuggestedServices() {
    return [
      {
        title: 'مراجعة إدارة المخاطر',
        description: 'بناءً على المراجعات السابقة، نوصي بمراجعة شاملة لإدارة المخاطر'
      },
      {
        title: 'تدريب على الامتثال',
        description: 'برنامج تدريبي متخصص لتعزيز الوعي بالامتثال والمعايير'
      }
    ];
  }

  getAuditName(auditId: number): string {
    const audit = this.auditsData.find(a => a.id === auditId);
    return audit ? audit.serviceName + ' - ' + audit.company : '';
  }

  getLastMessage(chat: any): string {
    if (!chat.messages || chat.messages.length === 0) return '';
    const lastMessage = chat.messages[chat.messages.length - 1];
    return lastMessage.text.substring(0, 30) + '...';
  }

  getLastMessageTime(chat: any): string {
    if (!chat.messages || chat.messages.length === 0) return '';
    const lastMessage = chat.messages[chat.messages.length - 1];
    return lastMessage.time;
  }
}
