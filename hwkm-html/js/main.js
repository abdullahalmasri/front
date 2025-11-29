// Function to format time with صباحاً/مساءً
function formatTimeWithPeriod(timeStr) {
  if (!timeStr) return '';
  
  // Handle different time formats: "10:00", "14:30", "08:00", etc.
  const timeMatch = timeStr.match(/(\d{1,2}):(\d{2})/);
  if (!timeMatch) return timeStr;
  
  let hours = parseInt(timeMatch[1]);
  const minutes = timeMatch[2];
  const period = hours >= 12 ? 'مساءً' : 'صباحاً';
  
  // Convert to 12-hour format
  if (hours === 0) {
    hours = 12;
  } else if (hours > 12) {
    hours = hours - 12;
  }
  
  return `${hours}:${minutes} ${period}`;
}

// Function to format time from Date object
function formatTimeFromDate(date) {
  if (!date) return '';
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const period = hours >= 12 ? 'مساءً' : 'صباحاً';
  
  let displayHours = hours;
  if (hours === 0) {
    displayHours = 12;
  } else if (hours > 12) {
    displayHours = hours - 12;
  }
  
  const minutesStr = minutes.toString().padStart(2, '0');
  return `${displayHours}:${minutesStr} ${period}`;
}

// Navigation handling
document.addEventListener('DOMContentLoaded', function() {
  // Set active menu item based on current page
  // Only target main menu items, not submenu items
  const currentPage = window.location.pathname.split('/').pop() || window.location.href.split('/').pop();
  const menuItems = document.querySelectorAll('aside.sidebar nav .menu-item');
  
  // Get current page name without query params - handle both Arabic and English
  const currentPageClean = (currentPage || '').split('?')[0];
  
  // Find the matching menu item
  let matchingItem = null;
  
  menuItems.forEach(item => {
    const href = item.getAttribute('href');
    if (href && href !== '#') {
      // Get just the filename from href
      const hrefPage = href.split('/').pop().split('?')[0];
      
      // Check if current page matches the href page (case-sensitive for Arabic)
      if (hrefPage === currentPageClean) {
        matchingItem = item;
      }
    }
  });
  
  // If we found a match, update active classes
  if (matchingItem) {
    // Remove active from all items
    menuItems.forEach(item => {
      item.classList.remove('active');
    });
    // Add active to matching item
    matchingItem.classList.add('active');
  } else {
    // No match found - check if there's already an active item in HTML
    const existingActive = document.querySelector('aside.sidebar nav .menu-item.active');
    if (!existingActive) {
      // Try case-insensitive matching as fallback
      const currentPageLower = currentPageClean.toLowerCase();
      menuItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href && href !== '#') {
          const hrefPage = href.split('/').pop().split('?')[0].toLowerCase();
          if (hrefPage === currentPageLower) {
            matchingItem = item;
          }
        }
      });
      
      if (matchingItem) {
        menuItems.forEach(item => {
          item.classList.remove('active');
        });
        matchingItem.classList.add('active');
      }
    }
  }
  
  // Ensure only one menu item is active at a time
  const activeItems = document.querySelectorAll('aside.sidebar nav .menu-item.active');
  if (activeItems.length > 1) {
    // Keep only the first one
    for (let i = 1; i < activeItems.length; i++) {
      activeItems[i].classList.remove('active');
    }
  }
  
  // Protect the active class from being removed by other scripts
  const protectedActiveItem = document.querySelector('aside.sidebar nav .menu-item.active');
  if (protectedActiveItem) {
    // Store reference
    protectedActiveItem.dataset.isActive = 'true';
    
    // Monitor for accidental removal and restore if needed
    const observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          const target = mutation.target;
          // Only restore if this is the protected item and active was removed
          if (target.dataset.isActive === 'true' && !target.classList.contains('active')) {
            // Use requestAnimationFrame to avoid infinite loops
            requestAnimationFrame(() => {
              if (target.dataset.isActive === 'true' && !target.classList.contains('active')) {
                target.classList.add('active');
              }
            });
          }
        }
      });
    });
    
    observer.observe(protectedActiveItem, {
      attributes: true,
      attributeFilter: ['class']
    });
  }
  
  // Handle login form submission
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      // Redirect to home page after login
      window.location.href = 'الرئيسية.html';
    });
  }
  
  // Open first governance section by default
  const firstSection = document.getElementById('structure-content');
  const firstIcon = document.getElementById('structure-icon');
  const firstMenuItem = firstIcon ? firstIcon.closest('.submenu-item') : null;
  
  if (firstSection && firstIcon && firstMenuItem) {
    firstSection.classList.add('show');
    firstMenuItem.classList.add('active');
    firstIcon.classList.remove('fa-chevron-down');
    firstIcon.classList.add('fa-chevron-up');
  }
  
  // Open first committee section by default
  const firstCommitteeSection = document.getElementById('audit-content');
  const firstCommitteeIcon = document.getElementById('audit-icon');
  const firstCommitteeMenuItem = firstCommitteeIcon ? firstCommitteeIcon.closest('.submenu-item') : null;
  
  if (firstCommitteeSection && firstCommitteeIcon && firstCommitteeMenuItem) {
    firstCommitteeSection.classList.add('show');
    firstCommitteeMenuItem.classList.add('active');
    firstCommitteeIcon.classList.remove('fa-chevron-down');
    firstCommitteeIcon.classList.add('fa-chevron-up');
  }
});

