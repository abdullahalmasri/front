// Navigation handling
document.addEventListener('DOMContentLoaded', function() {
  // Set active menu item based on current page
  const currentPage = window.location.pathname.split('/').pop();
  const menuItems = document.querySelectorAll('.menu-item');
  
  menuItems.forEach(item => {
    const href = item.getAttribute('href');
    if (href && (href === currentPage || href.includes(currentPage))) {
      item.classList.add('active');
    }
    // Remove active from others
    if (!href || (href !== currentPage && !href.includes(currentPage))) {
      item.classList.remove('active');
    }
  });
  
  // Handle login form submission
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      // Redirect to home page after login
      window.location.href = 'الرئيسية.html';
    });
  }
});

// File download function
function downloadFile(name) {
  alert('جاري تحميل: ' + name);
}

// File upload function
function uploadFile(section) {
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
  if (confirm('هل أنت متأكد من حذف هذا الملف؟')) {
    button.closest('.file-item').remove();
    alert('تم حذف الملف بنجاح');
  }
}

// Upload file to list
function uploadFileToList(containerId) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.pdf,.doc,.docx';
  input.onchange = function(e) {
    const file = e.target.files[0];
    if (file) {
      const size = (file.size / 1024 / 1024).toFixed(2);
      const date = new Date().toISOString().split('T')[0];
      
      const fileHtml = `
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
      
      const container = document.getElementById(containerId);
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

