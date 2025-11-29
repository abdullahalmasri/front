import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslationService } from '../../services/translation';
import { DataService } from '../../services/data';
import { DialogService } from '../../services/dialog.service';

declare var bootstrap: any;
declare var Chart: any;

@Component({
  selector: 'app-risks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './risks.html',
  styleUrl: './risks.scss'
})
export class RisksComponent implements OnInit, AfterViewInit {
  @ViewChild('risksByCategoryChart', { static: false }) risksByCategoryChartRef?: ElementRef<HTMLCanvasElement>;
  @ViewChild('risksComparisonChart', { static: false }) risksComparisonChartRef?: ElementRef<HTMLCanvasElement>;
  @ViewChild('risksTrendChart', { static: false }) risksTrendChartRef?: ElementRef<HTMLCanvasElement>;

  activeSection = 'dashboard';
  currentChatId: number | null = null;
  riskCategoryFilter = 'all';
  riskLevelFilter = 'all';

  riskServices = [
    {
      id: 1,
      name: 'تحليل المخاطر المؤسسية',
      description: 'تحليل شامل لجميع المخاطر المؤسسية وتحديد أولويات المعالجة',
      price: '20,000',
      duration: '6-8 أسابيع',
      icon: 'fa-building',
      color: 'blue'
    },
    {
      id: 2,
      name: 'تحليل المخاطر التشغيلية',
      description: 'تقييم المخاطر المرتبطة بالعمليات التشغيلية اليومية',
      price: '15,000',
      duration: '4-6 أسابيع',
      icon: 'fa-cogs',
      color: 'green'
    },
    {
      id: 3,
      name: 'تحليل المخاطر المالية',
      description: 'تحديد وتقييم المخاطر المالية والمحاسبية',
      price: '18,000',
      duration: '5-7 أسابيع',
      icon: 'fa-chart-line',
      color: 'purple'
    },
    {
      id: 4,
      name: 'تحليل المخاطر البيئية والامتثال',
      description: 'تقييم مخاطر الامتثال القانوني والبيئي',
      price: '16,000',
      duration: '4-6 أسابيع',
      icon: 'fa-leaf',
      color: 'orange'
    },
    {
      id: 5,
      name: 'إعداد سجل المخاطر',
      description: 'إنشاء وتحديث سجل شامل لجميع المخاطر',
      price: '12,000',
      duration: '3-4 أسابيع',
      icon: 'fa-clipboard-list',
      color: 'cyan'
    }
  ];

  risksData = [
    {
      id: 1,
      description: 'فشل في تطبيق معايير الأمان السيبراني',
      category: 'operational',
      source: 'قسم تقنية المعلومات',
      department: 'IT',
      likelihood: 'high',
      impact: 'high',
      level: 'high',
      treatment: 'تنفيذ برنامج تدريبي شامل وتحديث أنظمة الحماية',
      owner: 'أحمد العلي',
      targetDate: '2025-03-15',
      status: 'in-progress',
      registeredDate: '2025-01-10'
    },
    {
      id: 2,
      description: 'تقلبات في أسعار المواد الخام',
      category: 'financial',
      source: 'سوق الموردين',
      department: 'المشتريات',
      likelihood: 'medium',
      impact: 'high',
      level: 'high',
      treatment: 'تنويع مصادر التوريد وإبرام عقود طويلة الأجل',
      owner: 'سارة محمد',
      targetDate: '2025-02-28',
      status: 'pending',
      registeredDate: '2025-01-08'
    },
    {
      id: 3,
      description: 'عدم الامتثال للوائح البيئية الجديدة',
      category: 'compliance',
      source: 'الجهات الرقابية',
      department: 'العمليات',
      likelihood: 'medium',
      impact: 'medium',
      level: 'medium',
      treatment: 'مراجعة الإجراءات وتحديث السياسات',
      owner: 'محمد الخالد',
      targetDate: '2025-02-20',
      status: 'in-progress',
      registeredDate: '2025-01-05'
    },
    {
      id: 4,
      description: 'فقدان المواهب الرئيسية',
      category: 'strategic',
      source: 'الموارد البشرية',
      department: 'HR',
      likelihood: 'low',
      impact: 'high',
      level: 'medium',
      treatment: 'برنامج الاحتفاظ بالمواهب وتحسين بيئة العمل',
      owner: 'فاطمة السعيد',
      targetDate: '2025-04-01',
      status: 'pending',
      registeredDate: '2025-01-12'
    },
    {
      id: 5,
      description: 'حادث سلامة في موقع الإنتاج',
      category: 'safety',
      source: 'موقع الإنتاج',
      department: 'الإنتاج',
      likelihood: 'low',
      impact: 'high',
      level: 'medium',
      treatment: 'تعزيز برامج السلامة والتدريب',
      owner: 'خالد النور',
      targetDate: '2025-02-15',
      status: 'completed',
      registeredDate: '2024-12-20'
    },
    {
      id: 6,
      description: 'انقطاع في سلسلة التوريد',
      category: 'operational',
      source: 'الموردين',
      department: 'اللوجستيات',
      likelihood: 'medium',
      impact: 'medium',
      level: 'medium',
      treatment: 'تطوير خطة بديلة للموردين',
      owner: 'نورا العبدالله',
      targetDate: '2025-03-01',
      status: 'in-progress',
      registeredDate: '2025-01-15'
    },
    {
      id: 7,
      description: 'تغيير في اللوائح الضريبية',
      category: 'compliance',
      source: 'الهيئة العامة للزكاة والدخل',
      department: 'المالية',
      likelihood: 'high',
      impact: 'medium',
      level: 'high',
      treatment: 'مراجعة الحسابات والتأكد من الامتثال',
      owner: 'عبدالله المالك',
      targetDate: '2025-02-10',
      status: 'in-progress',
      registeredDate: '2025-01-18'
    },
    {
      id: 8,
      description: 'تقلبات في سعر الصرف',
      category: 'financial',
      source: 'السوق المالي',
      department: 'المالية',
      likelihood: 'high',
      impact: 'high',
      level: 'high',
      treatment: 'استخدام أدوات التحوط المالي',
      owner: 'ريم الفهد',
      targetDate: '2025-03-20',
      status: 'pending',
      registeredDate: '2025-01-20'
    }
  ];