// File download function
function downloadFile(name) {
  // Use window.dataService if available (Angular app)
  if (window.dataService && typeof window.dataService.downloadFile === 'function') {
    window.dataService.downloadFile(name);
    return;
  }
  // Fallback for standalone HTML pages
  const msg = typeof t !== 'undefined' ? t('downloadFile') + ': ' + name : 'جاري تحميل: ' + name;
  alert(msg);
}

// File view function
function viewFile(name, type, context) {
  // Use window.dataService if available (Angular app)
  if (window.dataService && typeof window.dataService.viewFile === 'function') {
    window.dataService.viewFile(name, type, context);
    return;
  }
  
  // Fallback for standalone HTML pages
  // Files that require electronic signature
  const signatureRequiredFiles = {
    // General Assembly - Voting cards
    'بطاقات_التصويت.pdf': { type: 'voting_card', context: 'general_assembly' },
    'بطاقات التصويت.pdf': { type: 'voting_card', context: 'general_assembly' },
    
    // Board of Directors - Meeting minutes
    'محضر_الاجتماع_الاول.pdf': { type: 'board_minutes', context: 'board_of_directors' },
    'محضر_الاجتماع_الثاني.pdf': { type: 'board_minutes', context: 'board_of_directors' },
    'محضر_الاجتماع_الثالث.pdf': { type: 'board_minutes', context: 'board_of_directors' },
    
    // Committees - Meeting minutes
    'محضر_اجتماع_1.pdf': { type: 'committee_minutes', context: 'committees' },
    'محضر_اجتماع_2.pdf': { type: 'committee_minutes', context: 'committees' },
  };
  
  // Check if file requires signature
  const fileInfo = signatureRequiredFiles[name] || (type && context ? { type, context } : null);
  
  if (fileInfo) {
    // Open signature modal instead of separate page
    if (typeof openSignatureModal === 'function') {
      openSignatureModal(name, fileInfo.type, fileInfo.context);
    } else {
      const msg = typeof t !== 'undefined' ? t('viewFile') + ': ' + name : 'جاري عرض: ' + name;
      alert(msg);
    }
  } else {
    // Regular file view (no signature required)
    const msg = typeof t !== 'undefined' ? t('viewFile') + ': ' + name : 'جاري عرض: ' + name;
    alert(msg);
  }
}

// File delete function
function deleteFile(name) {
  // Use window.dataService if available (Angular app)
  if (window.dataService && typeof window.dataService.deleteFile === 'function') {
    window.dataService.deleteFile(name);
    return;
  }
  // Fallback for standalone HTML pages
  const confirmMsg = typeof t !== 'undefined' ? t('deleteConfirm') + ': ' + name + '?' : 'هل أنت متأكد من حذف الملف: ' + name + '؟';
  const successMsg = typeof t !== 'undefined' ? t('fileDeleted') + ': ' + name : 'تم حذف الملف: ' + name;
  if (confirm(confirmMsg)) {
    alert(successMsg);
  }
}

