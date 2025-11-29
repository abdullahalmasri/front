import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslationService } from '../../services/translation';
import { DataService } from '../../services/data';
import { DialogService } from '../../services/dialog.service';

declare var bootstrap: any;

@Component({
  selector: 'app-governance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './governance.html',
  styleUrl: './governance.css'
})
export class GovernanceComponent implements OnInit, AfterViewInit {
  activeSection = 'structure';
  
  policiesData = {
    board: {
      title: 'سياسات مجلس الإدارة',
      files: []
    },
    committee: {
      title: 'سياسات اللجان',
      files: []
    },
    internal: {
      title: 'السياسات الداخلية',
      files: []
    }
  };

  committeePolicies: any = {
    audit: {
      id: 'audit',
      name: 'لجنة المراجعة',
      icon: 'fa-search-dollar',
      color: 'blue',
      files: {}
    },
    reward: {
      id: 'reward',
      name: 'لجنة المكافآت والترشيحات',
      icon: 'fa-award',
      color: 'green',
      files: {}
    },
    invest: {
      id: 'invest',
      name: 'لجنة الاستثمار',
      icon: 'fa-chart-line',
      color: 'purple',
      files: {}
    },
    exec: {
      id: 'exec',
      name: 'اللجنة التنفيذية',
      icon: 'fa-briefcase',
      color: 'orange',
      files: {}
    }
  };

  expandedCommittees: any = {};
  currentPolicyType = '';

  previousReports: any[] = [];

  constructor(
    public translation: TranslationService,
    public dataService: DataService,
    private dialogService: DialogService
  ) {}

  ngOnInit() {
    // Load previous reports from localStorage
    this.previousReports = JSON.parse(localStorage.getItem('previousReports') || '[]');
    
    // Load committee policies from localStorage if available
    const stored = localStorage.getItem('committeePolicies');
    if (stored) {
      const parsed = JSON.parse(stored);
      // Clear any old files that might have been stored
      Object.keys(parsed).forEach(committeeId => {
        if (parsed[committeeId] && parsed[committeeId].files) {
          // Keep structure but ensure files are empty if they contain old sample data
          const files = parsed[committeeId].files;
          Object.keys(files).forEach(fileType => {
            // Check if file has old sample data (has name but no fileId)
            if (files[fileType] && files[fileType].name && !files[fileType].fileId) {
              // This is likely old sample data, remove it
              delete files[fileType];
            }
          });
        }
      });
      this.committeePolicies = parsed;
      // Save cleaned data back
      localStorage.setItem('committeePolicies', JSON.stringify(this.committeePolicies));
    }
  }

  ngAfterViewInit() {
    // Make component available globally
    (window as any).governanceComponent = this;
    
    // Load previous reports
    this.loadPreviousReports();
    
    // Load files from storage
    this.loadFilesFromStorage();
  }

