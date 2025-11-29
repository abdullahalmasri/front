// Compliance & Risks Management System

// Services Data
const riskServices = [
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

// Risks Data
let risksData = [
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

// Actions Data
let actionsData = [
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

// Notifications Data
const notificationsData = [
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

// Chat Data
let chatData = [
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

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  loadDashboard();
  loadServices();
  loadRisks();
  loadAnalytics();
  loadActions();
  loadDocuments();
  loadBilling();
  loadCommunication();
  loadAdmin();
  
  // Set default section
  toggleSection('dashboard');
});

// Toggle section visibility
function toggleSection(sectionId) {
  // Hide all sections
  const sections = document.querySelectorAll('.section-content');
  sections.forEach(section => {
    section.style.display = 'none';
  });
  
  // Reset all arrows
  const arrows = document.querySelectorAll('.submenu-arrow');
  arrows.forEach(arrow => {
    arrow.classList.remove('fa-chevron-up');
    arrow.classList.add('fa-chevron-down');
  });
  
  // Show selected section
  const selectedSection = document.getElementById(sectionId + '-content');
  if (selectedSection) {
    selectedSection.style.display = 'block';
    const arrow = document.getElementById(sectionId + '-icon');
    if (arrow) {
      arrow.classList.remove('fa-chevron-down');
      arrow.classList.add('fa-chevron-up');
    }
  }
  
  // Reload analytics charts if needed
  if (sectionId === 'analytics') {
    setTimeout(() => {
      loadAnalyticsCharts();
    }, 100);
  }
}

// Load Dashboard
function loadDashboard() {
  const totalRisks = risksData.length;
  const criticalRisks = risksData.filter(r => r.level === 'high').length;
  const treatedRisks = risksData.filter(r => r.status === 'completed').length;
  const treatedPercentage = Math.round((treatedRisks / totalRisks) * 100);
  const alertsCount = notificationsData.filter(n => !n.read).length;
  
  document.getElementById('total-risks-count').textContent = totalRisks;
  document.getElementById('critical-risks-count').textContent = criticalRisks;
  document.getElementById('treated-percentage').textContent = treatedPercentage + '%';
  document.getElementById('alerts-count').textContent = alertsCount;
  
  // Load recent updates
  const recentUpdates = risksData.slice(0, 5).sort((a, b) => new Date(b.registeredDate) - new Date(a.registeredDate));
  const updatesList = document.getElementById('recent-updates-list');
  updatesList.innerHTML = recentUpdates.map(risk => `
    <div class="risk-card ${risk.level}" onclick="openRiskDetails(${risk.id})">
      <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem;">
        <div style="flex: 1;">
          <h6 style="margin: 0; color: var(--text-dark);">${risk.description}</h6>
          <p style="margin: 0.25rem 0 0 0; color: var(--text-muted); font-size: 0.9rem;">
            ${getCategoryName(risk.category)} • ${risk.department}
          </p>
        </div>
        <span class="risk-status-badge risk-level-${risk.level}">
          ${getRiskLevelText(risk.level)}
        </span>
      </div>
    </div>
  `).join('');
  
  // Load alerts
  const alertsList = document.getElementById('alerts-list');
  alertsList.innerHTML = notificationsData.filter(n => !n.read).map(alert => `
    <div class="risk-card" style="padding: 1rem; background: #fef3c7; border-color: var(--warning);">
      <div style="display: flex; justify-content: space-between; align-items: start;">
        <div style="flex: 1;">
          <p style="margin: 0; color: var(--text-dark);">${alert.message}</p>
          <p style="margin: 0.5rem 0 0 0; font-size: 0.8rem; color: var(--text-muted);">${alert.date}</p>
        </div>
      </div>
    </div>
  `).join('');
}

// Load Services
function loadServices() {
  const servicesList = document.getElementById('services-list');
  servicesList.innerHTML = riskServices.map(service => `
    <div class="col-md-6">
      <div class="service-card">
        <div class="service-icon" style="background: linear-gradient(135deg, var(--primary-blue), var(--secondary-blue)); color: white;">
          <i class="fas ${service.icon}"></i>
        </div>
        <h5 style="color: var(--text-dark); margin-bottom: 0.75rem;">${service.name}</h5>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem;">${service.description}</p>
        <div class="service-price">${service.price} ريال</div>
        <div class="service-duration">
          <i class="fas fa-clock me-1"></i> ${service.duration}
        </div>
        <button class="btn-action btn-primary mt-3" onclick="openRiskAssessmentForm('${service.name}')" style="width: 100%;">
          <i class="fas fa-plus me-2"></i> ابدأ التقييم
        </button>
      </div>
    </div>
  `).join('');
  
  // Populate service type dropdown
  const serviceTypeSelect = document.getElementById('service-type');
  serviceTypeSelect.innerHTML = '<option value="">اختر نوع الخدمة</option>' +
    riskServices.map(service => `<option value="${service.id}">${service.name}</option>`).join('');
}

// Load Risks
function loadRisks() {
  const risksList = document.getElementById('risks-list');
  risksList.innerHTML = risksData.map(risk => `
    <div class="risk-card ${risk.level}" onclick="openRiskDetails(${risk.id})">
      <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.75rem;">
        <div style="flex: 1;">
          <h6 style="margin: 0; color: var(--text-dark);">${risk.description}</h6>
          <div style="margin-top: 0.5rem;">
            <span class="risk-category-badge category-${risk.category}">
              ${getCategoryName(risk.category)}
            </span>
            <span style="color: var(--text-muted); font-size: 0.85rem; margin-right: 0.5rem;">
              ${risk.department} • ${risk.source}
            </span>
          </div>
        </div>
        <span class="risk-status-badge risk-level-${risk.level}">
          ${getRiskLevelText(risk.level)}
        </span>
      </div>
      
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color);">
        <div>
          <small style="color: var(--text-muted);">الاحتمالية:</small>
          <div style="font-weight: 600; color: var(--text-dark);">${getLikelihoodText(risk.likelihood)}</div>
        </div>
        <div>
          <small style="color: var(--text-muted);">التأثير:</small>
          <div style="font-weight: 600; color: var(--text-dark);">${getImpactText(risk.impact)}</div>
        </div>
        <div>
          <small style="color: var(--text-muted);">المسؤول:</small>
          <div style="font-weight: 600; color: var(--text-dark);">${risk.owner}</div>
        </div>
      </div>
      
      ${risk.treatment ? `
        <div style="margin-top: 0.75rem; padding-top: 0.75rem; border-top: 1px solid var(--border-color);">
          <small style="color: var(--text-muted);">خطة المعالجة:</small>
          <p style="margin: 0.25rem 0 0 0; font-size: 0.9rem; color: var(--text-dark);">${risk.treatment}</p>
        </div>
      ` : ''}
    </div>
  `).join('');
}

function filterRisks() {
  const categoryFilter = document.getElementById('risk-category-filter').value;
  const levelFilter = document.getElementById('risk-level-filter').value;
  
  let filtered = risksData;
  
  if (categoryFilter !== 'all') {
    filtered = filtered.filter(r => r.category === categoryFilter);
  }
  
  if (levelFilter !== 'all') {
    filtered = filtered.filter(r => r.level === levelFilter);
  }
  
  // Re-render with filtered data
  const risksList = document.getElementById('risks-list');
  risksList.innerHTML = filtered.map(risk => `
    <div class="risk-card ${risk.level}" onclick="openRiskDetails(${risk.id})">
      <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.75rem;">
        <div style="flex: 1;">
          <h6 style="margin: 0; color: var(--text-dark);">${risk.description}</h6>
          <div style="margin-top: 0.5rem;">
            <span class="risk-category-badge category-${risk.category}">
              ${getCategoryName(risk.category)}
            </span>
            <span style="color: var(--text-muted); font-size: 0.85rem; margin-right: 0.5rem;">
              ${risk.department} • ${risk.source}
            </span>
          </div>
        </div>
        <span class="risk-status-badge risk-level-${risk.level}">
          ${getRiskLevelText(risk.level)}
        </span>
      </div>
      
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color);">
        <div>
          <small style="color: var(--text-muted);">الاحتمالية:</small>
          <div style="font-weight: 600; color: var(--text-dark);">${getLikelihoodText(risk.likelihood)}</div>
        </div>
        <div>
          <small style="color: var(--text-muted);">التأثير:</small>
          <div style="font-weight: 600; color: var(--text-dark);">${getImpactText(risk.impact)}</div>
        </div>
        <div>
          <small style="color: var(--text-muted);">المسؤول:</small>
          <div style="font-weight: 600; color: var(--text-dark);">${risk.owner}</div>
        </div>
      </div>
    </div>
  `).join('');
}

// Load Analytics
function loadAnalytics() {
  // Top 10 risks
  const topRisks = risksData
    .filter(r => r.level === 'high')
    .slice(0, 10);
  
  const topRisksList = document.getElementById('top-risks-list');
  topRisksList.innerHTML = topRisks.map((risk, index) => `
    <div style="padding: 0.75rem; border-bottom: 1px solid var(--border-color); ${index === topRisks.length - 1 ? 'border-bottom: none;' : ''}">
      <div style="display: flex; justify-content: space-between; align-items: start;">
        <div style="flex: 1;">
          <strong style="color: var(--text-dark);">${index + 1}. ${risk.description}</strong>
          <p style="margin: 0.25rem 0 0 0; font-size: 0.85rem; color: var(--text-muted);">
            ${getCategoryName(risk.category)} • ${risk.department}
          </p>
        </div>
        <span class="risk-status-badge risk-level-${risk.level}">
          ${getRiskLevelText(risk.level)}
        </span>
      </div>
    </div>
  `).join('');
  
  // Heat Map
  const heatMapContainer = document.getElementById('heat-map-container');
  const impactLevels = ['منخفض', 'متوسط', 'عالٍ'];
  const likelihoodLevels = ['منخفضة', 'متوسطة', 'عالية'];
  
  let heatMapHTML = '<table style="width: 100%; border-collapse: collapse;">';
  heatMapHTML += '<tr><th></th>';
  impactLevels.forEach(level => {
    heatMapHTML += `<th style="padding: 0.5rem; text-align: center;">${level}</th>`;
  });
  heatMapHTML += '</tr>';
  
  likelihoodLevels.forEach((likelihood, li) => {
    heatMapHTML += '<tr>';
    heatMapHTML += `<td style="padding: 0.5rem; font-weight: 600;">${likelihood}</td>`;
    impactLevels.forEach((impact, ii) => {
      const riskCount = risksData.filter(r => {
        const lIndex = r.likelihood === 'high' ? 2 : r.likelihood === 'medium' ? 1 : 0;
        const iIndex = r.impact === 'high' ? 2 : r.impact === 'medium' ? 1 : 0;
        return lIndex === (2 - li) && iIndex === (2 - ii);
      }).length;
      
      let heatClass = 'heat-low';
      if ((li === 2 && ii >= 1) || (li >= 1 && ii === 2)) heatClass = 'heat-high';
      else if ((li === 1 && ii === 1) || (li === 2 && ii === 0) || (li === 0 && ii === 2)) heatClass = 'heat-medium';
      
      heatMapHTML += `<td style="padding: 0.5rem; text-align: center;">
        <div class="heat-map-cell ${heatClass}" title="عدد المخاطر: ${riskCount}">
          ${riskCount}
        </div>
      </td>`;
    });
    heatMapHTML += '</tr>';
  });
  heatMapHTML += '</table>';
  
  heatMapContainer.innerHTML = heatMapHTML;
}

function loadAnalyticsCharts() {
  // Risks by Category Chart
  const categoryData = {
    strategic: risksData.filter(r => r.category === 'strategic').length,
    operational: risksData.filter(r => r.category === 'operational').length,
    financial: risksData.filter(r => r.category === 'financial').length,
    compliance: risksData.filter(r => r.category === 'compliance').length,
    safety: risksData.filter(r => r.category === 'safety').length
  };
  
  const ctx1 = document.getElementById('risksByCategoryChart');
  if (ctx1) {
    new Chart(ctx1, {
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
  
  // Comparison Chart
  const beforeCount = risksData.length;
  const afterCount = risksData.filter(r => r.status === 'completed').length;
  
  const ctx2 = document.getElementById('risksComparisonChart');
  if (ctx2) {
    new Chart(ctx2, {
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
  
  // Trends Chart
  const ctx3 = document.getElementById('risksTrendChart');
  if (ctx3) {
    new Chart(ctx3, {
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

// Load Actions
function loadActions() {
  const actionsList = document.getElementById('actions-list');
  actionsList.innerHTML = actionsData.map(action => {
    const risk = risksData.find(r => r.id === action.riskId);
    return `
      <div class="risk-card" style="border-right: 4px solid var(--primary-blue);">
        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.75rem;">
          <div style="flex: 1;">
            <h6 style="margin: 0; color: var(--text-dark);">${action.description}</h6>
            <p style="margin: 0.25rem 0 0 0; color: var(--text-muted); font-size: 0.9rem;">
              ${risk ? risk.description : 'خطر غير محدد'}
            </p>
          </div>
          <span class="action-status-badge action-${action.status}">
            ${getActionStatusText(action.status)}
          </span>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color);">
          <div>
            <small style="color: var(--text-muted);">المسؤول:</small>
            <div style="font-weight: 600; color: var(--text-dark);">${action.owner}</div>
          </div>
          <div>
            <small style="color: var(--text-muted);">الموعد النهائي:</small>
            <div style="font-weight: 600; color: var(--text-dark);">${action.targetDate}</div>
          </div>
          <div>
            <small style="color: var(--text-muted);">التقدم:</small>
            <div style="font-weight: 600; color: var(--text-dark);">${action.progress}%</div>
          </div>
        </div>
        
        <div class="audit-progress" style="margin-top: 0.75rem;">
          <div class="audit-progress-bar" style="width: ${action.progress}%"></div>
        </div>
      </div>
    `;
  }).join('');
}

// Load Documents
function loadDocuments() {
  const documentsList = document.getElementById('documents-list');
  const documents = [
    { id: 1, name: 'تقرير_تحليل_المخاطر_المؤسسية_2025.pdf', size: '3.2 MB', date: '2025-01-15', type: 'report' },
    { id: 2, name: 'سجل_المخاطر_2025.xlsx', size: '1.5 MB', date: '2025-01-10', type: 'register' },
    { id: 3, name: 'سياسة_إدارة_المخاطر.pdf', size: '2.1 MB', date: '2025-01-05', type: 'policy' }
  ];
  
  documentsList.innerHTML = documents.map(doc => `
    <div class="file-item">
      <div class="file-info">
        <i class="fas fa-file-pdf file-icon"></i>
        <div class="file-details">
          <h6>${doc.name}</h6>
          <p>الحجم: ${doc.size} | التاريخ: ${doc.date}</p>
        </div>
      </div>
      <div class="file-actions">
        <button class="btn-action btn-view" onclick="viewFile('${doc.name}')" title="عرض">
          <i class="fas fa-eye"></i>
        </button>
        <button class="btn-action btn-download" onclick="downloadFile('${doc.name}')" title="تحميل">
          <i class="fas fa-download"></i>
        </button>
      </div>
    </div>
  `).join('');
}

// Load Billing
function loadBilling() {
  const billingList = document.getElementById('billing-list');
  const invoices = [
    { id: 1, service: 'تحليل المخاطر المؤسسية', amount: '20,000', date: '2025-01-15', status: 'paid' },
    { id: 2, service: 'إعداد سجل المخاطر', amount: '12,000', date: '2025-01-10', status: 'pending' }
  ];
  
  billingList.innerHTML = invoices.map(invoice => `
    <div class="risk-card">
      <div style="display: flex; justify-content: space-between; align-items: start;">
        <div style="flex: 1;">
          <h6 style="margin: 0; color: var(--text-dark);">${invoice.service}</h6>
          <p style="margin: 0.25rem 0 0 0; color: var(--text-muted); font-size: 0.9rem;">
            التاريخ: ${invoice.date}
          </p>
        </div>
        <div style="text-align: left;">
          <div style="font-size: 1.2rem; font-weight: 700; color: var(--primary-blue);">
            ${invoice.amount} ريال
          </div>
          <span class="action-status-badge ${invoice.status === 'paid' ? 'action-completed' : 'action-pending'}" style="margin-top: 0.5rem; display: block;">
            ${invoice.status === 'paid' ? 'مدفوع' : 'معلق'}
          </span>
        </div>
      </div>
      <div style="margin-top: 1rem;">
        <button class="btn-action btn-primary btn-sm" onclick="payInvoice(${invoice.id})" style="margin-left: 0.5rem;">
          <i class="fas fa-credit-card me-2"></i> دفع
        </button>
        <button class="btn-action btn-download btn-sm" onclick="downloadInvoice(${invoice.id})">
          <i class="fas fa-download me-2"></i> تحميل الفاتورة
        </button>
      </div>
    </div>
  `).join('');
}

// Load Communication
function loadCommunication() {
  const chatList = document.getElementById('chat-list');
  chatList.innerHTML = chatData.map(chat => {
    const lastMessage = chat.messages[chat.messages.length - 1];
    return `
      <a href="#" class="list-group-item list-group-item-action" onclick="openChat(${chat.id}); return false;" style="border: 1px solid var(--border-color); border-radius: 8px; margin-bottom: 0.5rem;">
        <div style="display: flex; justify-content: space-between; align-items: start;">
          <div style="flex: 1;">
            <h6 style="margin: 0; font-size: 0.95rem;">${chat.consultant}</h6>
            <p style="margin: 0.25rem 0 0 0; font-size: 0.85rem; color: var(--text-muted);">
              ${chat.topic}
            </p>
            <p style="margin: 0.25rem 0 0 0; font-size: 0.8rem; color: var(--text-muted);">
              ${lastMessage.text.substring(0, 30)}...
            </p>
          </div>
          <small style="color: var(--text-muted);">${lastMessage.time}</small>
        </div>
      </a>
    `;
  }).join('');
}

let currentChatId = null;

function openChat(chatId) {
  currentChatId = chatId;
  const chat = chatData.find(c => c.id === chatId);
  if (!chat) return;
  
  const chatMessages = document.getElementById('chat-messages');
  chatMessages.innerHTML = chat.messages.map(msg => `
    <div class="chat-message ${msg.type}">
      <div>${msg.text}</div>
      <div class="chat-time">${msg.time}</div>
    </div>
  `).join('');
  
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage() {
  if (!currentChatId) {
    alert('يرجى اختيار محادثة أولاً');
    return;
  }
  
  const input = document.getElementById('chat-input');
  const message = input.value.trim();
  if (!message) return;
  
  const chat = chatData.find(c => c.id === currentChatId);
  if (!chat) return;
  
  const now = new Date();
  const time = formatTimeFromDate(now);
  
  chat.messages.push({
    type: 'sent',
    text: message,
    time: time
  });
  
  openChat(currentChatId);
  input.value = '';
}

function handleChatKeyPress(event) {
  if (event.key === 'Enter') {
    sendMessage();
  }
}

// Load Admin
function loadAdmin() {
  const adminRequestsList = document.getElementById('admin-requests-list');
  adminRequestsList.innerHTML = risksData.slice(0, 5).map(risk => `
    <div class="risk-card" style="padding: 1rem; margin-bottom: 0.75rem;">
      <div style="display: flex; justify-content: space-between; align-items: start;">
        <div style="flex: 1;">
          <h6 style="margin: 0; font-size: 0.95rem;">${risk.description}</h6>
          <p style="margin: 0.25rem 0 0 0; font-size: 0.85rem; color: var(--text-muted);">
            ${getCategoryName(risk.category)}
          </p>
        </div>
        <span class="risk-status-badge risk-level-${risk.level}">
          ${getRiskLevelText(risk.level)}
        </span>
      </div>
      <div style="margin-top: 0.75rem;">
        <button class="btn-action btn-sm btn-primary" onclick="assignConsultant(${risk.id})" style="margin-left: 0.5rem;">
          تعيين مستشار
        </button>
        <button class="btn-action btn-sm btn-view" onclick="openRiskDetails(${risk.id})">
          التفاصيل
        </button>
      </div>
    </div>
  `).join('');
  
  const adminAssignments = document.getElementById('admin-assignments');
  adminAssignments.innerHTML = `
    <div class="mb-3">
      <label class="form-label">المستشار</label>
      <select class="form-select">
        <option>د. محمد المستشار</option>
        <option>أ. سارة الخبيرة</option>
        <option>د. أحمد المحلل</option>
      </select>
    </div>
    <div class="mb-3">
      <label class="form-label">الخطر</label>
      <select class="form-select">
        ${risksData.map(risk => `<option value="${risk.id}">${risk.description}</option>`).join('')}
      </select>
    </div>
    <button class="btn-action btn-primary" onclick="assignConsultant()">
      <i class="fas fa-user-plus me-2"></i> تعيين
    </button>
  `;
}

// Helper Functions
function getCategoryName(category) {
  const categoryMap = {
    'strategic': 'استراتيجية',
    'operational': 'تشغيلية',
    'financial': 'مالية',
    'compliance': 'امتثال/قانونية',
    'safety': 'سلامة/بيئية'
  };
  return categoryMap[category] || category;
}

function getRiskLevelText(level) {
  const levelMap = {
    'high': 'عالية',
    'medium': 'متوسطة',
    'low': 'منخفضة'
  };
  return levelMap[level] || level;
}

function getLikelihoodText(likelihood) {
  const likelihoodMap = {
    'high': 'عالية',
    'medium': 'متوسطة',
    'low': 'منخفضة'
  };
  return likelihoodMap[likelihood] || likelihood;
}

function getImpactText(impact) {
  const impactMap = {
    'high': 'عالٍ',
    'medium': 'متوسط',
    'low': 'منخفض'
  };
  return impactMap[impact] || impact;
}

function getActionStatusText(status) {
  const statusMap = {
    'pending': 'معلق',
    'in-progress': 'قيد التنفيذ',
    'completed': 'مكتمل'
  };
  return statusMap[status] || status;
}

// Modal Functions
function openRiskAssessmentForm(serviceName = '') {
  const modal = new bootstrap.Modal(document.getElementById('riskAssessmentModal'));
  if (serviceName) {
    const service = riskServices.find(s => s.name === serviceName);
    if (service) {
      document.getElementById('service-type').value = service.id;
    }
  }
  modal.show();
}

function submitRiskAssessment() {
  const form = document.getElementById('riskAssessmentForm');
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  
  alert('تم إرسال طلب الخدمة بنجاح! سيتم التواصل معك قريباً.');
  
  const modal = bootstrap.Modal.getInstance(document.getElementById('riskAssessmentModal'));
  modal.hide();
  
  form.reset();
}

function openAddRiskModal() {
  const modal = new bootstrap.Modal(document.getElementById('addRiskModal'));
  modal.show();
}

function submitAddRisk() {
  const form = document.getElementById('addRiskForm');
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  
  const likelihood = document.getElementById('risk-likelihood').value;
  const impact = document.getElementById('risk-impact').value;
  let level = 'low';
  if ((likelihood === 'high' && impact !== 'low') || (likelihood !== 'low' && impact === 'high')) {
    level = 'high';
  } else if (likelihood === 'medium' || impact === 'medium') {
    level = 'medium';
  }
  
  const newRisk = {
    id: risksData.length + 1,
    description: document.getElementById('risk-description').value,
    category: document.getElementById('risk-category').value,
    source: document.getElementById('risk-source').value,
    department: document.getElementById('risk-department').value,
    likelihood: likelihood,
    impact: impact,
    level: level,
    treatment: document.getElementById('risk-treatment').value,
    owner: document.getElementById('risk-owner').value,
    targetDate: document.getElementById('risk-target-date').value,
    status: 'pending',
    registeredDate: new Date().toISOString().split('T')[0]
  };
  
  risksData.push(newRisk);
  loadRisks();
  loadDashboard();
  
  alert('تم إضافة الخطر بنجاح');
  
  const modal = bootstrap.Modal.getInstance(document.getElementById('addRiskModal'));
  modal.hide();
  
  form.reset();
}

function openRiskDetails(riskId) {
  const risk = risksData.find(r => r.id === riskId);
  if (!risk) return;
  
  document.getElementById('risk-details-title').textContent = risk.description;
  
  const content = document.getElementById('risk-details-content');
  content.innerHTML = `
    <div class="row g-4">
      <div class="col-md-6">
        <h6>معلومات الخطر</h6>
        <table class="table table-bordered">
          <tr>
            <td><strong>الوصف:</strong></td>
            <td>${risk.description}</td>
          </tr>
          <tr>
            <td><strong>الفئة:</strong></td>
            <td><span class="risk-category-badge category-${risk.category}">${getCategoryName(risk.category)}</span></td>
          </tr>
          <tr>
            <td><strong>المستوى:</strong></td>
            <td><span class="risk-status-badge risk-level-${risk.level}">${getRiskLevelText(risk.level)}</span></td>
          </tr>
          <tr>
            <td><strong>مصدر الخطر:</strong></td>
            <td>${risk.source}</td>
          </tr>
          <tr>
            <td><strong>القسم:</strong></td>
            <td>${risk.department}</td>
          </tr>
          <tr>
            <td><strong>الاحتمالية:</strong></td>
            <td>${getLikelihoodText(risk.likelihood)}</td>
          </tr>
          <tr>
            <td><strong>التأثير:</strong></td>
            <td>${getImpactText(risk.impact)}</td>
          </tr>
        </table>
      </div>
      <div class="col-md-6">
        <h6>خطة المعالجة</h6>
        <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
          <p style="margin: 0;">${risk.treatment || 'لا توجد خطة معالجة محددة'}</p>
        </div>
        
        <h6 style="margin-top: 1.5rem;">المسؤولية</h6>
        <table class="table table-bordered">
          <tr>
            <td><strong>المسؤول:</strong></td>
            <td>${risk.owner}</td>
          </tr>
          <tr>
            <td><strong>الموعد المستهدف:</strong></td>
            <td>${risk.targetDate}</td>
          </tr>
          <tr>
            <td><strong>تاريخ التسجيل:</strong></td>
            <td>${risk.registeredDate}</td>
          </tr>
        </table>
      </div>
    </div>
  `;
  
  const modal = new bootstrap.Modal(document.getElementById('riskDetailsModal'));
  modal.show();
}

function openAddActionModal() {
  alert('سيتم فتح نموذج إضافة إجراء جديد');
}

function uploadDocument() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.pdf,.doc,.docx,.xlsx';
  input.onchange = function(e) {
    const file = e.target.files[0];
    if (file) {
      alert('تم رفع الملف بنجاح: ' + file.name);
      loadDocuments();
    }
  };
  input.click();
}

function exportReport(format) {
  alert(`جاري تصدير التقرير بصيغة ${format.toUpperCase()}...`);
}

function payInvoice(invoiceId) {
  alert('سيتم توجيهك إلى صفحة الدفع');
}

function downloadInvoice(invoiceId) {
  alert('جاري تحميل الفاتورة...');
}

function assignConsultant(riskId) {
  if (riskId) {
    alert('سيتم تعيين مستشار للخطر #' + riskId);
  } else {
    alert('تم تعيين المستشار بنجاح');
  }
}

// File functions (from main.js)
function viewFile(name) {
  // Use window.dataService if available (Angular app)
  if (window.dataService && typeof window.dataService.viewFile === 'function') {
    window.dataService.viewFile(name);
    return;
  }
  // Fallback for standalone HTML pages
  alert('جاري عرض: ' + name);
}

function downloadFile(name) {
  // Use window.dataService if available (Angular app)
  if (window.dataService && typeof window.dataService.downloadFile === 'function') {
    window.dataService.downloadFile(name);
    return;
  }
  // Fallback for standalone HTML pages
  alert('جاري تحميل: ' + name);
}