// File edit function
function editFile(name) {
  const msg = typeof t !== 'undefined' ? t('editFile') + ': ' + name : 'جاري تعديل: ' + name;
  alert(msg);
  // TODO: Open file edit modal or redirect to edit page
}

// File upload function
function uploadFile(section) {
  // Use window.dataService if available (Angular app)
  if (window.dataService && typeof window.dataService.uploadFile === 'function') {
    window.dataService.uploadFile(section);
    return;
  }
  // Fallback for standalone HTML pages
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.pdf,.doc,.docx';
  input.onchange = function(e) {
    const file = e.target.files[0];
    if (file) {
      alert('تم رفع الملف بنجاح: ' + file.name);
    }
  };
  input.click();
}

// Toggle section visibility
function toggleSection(sectionId) {
  const content = document.getElementById(sectionId + '-content');
  const icon = document.getElementById(sectionId + '-icon');
  
  if (!content || !icon) {
    console.error('Section not found:', sectionId);
    return;
  }
  
  const menuItem = icon.closest('.submenu-item');
  
  // Close all other sections first
  const allSections = ['structure', 'policies', 'reports', 'matrix', 'audit', 'reward', 'invest', 'exec'];
  allSections.forEach(id => {
    if (id !== sectionId) {
      const otherContent = document.getElementById(id + '-content');
      const otherIcon = document.getElementById(id + '-icon');
      if (otherContent && otherContent.classList.contains('show')) {
        otherContent.classList.remove('show');
        if (otherIcon) {
          const otherMenuItem = otherIcon.closest('.submenu-item');
          // Only remove active from submenu items, not main menu items
          if (otherMenuItem && otherMenuItem.classList.contains('submenu-item')) {
            otherMenuItem.classList.remove('active');
          }
          otherIcon.classList.remove('fa-chevron-up');
          otherIcon.classList.add('fa-chevron-down');
        }
      }
    }
  });
  
  // Toggle current section
  if (content.classList.contains('show')) {
    content.classList.remove('show');
    if (menuItem && menuItem.classList.contains('submenu-item')) {
      menuItem.classList.remove('active');
    }
    icon.classList.remove('fa-chevron-up');
    icon.classList.add('fa-chevron-down');
  } else {
    content.classList.add('show');
    if (menuItem && menuItem.classList.contains('submenu-item')) {
      menuItem.classList.add('active');
    }
    icon.classList.remove('fa-chevron-down');
    icon.classList.add('fa-chevron-up');
  }
}

// Toggle subsection visibility
function toggleSubsection(subsectionId) {
  const content = document.getElementById(subsectionId + '-content');
  const icon = document.getElementById(subsectionId + '-icon');
  
  if (content.classList.contains('show')) {
    content.classList.remove('show');
    if (icon) {
      icon.classList.remove('fa-chevron-up');
      icon.classList.add('fa-chevron-down');
    }
  } else {
    content.classList.add('show');
    if (icon) {
      icon.classList.remove('fa-chevron-down');
      icon.classList.add('fa-chevron-up');
    }
  }
}

// Toggle meetings list
function toggleMeetings(id) {
  const list = document.getElementById(id + '-meetings-list');
  const icon = document.getElementById(id + '-meetings-icon');
  if (!list || !icon) return;
  list.classList.toggle('show');
  icon.classList.toggle('fa-chevron-up');
  icon.classList.toggle('fa-chevron-down');
}

// Toggle meeting details
function toggleMeetingDetails(id) {
  const body = document.getElementById(id + '-body');
  const icon = document.getElementById(id + '-icon');
  if (!body || !icon) return;
  body.classList.toggle('show');
  icon.classList.toggle('fa-chevron-up');
  icon.classList.toggle('fa-chevron-down');
}

// Toggle meeting (for board page)
function toggleMeeting(meetingId) {
  const body = document.getElementById(meetingId + '-body');
  const icon = document.getElementById(meetingId + '-icon');
  
  if (body.classList.contains('show')) {
    body.classList.remove('show');
    if (icon) {
      icon.classList.remove('fa-chevron-up');
      icon.classList.add('fa-chevron-down');
    }
  } else {
    body.classList.add('show');
    if (icon) {
      icon.classList.remove('fa-chevron-down');
      icon.classList.add('fa-chevron-up');
    }
  }
}