  actionsData = [
    {
      id: 1,
      riskId: 1,
      description: 'تنفيذ برنامج تدريبي للأمان السيبراني',
      owner: 'أحمد العلي',
      targetDate: '2025-02-15',
      status: 'in-progress',
      progress: 60
    },
    {
      id: 2,
      riskId: 2,
      description: 'إبرام عقود مع موردين بديلين',
      owner: 'سارة محمد',
      targetDate: '2025-02-28',
      status: 'pending',
      progress: 0
    },
    {
      id: 3,
      riskId: 3,
      description: 'تحديث السياسات البيئية',
      owner: 'محمد الخالد',
      targetDate: '2025-02-20',
      status: 'in-progress',
      progress: 40
    },
    {
      id: 4,
      riskId: 5,
      description: 'تدريب العاملين على إجراءات السلامة',
      owner: 'خالد النور',
      targetDate: '2025-02-15',
      status: 'completed',
      progress: 100
    }
  ];

  notificationsData = [
    {
      id: 1,
      type: 'risk',
      message: 'تم إضافة خطر جديد: تقلبات في سعر الصرف',
      date: '2025-01-20 14:30',
      read: false
    },
    {
      id: 2,
      type: 'action',
      message: 'إجراء جديد مطلوب: تحديث السياسات البيئية',
      date: '2025-01-19 10:15',
      read: false
    },
    {
      id: 3,
      type: 'report',
      message: 'تم رفع تقرير جديد: تحليل المخاطر المالية',
      date: '2025-01-18 16:45',
      read: true
    },
    {
      id: 4,
      type: 'deadline',
      message: 'تنبيه: موعد إغلاق خطر #2 يقترب (28 فبراير)',
      date: '2025-01-17 09:20',
      read: false
    }
  ];

  chatData = [
    {
      id: 1,
      consultant: 'د. محمد المستشار',
      topic: 'تحليل المخاطر المؤسسية',
      messages: [
        { type: 'received', text: 'مرحباً، أود مناقشة نتائج تحليل المخاطر', time: '10:30 صباحاً' },
        { type: 'sent', text: 'مرحباً، أنا جاهز للمناقشة', time: '10:32 صباحاً' }
      ]
    }
  ];

  documents: any[] = [];

  invoices = [
    { id: 1, service: 'تحليل المخاطر المؤسسية', amount: '20,000', date: '2025-01-15', status: 'paid' },
    { id: 2, service: 'إعداد سجل المخاطر', amount: '12,000', date: '2025-01-10', status: 'pending' }
  ];

  // Form data
  riskAssessmentForm = {
    serviceType: '',
    assessmentScope: '',
    companyName: '',
    sector: '',
    companySize: '',
    preferredDate: '',
    paymentMethod: '',
    additionalNotes: ''
  };

