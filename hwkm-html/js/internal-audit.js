// Internal Audit Management System

// Services Data
const auditServices = [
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

// Audits Data
let auditsData = [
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

// Notifications Data
const notificationsData = [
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

// Chat Data
let chatData = [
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

// Timeline Stages
const timelineStages = [
  { id: 'received', name: 'تم الاستلام', icon: 'fa-check-circle' },
  { id: 'analysis', name: 'قيد التحليل', icon: 'fa-search' },
  { id: 'field', name: 'تحت المراجعة الميدانية', icon: 'fa-building' },
  { id: 'final', name: 'تقرير نهائي جاهز', icon: 'fa-file-pdf' }
];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  loadDashboard();
  loadServices();
  loadTracking();
  loadDocuments();
  loadCommunication();
  loadInsights();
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
}

// Load Dashboard
function loadDashboard() {
  // Update stats
  const inProgress = auditsData.filter(a => a.status === 'in-progress').length;
  const pending = auditsData.filter(a => a.status === 'pending').length;
  const completed = auditsData.filter(a => a.status === 'completed').length;
  const closed = auditsData.filter(a => a.status === 'closed').length;
  
  document.getElementById('in-progress-count').textContent = inProgress;
  document.getElementById('pending-count').textContent = pending;
  document.getElementById('completed-count').textContent = completed;
  document.getElementById('closed-count').textContent = closed;
  
  // Load recent audits
  const recentAudits = auditsData.slice(0, 5);
  const auditsList = document.getElementById('recent-audits-list');
  auditsList.innerHTML = recentAudits.map(audit => `
    <div class="audit-card" onclick="openAuditDetails(${audit.id})">
      <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem;">
        <div>
          <h6 style="margin: 0; color: var(--text-dark);">${audit.serviceName}</h6>
          <p style="margin: 0.25rem 0 0 0; color: var(--text-muted); font-size: 0.9rem;">${audit.company}</p>
        </div>
        <span class="audit-status-badge status-${audit.status}">
          ${getStatusText(audit.status)}
        </span>
      </div>
      <div class="audit-progress">
        <div class="audit-progress-bar" style="width: ${audit.progress}%"></div>
      </div>
      <p style="margin: 0.5rem 0 0 0; font-size: 0.85rem; color: var(--text-muted);">
        ${audit.currentStage} • المراجع: ${audit.auditor}
      </p>
    </div>
  `).join('');
  
  // Load notifications
  const notificationsList = document.getElementById('notifications-list');
  const unreadCount = notificationsData.filter(n => !n.read).length;
  if (unreadCount > 0) {
    document.getElementById('chat-notification').style.display = 'flex';
    document.getElementById('chat-notification').textContent = unreadCount;
  }
  
  notificationsList.innerHTML = notificationsData.slice(0, 5).map(notif => `
    <div class="audit-card" style="padding: 1rem; ${!notif.read ? 'background: #f0f9ff; border-color: var(--primary-blue);' : ''}">
      <div style="display: flex; justify-content: space-between; align-items: start;">
        <div style="flex: 1;">
          <p style="margin: 0; color: var(--text-dark);">${notif.message}</p>
          <p style="margin: 0.5rem 0 0 0; font-size: 0.8rem; color: var(--text-muted);">${notif.date}</p>
        </div>
        ${!notif.read ? '<span style="width: 10px; height: 10px; background: var(--primary-blue); border-radius: 50%; margin-top: 0.5rem;"></span>' : ''}
      </div>
    </div>
  `).join('');
}

// Load Services
function loadServices() {
  const servicesList = document.getElementById('services-list');
  servicesList.innerHTML = auditServices.map(service => `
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
        <button class="btn-action btn-primary mt-3" onclick="openRequestForm('${service.name}')" style="width: 100%;">
          <i class="fas fa-plus me-2"></i> ابدأ المراجعة
        </button>
      </div>
    </div>
  `).join('');
  
  // Populate service type dropdown
  const serviceTypeSelect = document.getElementById('service-type');
  serviceTypeSelect.innerHTML = '<option value="">اختر نوع الخدمة</option>' +
    auditServices.map(service => `<option value="${service.id}">${service.name}</option>`).join('');
}

// Load Tracking
function loadTracking() {
  const trackingList = document.getElementById('audits-tracking-list');
  trackingList.innerHTML = auditsData.map(audit => {
    const currentStageIndex = timelineStages.findIndex(s => s.name === audit.currentStage);
    return `
      <div class="audit-card" onclick="openAuditDetails(${audit.id})">
        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
          <div style="flex: 1;">
            <h6 style="margin: 0; color: var(--text-dark);">${audit.serviceName}</h6>
            <p style="margin: 0.25rem 0 0 0; color: var(--text-muted); font-size: 0.9rem;">${audit.company}</p>
          </div>
          <span class="audit-status-badge status-${audit.status}">
            ${getStatusText(audit.status)}
          </span>
        </div>
        
        <div style="margin: 1.5rem 0;">
          ${timelineStages.map((stage, index) => {
            let className = 'timeline-item';
            if (index < currentStageIndex) className += ' completed';
            else if (index === currentStageIndex) className += ' active';
            
            return `
              <div class="${className}">
                <div class="timeline-dot"></div>
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                  <i class="fas ${stage.icon}" style="color: var(--primary-blue);"></i>
                  <span style="font-weight: ${index === currentStageIndex ? '700' : '400'};">
                    ${stage.name}
                  </span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        
        <div class="audit-progress">
          <div class="audit-progress-bar" style="width: ${audit.progress}%"></div>
        </div>
        <p style="margin: 0.5rem 0 0 0; font-size: 0.85rem; color: var(--text-muted); text-align: center;">
          ${audit.progress}% مكتمل
        </p>
        
        <div style="display: flex; justify-content: space-between; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color);">
          <div>
            <small style="color: var(--text-muted);">المراجع:</small>
            <strong style="color: var(--text-dark); margin-right: 0.5rem;">${audit.auditor}</strong>
          </div>
          <div>
            <small style="color: var(--text-muted);">الملاحظات:</small>
            <strong style="color: var(--text-dark); margin-right: 0.5rem;">${audit.findings}</strong>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Load Documents
function loadDocuments() {
  const documentsList = document.getElementById('documents-list');
  const auditFilter = document.getElementById('document-audit-filter');
  
  // Populate filter
  auditFilter.innerHTML = '<option value="all">جميع المراجعات</option>' +
    auditsData.map(audit => `<option value="${audit.id}">${audit.serviceName} - ${audit.company}</option>`).join('');
  
  // Load documents (sample data)
  const documents = [
    { id: 1, auditId: 3, name: 'تقرير_المراجعة_النهائي_2024.pdf', size: '2.5 MB', date: '2024-12-20', type: 'report' },
    { id: 2, auditId: 3, name: 'ملاحظات_المراجعة.pdf', size: '1.2 MB', date: '2024-12-18', type: 'finding' },
    { id: 3, auditId: 5, name: 'تقرير_المراجعة_النهائي_2024.pdf', size: '3.1 MB', date: '2024-12-30', type: 'report' },
    { id: 4, auditId: 1, name: 'الملفات_الداعمة.zip', size: '5.8 MB', date: '2025-01-15', type: 'supporting' }
  ];
  
  documentsList.innerHTML = documents.map(doc => {
    const audit = auditsData.find(a => a.id === doc.auditId);
    return `
      <div class="file-item">
        <div class="file-info">
          <i class="fas fa-file-pdf file-icon"></i>
          <div class="file-details">
            <h6>${doc.name}</h6>
            <p>${audit ? audit.serviceName + ' - ' + audit.company : ''} | الحجم: ${doc.size} | التاريخ: ${doc.date}</p>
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
    `;
  }).join('');
}

function filterDocuments() {
  const filterValue = document.getElementById('document-audit-filter').value;
  // Implement filtering logic
  loadDocuments();
}

// Load Communication
function loadCommunication() {
  const chatList = document.getElementById('chat-list');
  chatList.innerHTML = chatData.map(chat => {
    const audit = auditsData.find(a => a.id === chat.auditId);
    const lastMessage = chat.messages[chat.messages.length - 1];
    return `
      <a href="#" class="list-group-item list-group-item-action" onclick="openChat(${chat.id}); return false;" style="border: 1px solid var(--border-color); border-radius: 8px; margin-bottom: 0.5rem;">
        <div style="display: flex; justify-content: space-between; align-items: start;">
          <div style="flex: 1;">
            <h6 style="margin: 0; font-size: 0.95rem;">${chat.auditor}</h6>
            <p style="margin: 0.25rem 0 0 0; font-size: 0.85rem; color: var(--text-muted);">
              ${audit ? audit.serviceName : ''}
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

// Load Insights
function loadInsights() {
  const strengthsList = document.getElementById('strengths-list');
  strengthsList.innerHTML = `
    <li style="margin-bottom: 0.5rem;">نظام رقابة داخلية قوي</li>
    <li style="margin-bottom: 0.5rem;">توثيق ممتاز للإجراءات</li>
    <li style="margin-bottom: 0.5rem;">امتثال جيد لمعايير ISO</li>
    <li style="margin-bottom: 0.5rem;">فريق عمل متخصص</li>
  `;
  
  const improvementsList = document.getElementById('improvements-list');
  improvementsList.innerHTML = `
    <li style="margin-bottom: 0.5rem;">تحسين نظام إدارة المخاطر</li>
    <li style="margin-bottom: 0.5rem;">تعزيز آليات المراقبة المستمرة</li>
    <li style="margin-bottom: 0.5rem;">تطوير برامج التدريب</li>
    <li style="margin-bottom: 0.5rem;">تحسين التواصل الداخلي</li>
  `;
  
  const suggestedServices = document.getElementById('suggested-services');
  suggestedServices.innerHTML = `
    <div class="row g-3">
      <div class="col-md-6">
        <div style="border: 1px solid var(--border-color); border-radius: 8px; padding: 1rem;">
          <h6 style="margin: 0 0 0.5rem 0;">مراجعة إدارة المخاطر</h6>
          <p style="margin: 0; font-size: 0.9rem; color: var(--text-muted);">
            بناءً على المراجعات السابقة، نوصي بمراجعة شاملة لإدارة المخاطر
          </p>
        </div>
      </div>
      <div class="col-md-6">
        <div style="border: 1px solid var(--border-color); border-radius: 8px; padding: 1rem;">
          <h6 style="margin: 0 0 0.5rem 0;">تدريب على الامتثال</h6>
          <p style="margin: 0; font-size: 0.9rem; color: var(--text-muted);">
            برنامج تدريبي متخصص لتعزيز الوعي بالامتثال والمعايير
          </p>
        </div>
      </div>
    </div>
  `;
}

// Load Admin
function loadAdmin() {
  const adminRequestsList = document.getElementById('admin-requests-list');
  adminRequestsList.innerHTML = auditsData.slice(0, 5).map(audit => `
    <div class="audit-card" style="padding: 1rem; margin-bottom: 0.75rem;">
      <div style="display: flex; justify-content: space-between; align-items: start;">
        <div style="flex: 1;">
          <h6 style="margin: 0; font-size: 0.95rem;">${audit.serviceName}</h6>
          <p style="margin: 0.25rem 0 0 0; font-size: 0.85rem; color: var(--text-muted);">${audit.company}</p>
        </div>
        <span class="audit-status-badge status-${audit.status}">
          ${getStatusText(audit.status)}
        </span>
      </div>
      <div style="margin-top: 0.75rem;">
        <button class="btn-action btn-sm btn-primary" onclick="assignAuditor(${audit.id})" style="margin-left: 0.5rem;">
          تعيين مراجع
        </button>
        <button class="btn-action btn-sm btn-view" onclick="openAuditDetails(${audit.id})">
          التفاصيل
        </button>
      </div>
    </div>
  `).join('');
  
  const adminAssignments = document.getElementById('admin-assignments');
  adminAssignments.innerHTML = `
    <div class="mb-3">
      <label class="form-label">المراجع</label>
      <select class="form-select">
        <option>أحمد العلي</option>
        <option>سارة محمد</option>
        <option>محمد الخالد</option>
        <option>فاطمة السعيد</option>
      </select>
    </div>
    <div class="mb-3">
      <label class="form-label">المراجعة</label>
      <select class="form-select">
        ${auditsData.map(audit => `<option value="${audit.id}">${audit.serviceName} - ${audit.company}</option>`).join('')}
      </select>
    </div>
    <button class="btn-action btn-primary" onclick="assignAuditor()">
      <i class="fas fa-user-plus me-2"></i> تعيين
    </button>
  `;
}

// Helper Functions
function getStatusText(status) {
  const statusMap = {
    'in-progress': 'جارية',
    'pending': 'بانتظار مستندات',
    'completed': 'تمت',
    'closed': 'مغلقة'
  };
  return statusMap[status] || status;
}

function openRequestForm(serviceName = '') {
  const modal = new bootstrap.Modal(document.getElementById('requestServiceModal'));
  if (serviceName) {
    const service = auditServices.find(s => s.name === serviceName);
    if (service) {
      document.getElementById('service-type').value = service.id;
    }
  }
  modal.show();
}

function submitServiceRequest() {
  const form = document.getElementById('requestServiceForm');
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  
  // Get form data
  const formData = {
    serviceType: document.getElementById('service-type').value,
    auditScope: document.getElementById('audit-scope').value,
    companyName: document.getElementById('company-name').value,
    sector: document.getElementById('sector').value,
    companySize: document.getElementById('company-size').value,
    preferredDate: document.getElementById('preferred-date').value,
    paymentMethod: document.getElementById('payment-method').value,
    additionalNotes: document.getElementById('additional-notes').value
  };
  
  // Here you would typically send this to a server
  console.log('Service Request:', formData);
  
  alert('تم إرسال طلب الخدمة بنجاح! سيتم التواصل معك قريباً.');
  
  const modal = bootstrap.Modal.getInstance(document.getElementById('requestServiceModal'));
  modal.hide();
  
  form.reset();
}

function openAuditDetails(auditId) {
  const audit = auditsData.find(a => a.id === auditId);
  if (!audit) return;
  
  document.getElementById('audit-details-title').textContent = audit.serviceName + ' - ' + audit.company;
  
  const content = document.getElementById('audit-details-content');
  content.innerHTML = `
    <div class="row g-4">
      <div class="col-md-6">
        <h6>معلومات المراجعة</h6>
        <table class="table table-bordered">
          <tr>
            <td><strong>نوع الخدمة:</strong></td>
            <td>${audit.serviceName}</td>
          </tr>
          <tr>
            <td><strong>الشركة:</strong></td>
            <td>${audit.company}</td>
          </tr>
          <tr>
            <td><strong>الحالة:</strong></td>
            <td><span class="audit-status-badge status-${audit.status}">${getStatusText(audit.status)}</span></td>
          </tr>
          <tr>
            <td><strong>المراجع:</strong></td>
            <td>${audit.auditor}</td>
          </tr>
          <tr>
            <td><strong>تاريخ البدء:</strong></td>
            <td>${audit.startDate}</td>
          </tr>
          <tr>
            <td><strong>تاريخ الانتهاء المتوقع:</strong></td>
            <td>${audit.expectedEndDate || audit.endDate || 'غير محدد'}</td>
          </tr>
        </table>
      </div>
      <div class="col-md-6">
        <h6>التقدم</h6>
        <div class="audit-progress" style="height: 30px; margin-bottom: 1rem;">
          <div class="audit-progress-bar" style="width: ${audit.progress}%"></div>
        </div>
        <p style="text-align: center; font-weight: 700; color: var(--primary-blue);">${audit.progress}%</p>
        
        <h6 style="margin-top: 1.5rem;">الملاحظات</h6>
        <p>عدد الملاحظات: <strong>${audit.findings}</strong></p>
        <p>عدد التعليقات: <strong>${audit.comments}</strong></p>
      </div>
    </div>
    
    <div style="margin-top: 2rem;">
      <h6>المراحل</h6>
      <div style="margin-top: 1rem;">
        ${timelineStages.map((stage, index) => {
          const currentStageIndex = timelineStages.findIndex(s => s.name === audit.currentStage);
          let className = 'timeline-item';
          if (index < currentStageIndex) className += ' completed';
          else if (index === currentStageIndex) className += ' active';
          
          return `
            <div class="${className}">
              <div class="timeline-dot"></div>
              <div style="display: flex; align-items: center; gap: 0.5rem;">
                <i class="fas ${stage.icon}" style="color: var(--primary-blue);"></i>
                <span style="font-weight: ${index === currentStageIndex ? '700' : '400'};">
                  ${stage.name}
                </span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
  
  const modal = new bootstrap.Modal(document.getElementById('auditDetailsModal'));
  modal.show();
}

function assignAuditor(auditId) {
  if (auditId) {
    alert('سيتم تعيين مراجع للمراجعة #' + auditId);
  } else {
    alert('تم تعيين المراجع بنجاح');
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