// Toggle decisions
function toggleDecisions(meetingId) {
  const list = document.getElementById(meetingId + '-decisions');
  const icon = document.getElementById(meetingId + '-decisions-icon');
  
  if (list.classList.contains('show')) {
    list.classList.remove('show');
    if (icon) {
      icon.classList.remove('fa-chevron-up');
      icon.classList.add('fa-chevron-down');
    }
  } else {
    list.classList.add('show');
    if (icon) {
      icon.classList.remove('fa-chevron-down');
      icon.classList.add('fa-chevron-up');
    }
  }
}

// Delete file from list
function deleteFileFromList(button) {
  // Use window.dataService if available (Angular app)
  if (window.dataService && typeof window.dataService.deleteFileFromList === 'function') {
    window.dataService.deleteFileFromList(button);
    return;
  }
  // Fallback for standalone HTML pages
  if (confirm('هل أنت متأكد من حذف هذا الملف؟')) {
    // Check if it's a card layout or file-item
    const cardWrapper = button.closest('.col-md-4');
    if (cardWrapper) {
      cardWrapper.remove();
    } else {
      button.closest('.file-item').remove();
    }
    alert('تم حذف الملف بنجاح');
  }
}

// Upload file to list
function uploadFileToList(containerId, section) {
  // Use window.dataService if available (Angular app)
  if (window.dataService && typeof window.dataService.uploadFileToList === 'function') {
    window.dataService.uploadFileToList(containerId, section);
    return;
  }
  // Fallback for standalone HTML pages
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.pdf,.doc,.docx';
  input.onchange = function(e) {
    const file = e.target.files[0];
    if (file) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      const date = new Date().toISOString().split('T')[0];
      
      // Check if container uses cards layout (previous-reports-files)
      const container = document.getElementById(containerId);
      const isCardLayout = container && container.classList.contains('row');
      
      const fileHtml = isCardLayout ? `
        <div class="col-md-4">
          <div class="card file-card-with-actions">
            <div class="file-card-header">
              <i class="fas fa-file-pdf file-icon"></i>
              <span>${file.name}</span>
            </div>
            <div class="file-actions mt-3">
              <button class="btn-action btn-view" onclick="viewFile('${file.name}')" title="عرض">
                <i class="fas fa-eye"></i>
              </button>
              <button class="btn-action btn-download" onclick="downloadFile('${file.name}')" title="تحميل">
                <i class="fas fa-download"></i>
              </button>
              <button class="btn-action btn-delete" onclick="deleteFileFromList(this)" title="حذف">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      ` : `
        <div class="file-item">
          <div class="file-info">
            <i class="fas fa-file-pdf file-icon"></i>
            <div class="file-details">
              <h6>${file.name}</h6>
              <p>الحجم: ${size} MB | التاريخ: ${date}</p>
            </div>
          </div>
          <div class="file-actions">
            <button class="btn-action btn-download" onclick="downloadFile('${file.name}')">
              <i class="fas fa-download"></i>
            </button>
            <button class="btn-action btn-delete" onclick="deleteFileFromList(this)">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      `;
      
      container.insertAdjacentHTML('afterbegin', fileHtml);
      alert('تم رفع الملف بنجاح: ' + file.name);
    }
  };
  input.click();
}

// Delete structure file
function deleteStructureFile() {
  if (confirm('هل أنت متأكد من حذف هذا الملف؟')) {
    const container = document.getElementById('structure-file-container');
    container.innerHTML = `
      <div class="no-file-box">
        <i class="fas fa-file-pdf"></i>
        <p>لا يوجد ملف مرفق</p>
        <button class="btn-action btn-upload" onclick="uploadFile('structure')">
          <i class="fas fa-upload me-2"></i> رفع ملف
        </button>
      </div>
    `;
    alert('تم حذف الملف بنجاح');
  }
}

// Delete current report
function deleteCurrentReport() {
  if (confirm('هل أنت متأكد من حذف هذا الملف؟')) {
    const container = document.getElementById('current-report-container');
    container.innerHTML = `
      <div class="no-file-box">
        <i class="fas fa-file-pdf"></i>
        <p>لا يوجد تقرير للعام الحالي</p>
        <button class="btn-action btn-upload" onclick="uploadFile('current-report')">
          <i class="fas fa-upload me-2"></i> رفع تقرير
        </button>
      </div>
    `;
    alert('تم حذف الملف بنجاح');
  }
}