  async loadFilesFromStorage() {
    // Load structure file
    const structureFiles = await this.dataService.fileStorage.getAllFiles('structure');
    if (structureFiles.length > 0) {
      const file = structureFiles[0]; // Get most recent
      const container = document.getElementById('structure-file-container');
      if (container) {
        const size = (file.size / 1024 / 1024).toFixed(2);
        const date = new Date(file.uploadTime).toISOString().split('T')[0];
        const fileIcon = this.dataService.getFileIcon(file.type);
        
        container.innerHTML = `
          <div class="file-item" data-file-id="${file.id}">
            <div class="file-info">
              <i class="${fileIcon} file-icon"></i>
              <div class="file-details">
                <h6>${file.name}</h6>
                <p>الحجم: ${size} MB | التاريخ: ${date}</p>
              </div>
            </div>
            <div class="file-actions">
              <button class="btn-action btn-view" onclick="window.dataService.viewFile('${file.id}')" title="عرض">
                <i class="fas fa-eye"></i>
              </button>
              <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${file.id}')" title="تحميل">
                <i class="fas fa-download"></i>
              </button>
              <button class="btn-action btn-delete" onclick="window.dataService.deleteStructureFile()" title="حذف">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
          <button class="btn-action btn-upload" onclick="window.dataService.uploadFile('structure')">
            <i class="fas fa-upload me-2"></i> استبدال الملف
          </button>
        `;
      }
    }
    
    // Load current report
    const currentReportFiles = await this.dataService.fileStorage.getAllFiles('current-report');
    if (currentReportFiles.length > 0) {
      const file = currentReportFiles[0];
      const container = document.getElementById('current-report-container');
      if (container) {
        const size = (file.size / 1024 / 1024).toFixed(2);
        const date = new Date(file.uploadTime).toISOString().split('T')[0];
        const fileIcon = this.dataService.getFileIcon(file.type);
        
        container.innerHTML = `
          <div class="row g-4">
            <div class="col-md-4" data-file-id="${file.id}">
              <div class="card file-card-with-actions">
                <div class="file-card-header">
                  <i class="${fileIcon} file-icon"></i>
                  <span>${file.name}</span>
                </div>
                <div class="file-actions mt-3">
                  <button class="btn-action btn-view" onclick="window.dataService.viewFile('${file.id}')" title="عرض">
                    <i class="fas fa-eye"></i>
                  </button>
                  <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${file.id}')" title="تحميل">
                    <i class="fas fa-download"></i>
                  </button>
                  <button class="btn-action btn-delete" onclick="window.dataService.deleteCurrentReport()" title="حذف">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      }
    }
    
    // Load matrix files
    this.dataService.loadFilesToContainer('matrix-files', 'matrix');
  }

  toggleSection(section: string) {
    const allSections = ['structure', 'policies', 'reports', 'matrix'];
    
    // Use DataService toggleSection which handles DOM manipulation
    this.dataService.toggleSection(section, allSections);
    
    // Update activeSection for UI
    if (this.activeSection === section) {
      this.activeSection = '';
    } else {
      this.activeSection = section;
    }
  }

  openPoliciesModal(type: string) {
    if (type === 'committee') {
      this.openCommitteePoliciesModal();
      return;
    }

    this.currentPolicyType = type;
    const policy = (this.policiesData as any)[type];
    if (!policy) return;

    const modalElement = document.getElementById('policiesModal');
    if (!modalElement) return;

    const titleEl = document.getElementById('policiesModalTitle');
    const filesEl = document.getElementById('policiesModalFiles');
    const uploadBtn = document.getElementById('policiesModalUploadBtn');

    if (titleEl) titleEl.textContent = policy.title;
    if (uploadBtn) uploadBtn.setAttribute('data-policy-type', type);

    if (filesEl) {
      if (policy.files.length === 0) {
        filesEl.innerHTML = `
          <div class="text-center text-muted py-4">
            <p>لا توجد ملفات مرفوعة</p>
            <button class="btn btn-primary mt-3" onclick="window.governanceComponent.uploadPolicyFile()">
              <i class="fas fa-upload me-2"></i> رفع ملف جديد
            </button>
          </div>
        `;
      } else {
        const isListLayout = type === 'board' || type === 'internal';
        filesEl.innerHTML = isListLayout ? 
          policy.files.map((file: any) => `
            <div class="file-item">
              <div class="file-info">
                <i class="fas fa-file-pdf file-icon"></i>
                <div class="file-details">
                  <h6>${file.name}</h6>
                  <p>الحجم: ${file.size} | التاريخ: ${file.date}</p>
                </div>
              </div>
              <div class="file-actions">
                <button class="btn-action btn-view" onclick="window.dataService.viewFile('${file.name}')" title="عرض">
                  <i class="fas fa-eye"></i>
                </button>
                <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${file.name}')" title="تحميل">
                  <i class="fas fa-download"></i>
                </button>
                <button class="btn-action btn-delete" onclick="window.dataService.deleteFileFromList(this)" title="حذف">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
          `).join('') :
          policy.files.map((file: any) => `
            <div class="col-md-4">
              <div class="card file-card-with-actions">
                <div class="file-card-header">
                  <i class="fas fa-file-pdf file-icon"></i>
                  <span>${file.name}</span>
                </div>
                <div class="file-actions mt-3">
                  <button class="btn-action btn-view" onclick="window.dataService.viewFile('${file.name}')" title="عرض">
                    <i class="fas fa-eye"></i>
                  </button>
                  <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${file.name}')" title="تحميل">
                    <i class="fas fa-download"></i>
                  </button>
                  <button class="btn-action btn-delete" onclick="window.dataService.deleteFileFromList(this)" title="حذف">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          `).join('');
      }
    }

    const modal = new bootstrap.Modal(modalElement);
    modal.show();
  }

  openCommitteePoliciesModal() {
    const modalElement = document.getElementById('committeePoliciesModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
      
      // Clean up backdrop on hide
      modalElement.addEventListener('hidden.bs.modal', () => {
        const backdrop = document.querySelector('.modal-backdrop');
        if (backdrop) {
          backdrop.remove();
        }
        document.body.classList.remove('modal-open');
      });
    }
  }

  toggleCommitteeFiles(committeeId: string) {
    this.expandedCommittees[committeeId] = !this.expandedCommittees[committeeId];
  }

  getCommitteePoliciesList(): any[] {
    return Object.values(this.committeePolicies);
  }

  getCommitteeFiles(committeeId: string): any[] {
    const committee = (this.committeePolicies as any)[committeeId];
    if (!committee || !committee.files) return [];

    const fileTypeNames: any = {
      'policy': {
        'audit': 'سياسة لجنة المراجعة',
        'reward': 'سياسات لجنة المكافآت والترشيحات',
        'invest': 'سياسات لجنة الاستثمار',
        'exec': 'سياسات اللجنة التنفيذية'
      },
      'board': 'لائحة عمل لجنة المراجعة'
    };

    const files = Object.keys(committee.files).map(fileType => ({
      type: fileType,
      file: committee.files[fileType],
      fileTypeName: fileTypeNames[fileType]?.[committeeId] || fileTypeNames[fileType] || fileType
    }));
    
    return files;
  }

  hasBoardFile(committeeId: string): boolean {
    const files = this.getCommitteeFiles(committeeId);
    return files.some(f => f.type === 'board');
  }

  viewCommitteePolicyFile(committeeId: string, fileType: string) {
    const committee = (this.committeePolicies as any)[committeeId];
    const file = committee?.files?.[fileType];
    if (file) {
      if (file.fileId) {
        this.dataService.viewFile(file.fileId);
      } else {
        this.dataService.viewFile(file.name);
      }
    }
  }

  downloadCommitteePolicyFile(committeeId: string, fileType: string) {
    const committee = (this.committeePolicies as any)[committeeId];
    const file = committee?.files?.[fileType];
    if (file) {
      if (file.fileId) {
        this.dataService.downloadFile(file.fileId);
      } else {
        this.dataService.downloadFile(file.name);
      }
    }
  }

  async deleteCommitteePolicyFile(committeeId: string, fileType: string) {
    const committee = (this.committeePolicies as any)[committeeId];
    const file = committee?.files?.[fileType];
    if (file) {
      const confirmed = await this.dialogService.confirm(
        this.translation.t('confirmDeleteFile') + ': ' + file.name + '؟',
        this.translation.t('confirmDelete'),
        this.translation.t('yes'),
        this.translation.t('cancel')
      );
      if (confirmed) {
        // Delete from storage if fileId exists
        if (file.fileId) {
          try {
            await this.dataService.fileStorage.deleteFile(file.fileId);
          } catch (error) {
            console.error('Error deleting file from storage:', error);
          }
        }
        delete committee.files[fileType];
        localStorage.setItem('committeePolicies', JSON.stringify(this.committeePolicies));
        await this.dialogService.success(this.translation.t('fileDeletedSuccessfully'), this.translation.t('success'));
        // Refresh the modal to update the UI
        this.openCommitteePoliciesModal();
      }
    }
  }

  async uploadCommitteePolicyFile(committeeId: string, fileType: string) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.doc,.docx';
    input.onchange = async (e: any) => {
      const file = e.target.files[0];
      if (file) {
        try {
          // Delete old file if exists
          const committee = (this.committeePolicies as any)[committeeId];
          if (committee && committee.files && committee.files[fileType] && committee.files[fileType].fileId) {
            try {
              await this.dataService.fileStorage.deleteFile(committee.files[fileType].fileId);
            } catch (error) {
              console.error('Error deleting old file:', error);
            }
          }
          
          // Upload new file
          const fileId = await this.dataService.fileStorage.uploadFile(file, `committee-${committeeId}-${fileType}`);
          const size = (file.size / 1024 / 1024).toFixed(2);
          const date = new Date().toISOString().split('T')[0];
          
          if (committee && committee.files) {
            committee.files[fileType] = {
              name: file.name,
              size: size + ' MB',
              date: date,
              fileId: fileId
            };
            localStorage.setItem('committeePolicies', JSON.stringify(this.committeePolicies));
            await this.dialogService.success(
              this.translation.t('fileUploadedSuccessfully') + ': ' + file.name,
              this.translation.t('success')
            );
            // Refresh the modal to update the UI
            this.openCommitteePoliciesModal();
          }
        } catch (error) {
          await this.dialogService.error(
            this.translation.t('uploadError') || 'حدث خطأ أثناء رفع الملف',
            this.translation.t('error')
          );
        }
      }
    };
    input.click();
  }

  async uploadPolicyFile() {
    const uploadBtn = document.getElementById('policiesModalUploadBtn');
    const type = uploadBtn?.getAttribute('data-policy-type') || this.currentPolicyType;
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.doc,.docx';
    input.onchange = async (e: any) => {
      const file = e.target.files[0];
      if (file) {
        try {
          // Upload to storage first
          const fileId = await this.dataService.fileStorage.uploadFile(file, `policy-${type}`);
          
          const size = (file.size / 1024 / 1024).toFixed(2);
          const date = new Date().toISOString().split('T')[0];
          const policy = (this.policiesData as any)[type];
          if (policy && policy.files) {
            policy.files.push({
              name: file.name,
              size: size + ' MB',
              date: date,
              fileId: fileId
            });
            
            // Update modal content without reopening
            const filesEl = document.getElementById('policiesModalFiles');
            if (filesEl) {
              const isListLayout = type === 'board' || type === 'internal';
              filesEl.innerHTML = isListLayout ? 
                policy.files.map((file: any) => `
                  <div class="file-item">
                    <div class="file-info">
                      <i class="fas fa-file-pdf file-icon"></i>
                      <div class="file-details">
                        <h6>${file.name}</h6>
                        <p>الحجم: ${file.size} | التاريخ: ${file.date}</p>
                      </div>
                    </div>
                    <div class="file-actions">
                      <button class="btn-action btn-view" onclick="window.dataService.viewFile('${file.fileId || file.name}')" title="عرض">
                        <i class="fas fa-eye"></i>
                      </button>
                      <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${file.fileId || file.name}')" title="تحميل">
                        <i class="fas fa-download"></i>
                      </button>
                      <button class="btn-action btn-delete" onclick="window.governanceComponent.deletePolicyFileFromModal('${type}', '${file.name}')" title="حذف">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                `).join('') :
                  policy.files.map((file: any) => `
                    <div class="col-md-4">
                      <div class="card file-card-with-actions">
                        <div class="file-card-header">
                          <i class="fas fa-file-pdf file-icon"></i>
                          <span>${file.name}</span>
                        </div>
                        <div class="file-actions mt-3">
                          <button class="btn-action btn-view" onclick="window.dataService.viewFile('${file.fileId || file.name}')" title="عرض">
                            <i class="fas fa-eye"></i>
                          </button>
                          <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${file.fileId || file.name}')" title="تحميل">
                            <i class="fas fa-download"></i>
                          </button>
                          <button class="btn-action btn-delete" onclick="window.governanceComponent.deletePolicyFileFromModal('${type}', '${file.name}')" title="حذف">
                            <i class="fas fa-trash"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  `).join('');
            }
            
            await this.dialogService.success(
              this.translation.t('fileUploadedSuccessfully') + ': ' + file.name,
              this.translation.t('success')
            );
          }
        } catch (error) {
          await this.dialogService.error(
            this.translation.t('uploadError') || 'حدث خطأ أثناء رفع الملف',
            this.translation.t('error')
          );
        }
      }
    };
    input.click();
  }

  async deletePolicyFileFromModal(type: string, fileName: string) {
    const confirmed = await this.dialogService.confirm(
      this.translation.t('confirmDeleteFile') + ': ' + fileName + '؟',
      this.translation.t('confirmDelete')
    );
    
    if (confirmed) {
      const policy = (this.policiesData as any)[type];
      if (policy && policy.files) {
        policy.files = policy.files.filter((f: any) => f.name !== fileName);
        
        // Update modal content
        const filesEl = document.getElementById('policiesModalFiles');
        if (filesEl) {
          if (policy.files.length === 0) {
            filesEl.innerHTML = '<p class="text-center text-muted py-4">لا توجد ملفات مرفوعة</p>';
          } else {
            const isListLayout = type === 'board' || type === 'internal';
            filesEl.innerHTML = isListLayout ? 
              policy.files.map((file: any) => `
                <div class="file-item">
                  <div class="file-info">
                    <i class="fas fa-file-pdf file-icon"></i>
                    <div class="file-details">
                      <h6>${file.name}</h6>
                      <p>الحجم: ${file.size} | التاريخ: ${file.date}</p>
                    </div>
                  </div>
                  <div class="file-actions">
                    <button class="btn-action btn-view" onclick="window.dataService.viewFile('${file.name}')" title="عرض">
                      <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${file.name}')" title="تحميل">
                      <i class="fas fa-download"></i>
                    </button>
                    <button class="btn-action btn-delete" onclick="window.governanceComponent.deletePolicyFileFromModal('${type}', '${file.name}')" title="حذف">
                      <i class="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              `).join('') :
                policy.files.map((file: any) => `
                  <div class="col-md-4">
                    <div class="card file-card-with-actions">
                      <div class="file-card-header">
                        <i class="fas fa-file-pdf file-icon"></i>
                        <span>${file.name}</span>
                      </div>
                      <div class="file-actions mt-3">
                        <button class="btn-action btn-view" onclick="window.dataService.viewFile('${file.name}')" title="عرض">
                          <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${file.name}')" title="تحميل">
                          <i class="fas fa-download"></i>
                        </button>
                        <button class="btn-action btn-delete" onclick="window.governanceComponent.deletePolicyFileFromModal('${type}', '${file.name}')" title="حذف">
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                `).join('');
          }
        }
        
        await this.dialogService.success(
          this.translation.t('fileDeletedSuccessfully') || 'تم حذف الملف بنجاح',
          this.translation.t('success')
        );
      }
    }
  }

  openAddPreviousReportModal() {
    const modalElement = document.getElementById('addPreviousReportModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
      
      // Clean up backdrop on hide
      modalElement.addEventListener('hidden.bs.modal', () => {
        const backdrop = document.querySelector('.modal-backdrop');
        if (backdrop) {
          backdrop.remove();
        }
        document.body.classList.remove('modal-open');
      });
    }
  }

  async submitPreviousReport() {
    const yearInput = document.getElementById('reportYear') as HTMLInputElement;
    const fileInput = document.getElementById('reportFile') as HTMLInputElement;
    
    if (!yearInput?.value || !fileInput?.files?.[0]) {
      await this.dialogService.warning(this.translation.t('enterYearAndUpload'), this.translation.t('warning'));
      return;
    }

    const year = yearInput.value;
    const file = fileInput.files[0];
    const size = (file.size / 1024 / 1024).toFixed(2);

    const report = {
      year,
      fileName: file.name,
      size: size + ' MB',
      date: new Date().toISOString().split('T')[0]
    };

    this.previousReports.push(report);
    localStorage.setItem('previousReports', JSON.stringify(this.previousReports));
    this.loadPreviousReports();

    const modalElement = document.getElementById('addPreviousReportModal');
    if (modalElement) {
      const modal = bootstrap.Modal.getInstance(modalElement);
      if (modal) modal.hide();
    }

    yearInput.value = '';
    fileInput.value = '';
    await this.dialogService.success(this.translation.t('reportAddedSuccessfully'), this.translation.t('success'));
  }

  loadPreviousReports() {
    const container = document.getElementById('previous-reports-files');
    if (!container) return;

    if (this.previousReports.length === 0) {
      container.innerHTML = '<p class="text-center text-muted py-4">لا توجد تقارير سابقة</p>';
      return;
    }

    container.innerHTML = this.previousReports.map((report: any) => `
      <div class="col-md-4">
        <div class="card file-card-with-actions">
          <div class="file-card-header">
            <i class="fas fa-file-pdf file-icon"></i>
            <span>تقرير ${report.year}</span>
          </div>
          <div class="file-actions mt-3">
            <button class="btn-action btn-view" onclick="window.dataService.viewFile('${report.fileName}')" title="عرض">
              <i class="fas fa-eye"></i>
            </button>
            <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${report.fileName}')" title="تحميل">
              <i class="fas fa-download"></i>
            </button>
            <button class="btn-action btn-delete" onclick="window.governanceComponent.deletePreviousReport('${report.year}')" title="حذف">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  async deletePreviousReport(year: string) {
    const confirmed = await this.dialogService.confirm(
      this.translation.t('confirmDeleteReport') + ' ' + year + '؟',
      this.translation.t('confirmDelete'),
      this.translation.t('yes'),
      this.translation.t('cancel')
    );
    if (confirmed) {
      this.previousReports = this.previousReports.filter((r: any) => r.year !== year);
      localStorage.setItem('previousReports', JSON.stringify(this.previousReports));
      this.loadPreviousReports();
      await this.dialogService.success(this.translation.t('reportDeletedSuccessfully'), this.translation.t('success'));
    }
  }
}

// Make component available globally for onclick handlers
declare global {
  interface Window {
    governanceComponent: GovernanceComponent;
  }
}