  addRiskForm = {
    description: '',
    category: '',
    source: '',
    department: '',
    likelihood: '',
    impact: '',
    treatment: '',
    owner: '',
    targetDate: ''
  };

  addActionForm = {
    riskId: '',
    description: '',
    owner: '',
    targetDate: ''
  };

  chatMessage = '';

  constructor(
    public translation: TranslationService,
    public dataService: DataService,
    private dialogService: DialogService
  ) {}

  ngOnInit() {
    const storedRisks = localStorage.getItem('risksData');
    if (storedRisks) {
      this.risksData = JSON.parse(storedRisks);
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
        // Merge storage files with existing documents (avoid duplicates)
        const storageDocs = files.map(file => ({
          id: parseInt(file.id.replace(/\D/g, '')) || Date.now(),
          name: file.name,
          size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
          date: new Date(file.uploadTime).toISOString().split('T')[0],
          type: 'document'
        }));
        
        // Add storage files that don't exist in current documents
        const existingNames = this.documents.map(d => d.name);
        const newDocs = storageDocs.filter(d => !existingNames.includes(d.name));
        this.documents = [...this.documents, ...newDocs];
        
        console.log(`Loaded ${newDocs.length} new documents from storage`);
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

    // Load charts when analytics section is opened
    if (sectionId === 'analytics') {
      setTimeout(() => {
        this.loadAnalyticsCharts();
      }, 100);
    }
  }

  getStats() {
    const totalRisks = this.risksData.length;
    const criticalRisks = this.risksData.filter(r => r.level === 'high').length;
    const treatedRisks = this.risksData.filter(r => r.status === 'completed').length;
    const treatedPercentage = totalRisks > 0 ? Math.round((treatedRisks / totalRisks) * 100) : 0;
    const alertsCount = this.notificationsData.filter(n => !n.read).length;

    return {
      totalRisks,
      criticalRisks,
      treatedPercentage,
      alertsCount
    };
  }

  getRecentUpdates() {
    return this.risksData.slice(0, 5).sort((a, b) => 
      new Date(b.registeredDate).getTime() - new Date(a.registeredDate).getTime()
    );
  }

  getAlerts() {
    return this.notificationsData.filter(n => !n.read);
  }

  getFilteredRisks() {
    let filtered = this.risksData;

    if (this.riskCategoryFilter !== 'all') {
      filtered = filtered.filter(r => r.category === this.riskCategoryFilter);
    }

    if (this.riskLevelFilter !== 'all') {
      filtered = filtered.filter(r => r.level === this.riskLevelFilter);
    }

    return filtered;
  }

  getTopRisks() {
    return this.risksData
      .filter(r => r.level === 'high')
      .slice(0, 10);
  }

  getCurrentChat() {
    if (!this.currentChatId) return null;
    return this.chatData.find(c => c.id === this.currentChatId);
  }

  getRiskName(riskId: number): string {
    const risk = this.risksData.find(r => r.id === riskId);
    return risk ? risk.description : 'خطر غير محدد';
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

  // Helper functions
  getCategoryName(category: string): string {
    const categoryMap: any = {
      'strategic': 'استراتيجية',
      'operational': 'تشغيلية',
      'financial': 'مالية',
      'compliance': 'امتثال/قانونية',
      'safety': 'سلامة/بيئية'
    };
    return categoryMap[category] || category;
  }

  getRiskLevelText(level: string): string {
    const levelMap: any = {
      'high': 'عالية',
      'medium': 'متوسطة',
      'low': 'منخفضة'
    };
    return levelMap[level] || level;
  }

  getLikelihoodText(likelihood: string): string {
    const likelihoodMap: any = {
      'high': 'عالية',
      'medium': 'متوسطة',
      'low': 'منخفضة'
    };
    return likelihoodMap[likelihood] || likelihood;
  }

  getImpactText(impact: string): string {
    const impactMap: any = {
      'high': 'عالٍ',
      'medium': 'متوسط',
      'low': 'منخفض'
    };
    return impactMap[impact] || impact;
  }

  getActionStatusText(status: string): string {
    const statusMap: any = {
      'pending': 'معلق',
      'in-progress': 'قيد التنفيذ',
      'completed': 'مكتمل'
    };
    return statusMap[status] || status;
  }

  // Modal functions
  openRiskAssessmentForm(serviceName: string = '') {
    if (serviceName) {
      const service = this.riskServices.find(s => s.name === serviceName);
      if (service) {
        this.riskAssessmentForm.serviceType = service.id.toString();
      }
    }
    const modalElement = document.getElementById('riskAssessmentModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }

  async submitRiskAssessment() {
    if (!this.riskAssessmentForm.serviceType || !this.riskAssessmentForm.companyName) {
      await this.dialogService.warning(this.translation.t('fillAllFields'), this.translation.t('warning'));
      return;
    }

    await this.dialogService.success(this.translation.t('serviceRequestSent'), this.translation.t('success'));

    const modalElement = document.getElementById('riskAssessmentModal');
    if (modalElement) {
      const modal = bootstrap.Modal.getInstance(modalElement);
      if (modal) modal.hide();
    }

    this.riskAssessmentForm = {
      serviceType: '',
      assessmentScope: '',
      companyName: '',
      sector: '',
      companySize: '',
      preferredDate: '',
      paymentMethod: '',
      additionalNotes: ''
    };
  }

  openAddRiskModal() {
    const modalElement = document.getElementById('addRiskModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }

  async submitAddRisk() {
    if (!this.addRiskForm.description || !this.addRiskForm.category || !this.addRiskForm.likelihood || !this.addRiskForm.impact) {
      await this.dialogService.warning(this.translation.t('fillAllFields'), this.translation.t('warning'));
      return;
    }

    // Calculate risk level
    let level = 'low';
    if ((this.addRiskForm.likelihood === 'high' && this.addRiskForm.impact !== 'low') || 
        (this.addRiskForm.likelihood !== 'low' && this.addRiskForm.impact === 'high')) {
      level = 'high';
    } else if (this.addRiskForm.likelihood === 'medium' || this.addRiskForm.impact === 'medium') {
      level = 'medium';
    }

    const newRisk = {
      id: this.risksData.length + 1,
      description: this.addRiskForm.description,
      category: this.addRiskForm.category,
      source: this.addRiskForm.source,
      department: this.addRiskForm.department,
      likelihood: this.addRiskForm.likelihood,
      impact: this.addRiskForm.impact,
      level: level,
      treatment: this.addRiskForm.treatment,
      owner: this.addRiskForm.owner,
      targetDate: this.addRiskForm.targetDate,
      status: 'pending',
      registeredDate: new Date().toISOString().split('T')[0]
    };

    this.risksData.push(newRisk);
    localStorage.setItem('risksData', JSON.stringify(this.risksData));

    await this.dialogService.success(this.translation.t('riskAddedSuccessfully'), this.translation.t('success'));

    const modalElement = document.getElementById('addRiskModal');
    if (modalElement) {
      const modal = bootstrap.Modal.getInstance(modalElement);
      if (modal) modal.hide();
    }

    this.addRiskForm = {
      description: '',
      category: '',
      source: '',
      department: '',
      likelihood: '',
      impact: '',
      treatment: '',
      owner: '',
      targetDate: ''
    };
  }

  openAddActionModal() {
    const modalElement = document.getElementById('addActionModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }

  async submitAddAction() {
    if (!this.addActionForm.riskId || !this.addActionForm.description || !this.addActionForm.owner) {
      await this.dialogService.warning(this.translation.t('fillAllFields'), this.translation.t('warning'));
      return;
    }

    const newAction = {
      id: this.actionsData.length + 1,
      riskId: parseInt(this.addActionForm.riskId),
      description: this.addActionForm.description,
      owner: this.addActionForm.owner,
      targetDate: this.addActionForm.targetDate,
      status: 'pending',
      progress: 0
    };

    this.actionsData.push(newAction);
    localStorage.setItem('actionsData', JSON.stringify(this.actionsData));

    await this.dialogService.success(this.translation.t('actionAddedSuccessfully'), this.translation.t('success'));

    const modalElement = document.getElementById('addActionModal');
    if (modalElement) {
      const modal = bootstrap.Modal.getInstance(modalElement);
      if (modal) modal.hide();
    }

    this.addActionForm = {
      riskId: '',
      description: '',
      owner: '',
      targetDate: ''
    };
  }

  openRiskDetails(riskId: number) {
    const risk = this.risksData.find(r => r.id === riskId);
    if (!risk) return;

    const modalElement = document.getElementById('riskDetailsModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }

  getRiskDetails(riskId: number): any | null {
    if (!riskId) return null;
    return this.risksData.find(r => r.id === riskId) || null;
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

  filterRisks() {
    // Trigger change detection
  }

  loadAnalyticsCharts() {
    if (typeof Chart === 'undefined') {
      console.warn('Chart.js is not loaded');
      return;
    }

    // Risks by Category Chart
    const categoryData = {
      strategic: this.risksData.filter(r => r.category === 'strategic').length,
      operational: this.risksData.filter(r => r.category === 'operational').length,
      financial: this.risksData.filter(r => r.category === 'financial').length,
      compliance: this.risksData.filter(r => r.category === 'compliance').length,
      safety: this.risksData.filter(r => r.category === 'safety').length
    };

    if (this.risksByCategoryChartRef?.nativeElement) {
      const ctx = this.risksByCategoryChartRef.nativeElement.getContext('2d');
      if (ctx) {
        new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: ['استراتيجية', 'تشغيلية', 'مالية', 'امتثال', 'سلامة'],
            datasets: [{
              data: [categoryData.strategic, categoryData.operational, categoryData.financial, categoryData.compliance, categoryData.safety],
              backgroundColor: ['#3b82f6', '#8b5cf6', '#f59e0b', '#ec4899', '#10b981']
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: true
          }
        });
      }
    }

    // Comparison Chart
    const beforeCount = this.risksData.length;
    const afterCount = this.risksData.filter(r => r.status === 'completed').length;

    if (this.risksComparisonChartRef?.nativeElement) {
      const ctx = this.risksComparisonChartRef.nativeElement.getContext('2d');
      if (ctx) {
        new Chart(ctx, {
          type: 'bar',
          data: {
            labels: ['قبل المعالجة', 'بعد المعالجة'],
            datasets: [{
              label: 'عدد المخاطر',
              data: [beforeCount, afterCount],
              backgroundColor: ['#ef4444', '#10b981']
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
              y: {
                beginAtZero: true
              }
            }
          }
        });
      }
    }

    // Trends Chart
    if (this.risksTrendChartRef?.nativeElement) {
      const ctx = this.risksTrendChartRef.nativeElement.getContext('2d');
      if (ctx) {
        new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو'],
            datasets: [{
              label: 'عدد المخاطر',
              data: [8, 12, 10, 15, 24],
              borderColor: '#3b82f6',
              backgroundColor: 'rgba(59, 130, 246, 0.1)',
              tension: 0.4
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
              y: {
                beginAtZero: true
              }
            }
          }
        });
      }
    }
  }

  getHeatMapData() {
    const impactLevels = ['منخفض', 'متوسط', 'عالٍ'];
    const likelihoodLevels = ['منخفضة', 'متوسطة', 'عالية'];
    const heatMapData: any[] = [];

    likelihoodLevels.forEach((likelihood, li) => {
      impactLevels.forEach((impact, ii) => {
        const riskCount = this.risksData.filter(r => {
          const lIndex = r.likelihood === 'high' ? 2 : r.likelihood === 'medium' ? 1 : 0;
          const iIndex = r.impact === 'high' ? 2 : r.impact === 'medium' ? 1 : 0;
          return lIndex === (2 - li) && iIndex === (2 - ii);
        }).length;

        let heatClass = 'heat-low';
        if ((li === 2 && ii >= 1) || (li >= 1 && ii === 2)) heatClass = 'heat-high';
        else if ((li === 1 && ii === 1) || (li === 2 && ii === 0) || (li === 0 && ii === 2)) heatClass = 'heat-medium';

        heatMapData.push({
          likelihood: li,
          impact: ii,
          count: riskCount,
          heatClass: heatClass,
          likelihoodLabel: likelihood,
          impactLabel: impact
        });
      });
    });

    return { impactLevels, likelihoodLevels, heatMapData };
  }

  getHeatMapCell(likelihoodIndex: number, impactIndex: number): any {
    const heatMap = this.getHeatMapData();
    const cellData = heatMap.heatMapData.find(d => d.likelihood === likelihoodIndex && d.impact === impactIndex);
    return cellData || { count: 0, heatClass: 'heat-low' };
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

  async payInvoice(invoiceId: number) {
    await this.dialogService.info(this.translation.t('processingPayment') + ' #' + invoiceId, this.translation.t('info'));
  }

  async downloadInvoice(invoiceId: number) {
    await this.dialogService.info(this.translation.t('downloadingInvoice') + ' #' + invoiceId, this.translation.t('info'));
  }

  async exportReport(format: string) {
    await this.dialogService.info(this.translation.t('exportingReport') + ' ' + format, this.translation.t('info'));
  }

  async assignConsultant(riskId?: number) {
    if (riskId) {
      await this.dialogService.info(this.translation.t('assigningConsultant') + ' #' + riskId, this.translation.t('info'));
    } else {
      await this.dialogService.success(this.translation.t('consultantAssigned'), this.translation.t('success'));
    }
  }
}