// Open signature modal
function openSignatureModal(fileName, docType, context) {
  // Create or get modal
  let modal = document.getElementById('signatureModal');
  if (!modal) {
    // Create modal HTML
    const modalHTML = `
      <div class="modal fade" id="signatureModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-xl modal-dialog-scrollable">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">التوقيع الإلكتروني</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <div class="row">
                <div class="col-md-7">
                  <div id="signDocContent" style="min-height: 400px; padding: 20px; background: #f8fafc; border-radius: 8px; border: 1px solid #eef2ff;">
                    <h3 id="signDocTitle">المستند</h3>
                    <div id="signDocMeta" style="color: #6b7280; font-size: 13px; margin-bottom: 16px;">جارٍ التحميل...</div>
                    <div id="signDocDescription" style="color: #6b7280; line-height: 1.6; margin-top: 16px;">
                      <p>يرجى مراجعة المستند والتوقيع عليه.</p>
                    </div>
                    <div id="signVotingOptions" style="display:none;margin-top:20px;">
                      <div style="margin-bottom:12px;font-weight:600;color:#1e293b;font-size:14px;">يرجى التصويت على جميع القرارات:</div>
                      <div id="signDecisionsList" style="display:flex;flex-direction:column;gap:12px;">
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-md-5">
                  <h4 style="margin-bottom: 6px; font-size: 22px;">التوقيع الإلكتروني</h4>
                  <div class="small" style="font-size: 13px; color: #6b7280; margin-bottom: 10px;">اختر طريقة التوثيق</div>
                  <div class="methods" id="signMethods" style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin: 10px 0;">
                    <div class="method active" data-method="manual" style="padding: 8px; border-radius: 8px; background: #f1f5ff; border: 1px solid #e1e9ff; text-align: center; cursor: pointer; font-weight: 600; font-size: 13px; color: #3b4b68;">توقيع يدوي</div>
                    <div class="method" data-method="upload-image" style="padding: 8px; border-radius: 8px; background: #f1f5ff; border: 1px solid #e1e9ff; text-align: center; cursor: pointer; font-weight: 600; font-size: 13px; color: #3b4b68;">رفع توقيع كصورة</div>
                    <div class="method" data-method="nafath" style="padding: 8px; border-radius: 8px; background: #f1f5ff; border: 1px solid #e1e9ff; text-align: center; cursor: pointer; font-weight: 600; font-size: 13px; color: #3b4b68;">نفاذ</div>
                    <div class="method" data-method="otp" style="padding: 8px; border-radius: 8px; background: #f1f5ff; border: 1px solid #e1e9ff; text-align: center; cursor: pointer; font-weight: 600; font-size: 13px; color: #3b4b68;">OTP</div>
                  </div>
                  <div class="upload" id="uploadSection" style="margin-top: 10px; text-align: center; display: none;">
                    <label style="cursor: pointer; color: #0b74ff; font-weight: 600;">
                      رفع توقيع كصورة
                      <input type="file" id="uploadSig" accept="image/*" style="display: none;">
                    </label>
                  </div>
                  <div class="otp-section" id="otpSection" style="margin-top: 10px; display: none; padding: 0 10px;">
                    <input type="tel" class="otp-input" id="phoneInput" placeholder="05xxxxxxxx" maxlength="10" style="width: 100%; padding: 10px; border: 2px solid #e1e9ff; border-radius: 8px; text-align: center; font-size: 16px; direction: ltr; box-sizing: border-box;">
                    <button class="send-otp-btn" id="sendOtpBtn" style="width: 100%; margin-top: 8px; padding: 10px; background: #0b74ff; color: #fff; border: 0; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 14px;">إرسال رمز التحقق</button>
                  </div>
                  <div class="info-box" id="infoBox" style="margin-top: 10px; padding: 10px; background: #f1f5ff; border-radius: 8px; text-align: center; color: #0b74ff; font-size: 13px; display: none;"></div>
                  <div class="signature-box" style="border: 2px dashed #cfd9f0; border-radius: 12px; background: #fff; height: 220px; display: flex; flex-direction: column; padding: 10px; margin-top: 10px;">
                    <canvas id="signCanvas" style="flex: 1; width: 100%; cursor: crosshair; touch-action: none;"></canvas>
                    <div class="actions" style="display: flex; gap: 10px; margin-top: 10px;">
                      <button class="btn ghost" id="signClearBtn" style="padding: 10px; border-radius: 8px; border: 0; cursor: pointer; font-weight: 600; background: #eef3ff; color: #0b74ff; flex: 1;">مسح</button>
                      <button class="btn ghost" id="signFillBtn" style="padding: 10px; border-radius: 8px; border: 0; cursor: pointer; font-weight: 600; background: #eef3ff; color: #0b74ff; flex: 1;">توقيع تجريبي</button>
                      <button class="btn primary" id="signConfirmBtn" style="padding: 10px; border-radius: 8px; border: 0; cursor: pointer; font-weight: 600; background: #0b74ff; color: #fff; flex: 1;">اعتماد</button>
                    </div>
                  </div>
                  <div class="small" style="margin-top: 12px; font-size: 13px; color: #6b7280;">الحالة: <strong id="signStatusText">بانتظار التوقيع</strong></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    modal = document.getElementById('signatureModal');
    
    // Initialize signature canvas
    const canvas = document.getElementById('signCanvas');
    const ctx = canvas.getContext('2d');
    const uploadSection = document.getElementById('uploadSection');
    const otpSection = document.getElementById('otpSection');
    const infoBox = document.getElementById('infoBox');
    const phoneInput = document.getElementById('phoneInput');
    const sendOtpBtn = document.getElementById('sendOtpBtn');
    const state = document.getElementById('signStatusText');
    let draw = false, lastX = 0, lastY = 0;
    let currentMethod = 'manual';
    let canvasEnabled = true;
    
    function resize() {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      ctx.scale(ratio, ratio);
      ctx.lineWidth = 2.4;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#0b74ff';
    }
    
    setTimeout(resize, 50);
    window.addEventListener('resize', resize);
    
    function pos(e) {
      const r = canvas.getBoundingClientRect();
      return e.touches ? [e.touches[0].clientX - r.left, e.touches[0].clientY - r.top] : [e.clientX - r.left, e.clientY - r.top];
    }
    
    function start(e) {
      if (!canvasEnabled) return;
      draw = true;
      [lastX, lastY] = pos(e);
    }
    
    function end() {
      draw = false;
    }
    
    function move(e) {
      if (!draw || !canvasEnabled) return;
      const [x, y] = pos(e);
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(x, y);
      ctx.stroke();
      [lastX, lastY] = [x, y];
    }
    
    canvas.addEventListener('mousedown', start);
    canvas.addEventListener('mousemove', move);
    canvas.addEventListener('mouseup', end);
    canvas.addEventListener('mouseleave', end);
    canvas.addEventListener('touchstart', start, {passive: false});
    canvas.addEventListener('touchmove', move, {passive: false});
    canvas.addEventListener('touchend', end);
    
    // CLEAR
    document.getElementById('signClearBtn').onclick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      state.innerText = 'بانتظار التوقيع';
    };
    
    // SAMPLE
    document.getElementById('signFillBtn').onclick = () => {
      if (currentMethod === 'manual') {
        ctx.font = '34px serif';
        ctx.fillStyle = '#0b74ff';
        ctx.fillText('محمد', 20, 90);
        state.innerText = 'توقيع تجريبي';
      }
    };
    
    // METHOD SELECTION
    document.querySelectorAll('.method').forEach(m => {
      m.onclick = () => {
        document.querySelectorAll('.method').forEach(x => x.classList.remove('active'));
        m.classList.add('active');
        currentMethod = m.dataset.method;
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        state.innerText = 'بانتظار التوقيع';
        
        // Handle different methods
        if (currentMethod === 'manual') {
          canvasEnabled = true;
          canvas.classList.remove('disabled');
          uploadSection.style.display = 'none';
          otpSection.style.display = 'none';
          infoBox.style.display = 'none';
          document.getElementById('signClearBtn').disabled = false;
          document.getElementById('signFillBtn').disabled = false;
        } else if (currentMethod === 'upload-image') {
          canvasEnabled = false;
          canvas.classList.add('disabled');
          uploadSection.style.display = 'block';
          otpSection.style.display = 'none';
          infoBox.style.display = 'none';
          document.getElementById('signClearBtn').disabled = true;
          document.getElementById('signFillBtn').disabled = true;
        } else if (currentMethod === 'nafath') {
          canvasEnabled = false;
          canvas.classList.add('disabled');
          uploadSection.style.display = 'none';
          otpSection.style.display = 'none';
          infoBox.style.display = 'block';
          infoBox.innerText = 'سيتم التوثيق عبر تطبيق نفاذ الوطني';
          document.getElementById('signClearBtn').disabled = true;
          document.getElementById('signFillBtn').disabled = true;
        } else if (currentMethod === 'otp') {
          canvasEnabled = false;
          canvas.classList.add('disabled');
          uploadSection.style.display = 'none';
          otpSection.style.display = 'block';
          infoBox.style.display = 'none';
          document.getElementById('signClearBtn').disabled = true;
          document.getElementById('signFillBtn').disabled = true;
        }
      };
    });
    
    // UPLOAD IMAGE
    document.getElementById('uploadSig').onchange = e => {
      const file = e.target.files[0];
      if (!file) return;
      const img = new Image();
      const reader = new FileReader();
      reader.onload = ev => {
        img.onload = () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          const s = Math.min(canvas.width / img.width, canvas.height / img.height);
          const w = img.width * s, h = img.height * s;
          ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
          state.innerText = 'تم رفع التوقيع';
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    };
    
    // SEND OTP
    sendOtpBtn.onclick = () => {
      const phone = phoneInput.value;
      if (!phone || phone.length < 10) {
        alert('الرجاء إدخال رقم جوال صحيح');
        return;
      }
      state.innerText = 'جاري إرسال رمز التحقق...';
      setTimeout(() => {
        state.innerText = 'تم إرسال الرمز إلى ' + phone;
      }, 1000);
    };
    
    // CONFIRM - Store original handler
    let originalConfirmHandler = () => {
      // Check if voting is required
      if (window.signDocType === 'voting_card') {
        const allVoted = Object.values(window.signVotes || {}).every(vote => vote !== null);
        if (!allVoted) {
          alert('يرجى التصويت على جميع القرارات قبل التوقيع');
          return;
        }
      }
      
      const method = document.querySelector('.method.active').dataset.method;
      state.innerText = 'جاري الاعتماد...';
      
      let signatureData = null;
      
      // Get signature data based on method
      if (method === 'upload-image' || method === 'manual') {
        signatureData = canvas.toDataURL('image/png');
      } else if (method === 'otp' || method === 'nafath') {
        // For OTP and Nafath, we'll use a placeholder or the method name
        signatureData = 'method:' + method;
      }
      
      const votes = window.signVotes || {};
      
      setTimeout(() => {
        state.innerText = 'تم التوقيع (' + method + ')';
        
        const signatureRecord = {
          fileName: window.signFileName,
          docType: window.signDocType,
          context: window.signContext,
          signature: signatureData,
          method: method,
          votes: window.signDocType === 'voting_card' ? votes : null,
          user: 'أحمد محمد السالم',
          timestamp: new Date().toISOString(),
          signed: true
        };
        
        const storageKey = `signature_${window.signFileName}_${window.signContext}`;
        localStorage.setItem(storageKey, JSON.stringify(signatureRecord));
        
        let signaturesList = JSON.parse(localStorage.getItem('signatures_list') || '[]');
        signaturesList.push({
          key: storageKey,
          fileName: window.signFileName,
          docType: window.signDocType,
          context: window.signContext,
          timestamp: signatureRecord.timestamp
        });
        localStorage.setItem('signatures_list', JSON.stringify(signaturesList));
        
        setTimeout(() => {
          bootstrap.Modal.getInstance(modal).hide();
          alert('تم التوقيع بنجاح');
        }, 1500);
      }, 900);
    };
    
    document.getElementById('signConfirmBtn').onclick = originalConfirmHandler;
  }
  
  // Set document info
  window.signFileName = fileName;
  window.signDocType = docType;
  window.signContext = context;
  window.signVotes = {};
  
  const docTitles = {
    'voting_card': 'بطاقة التصويت',
    'board_minutes': 'محضر مجلس الإدارة',
    'committee_minutes': 'محضر اللجنة'
  };
  
  const docDescriptions = {
    'voting_card': 'بطاقة التصويت - يرجى اختيار موافقة أو رفض أو امتناع ثم التوقيع',
    'board_minutes': 'محضر اجتماع مجلس الإدارة - يرجى مراجعة المحضر والموافقة عليه ثم التوقيع',
    'committee_minutes': 'محضر اجتماع اللجنة - يرجى مراجعة المحضر والموافقة عليه ثم التوقيع'
  };
  
  document.getElementById('signDocTitle').textContent = docTitles[docType] || fileName;
  document.getElementById('signDocMeta').textContent = `الملف: ${fileName}`;
  document.getElementById('signDocDescription').innerHTML = `<p>${docDescriptions[docType] || 'يرجى مراجعة المستند والتوقيع عليه.'}</p>`;
  
  // Show voting options for voting cards
  if (docType === 'voting_card') {
    document.getElementById('signVotingOptions').style.display = 'block';
    const decisionsList = document.getElementById('signDecisionsList');
    const sampleDecisions = [
      { id: 1, title: 'قرار ١: الموافقة على التقرير المالي للعام 2024' },
      { id: 2, title: 'قرار ٢: انتخاب أعضاء مجلس الإدارة الجدد' },
      { id: 3, title: 'قرار ٣: الموافقة على توزيع الأرباح' },
      { id: 4, title: 'قرار ٤: تعديل النظام الأساسي للشركة' }
    ];
    
    decisionsList.innerHTML = sampleDecisions.map(decision => `
      <div style="margin-bottom:12px;padding:12px;background:#f8fafc;border-radius:8px;border:1px solid #eef2ff">
        <div style="font-weight:600;margin-bottom:8px;color:#1e293b;font-size:14px">${decision.title}</div>
        <div style="display:flex;gap:8px">
          <div class="sign-vote-option approve" data-decision-id="${decision.id}" data-vote="approve" style="flex:1;padding:8px;border-radius:6px;border:1px solid #eef2ff;text-align:center;cursor:pointer;font-size:12px">موافق</div>
          <div class="sign-vote-option reject" data-decision-id="${decision.id}" data-vote="reject" style="flex:1;padding:8px;border-radius:6px;border:1px solid #eef2ff;text-align:center;cursor:pointer;font-size:12px">غير موافق</div>
          <div class="sign-vote-option abstain" data-decision-id="${decision.id}" data-vote="abstain" style="flex:1;padding:8px;border-radius:6px;border:1px solid #eef2ff;text-align:center;cursor:pointer;font-size:12px">امتنع</div>
        </div>
      </div>
    `).join('');
    
    window.signVotes = {};
    sampleDecisions.forEach(d => window.signVotes[d.id] = null);
    
    decisionsList.querySelectorAll('.sign-vote-option').forEach(option => {
      option.addEventListener('click', () => {
        const decisionId = parseInt(option.dataset.decisionId);
        const vote = option.dataset.vote;
        option.parentElement.querySelectorAll('.sign-vote-option').forEach(opt => {
          opt.classList.remove('active');
          opt.style.background = '';
          opt.style.color = '';
        });
        option.classList.add('active');
        if (vote === 'approve') {
          option.style.background = '#10b981';
          option.style.color = '#fff';
        } else if (vote === 'reject') {
          option.style.background = '#ef4444';
          option.style.color = '#fff';
        } else {
          option.style.background = '#f59e0b';
          option.style.color = '#fff';
        }
        window.signVotes[decisionId] = vote;
      });
    });
    
    // Update confirm button to check votes
    const confirmBtn = document.getElementById('signConfirmBtn');
    const originalHandler = confirmBtn.onclick;
    confirmBtn.onclick = function() {
      const allVoted = Object.values(window.signVotes).every(vote => vote !== null);
      if (!allVoted) {
        alert('يرجى التصويت على جميع القرارات قبل التوقيع');
        return;
      }
      if (originalHandler) originalHandler();
    };
  } else {
    document.getElementById('signVotingOptions').style.display = 'none';
  }
  
  // Clear canvas and reset status
  const canvas = document.getElementById('signCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  const statusText = document.getElementById('signStatusText');
  if (statusText) {
    statusText.innerText = 'بانتظار التوقيع';
  }
  
  // Show modal
  const bsModal = new bootstrap.Modal(modal);
  bsModal.show();
}

