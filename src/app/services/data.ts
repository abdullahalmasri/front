import { Injectable } from '@angular/core';
import { DialogService } from './dialog.service';
import { FileStorageService } from './file-storage.service';
import { TranslationService } from './translation';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  constructor(
    private dialogService: DialogService,
    public fileStorage: FileStorageService,
    private translation: TranslationService
  ) {}
  
  // Utility functions from main.js
  formatTimeWithPeriod(timeStr: string): string {
    if (!timeStr) return '';
    
    const timeMatch = timeStr.match(/(\d{1,2}):(\d{2})/);
    if (!timeMatch) return timeStr;
    
    let hours = parseInt(timeMatch[1]);
    const minutes = timeMatch[2];
    const period = hours >= 12 ? 'مساءً' : 'صباحاً';
    
    if (hours === 0) {
      hours = 12;
    } else if (hours > 12) {
      hours = hours - 12;
    }
    
    return `${hours}:${minutes} ${period}`;
  }

  formatTimeFromDate(date: Date): string {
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

  // File operations
  async downloadFile(nameOrId: string) {
    try {
      let file = await this.fileStorage.getFileByName(nameOrId);
      let fileId = nameOrId;
      
      if (!file) {
        file = await this.fileStorage.getFile(nameOrId);
        if (file) {
          fileId = nameOrId;
        }
      } else {
        fileId = file.id;
      }

      if (!file) {
        await this.dialogService.error(
          this.translation.t('fileNotFound') || 'الملف غير موجود أو منتهي الصلاحية',
          this.translation.t('error')
        );
        return;
      }

      await this.fileStorage.downloadFile(fileId);
      await this.dialogService.success(
        (this.translation.t('fileDownloaded') || 'تم تحميل الملف') + ': ' + file.name,
        this.translation.t('success')
      );
    } catch (error) {
      await this.dialogService.error(
        this.translation.t('downloadError') || 'حدث خطأ أثناء تحميل الملف',
        this.translation.t('error')
      );
    }
  }

  async viewFile(nameOrId: string, type?: string, context?: string) {
    const signatureRequiredFiles: any = {
      'بطاقات_التصويت.pdf': { type: 'voting_card', context: 'general_assembly' },
      'بطاقات التصويت.pdf': { type: 'voting_card', context: 'general_assembly' },
      'محضر_الاجتماع_الاول.pdf': { type: 'board_minutes', context: 'board_of_directors' },
      'محضر_الاجتماع_الثاني.pdf': { type: 'board_minutes', context: 'board_of_directors' },
      'محضر_الاجتماع_الثالث.pdf': { type: 'board_minutes', context: 'board_of_directors' },
      'محضر_اجتماع_1.pdf': { type: 'committee_minutes', context: 'committees' },
      'محضر_اجتماع_2.pdf': { type: 'committee_minutes', context: 'committees' },
    };
    
    const fileInfo = signatureRequiredFiles[nameOrId] || (type && context ? { type, context } : null);
    
    if (fileInfo) {
      // Open signature modal - will be handled by component
      this.openSignatureModal(nameOrId, fileInfo.type, fileInfo.context);
      return { requiresSignature: true, ...fileInfo };
    } else {
      try {
        let file = await this.fileStorage.getFileByName(nameOrId);
        let fileId = nameOrId;
        
        if (!file) {
          file = await this.fileStorage.getFile(nameOrId);
          if (file) {
            fileId = nameOrId;
          }
        } else {
          fileId = file.id;
        }

        if (!file) {
          await this.dialogService.error(
            this.translation.t('fileNotFound') || 'الملف غير موجود أو منتهي الصلاحية',
            this.translation.t('error')
          );
          return { requiresSignature: false };
        }

        await this.fileStorage.viewFile(fileId);
        return { requiresSignature: false };
      } catch (error) {
        await this.dialogService.error(
          this.translation.t('viewError') || 'حدث خطأ أثناء عرض الملف',
          this.translation.t('error')
        );
        return { requiresSignature: false };
      }
    }
  }

  async deleteFile(nameOrId: string): Promise<boolean> {
    const confirmed = await this.dialogService.confirm(
      (this.translation.t('confirmDeleteFile') || 'هل أنت متأكد من حذف') + ': ' + nameOrId + '؟',
      this.translation.t('confirmDelete')
    );
    
    if (confirmed) {
      try {
        await this.fileStorage.deleteFileByName(nameOrId);
        try {
          await this.fileStorage.deleteFile(nameOrId);
        } catch (e) {
          // Ignore if not found as ID
        }
        await this.dialogService.success(
          (this.translation.t('fileDeleted') || 'تم حذف الملف') + ': ' + nameOrId,
          this.translation.t('success')
        );
        return true;
      } catch (error) {
        await this.dialogService.error(
          this.translation.t('deleteError') || 'حدث خطأ أثناء حذف الملف',
          this.translation.t('error')
        );
        return false;
      }
    }
    return false;
  }

  async editFile(name: string) {
    await this.dialogService.info(
      (this.translation.t('editingFile') || 'جاري تعديل') + ': ' + name,
      this.translation.t('info')
    );
  }

  async uploadFile(section: string) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx';
    input.onchange = async (e: any) => {
      const file = e.target.files[0];
      if (file) {
        try {
          const maxSize = 50 * 1024 * 1024; // 50MB
          if (file.size > maxSize) {
            await this.dialogService.warning(
              this.translation.t('fileTooLarge') || 'حجم الملف كبير جداً. الحد الأقصى 50 ميجابايت',
              this.translation.t('warning')
            );
            return;
          }

          let fileId: string;
          try {
            fileId = await this.fileStorage.uploadFile(file, section);
            console.log('File uploaded successfully:', fileId, file.name);
          } catch (error: any) {
            console.error('Error uploading file:', error);
            await this.dialogService.error(
              error.message || this.translation.t('uploadError') || 'حدث خطأ أثناء رفع الملف. قد يكون التخزين المحلي ممتلئاً أو أنك تستخدم وضع التصفح الخاص.',
              this.translation.t('error')
            );
            return;
          }
          
          // Update DOM for specific sections
          if (section === 'structure') {
            // Delete old files first
            const oldFiles = await this.fileStorage.getAllFiles('structure');
            for (const oldFile of oldFiles) {
              await this.fileStorage.deleteFile(oldFile.id);
            }
            
            const container = document.getElementById('structure-file-container');
            if (container) {
              const size = (file.size / 1024 / 1024).toFixed(2);
              const date = new Date().toISOString().split('T')[0];
              const fileIcon = this.getFileIcon(file.type);
              
              container.innerHTML = `
                <div class="file-item" data-file-id="${fileId}">
                  <div class="file-info">
                    <i class="${fileIcon} file-icon"></i>
                    <div class="file-details">
                      <h6>${file.name}</h6>
                      <p>الحجم: ${size} MB | التاريخ: ${date}</p>
                    </div>
                  </div>
                  <div class="file-actions">
                    <button class="btn-action btn-view" onclick="window.dataService.viewFile('${fileId}')" title="عرض">
                      <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${fileId}')" title="تحميل">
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
          } else if (section === 'current-report') {
            // Delete old files first
            const oldFiles = await this.fileStorage.getAllFiles('current-report');
            for (const oldFile of oldFiles) {
              await this.fileStorage.deleteFile(oldFile.id);
            }
            const container = document.getElementById('current-report-container');
            if (container) {
              const size = (file.size / 1024 / 1024).toFixed(2);
              const date = new Date().toISOString().split('T')[0];
              const fileIcon = this.getFileIcon(file.type);
              
              container.innerHTML = `
                <div class="row g-4">
                  <div class="col-md-4" data-file-id="${fileId}">
                    <div class="card file-card-with-actions">
                      <div class="file-card-header">
                        <i class="${fileIcon} file-icon"></i>
                        <span>${file.name}</span>
                      </div>
                      <div class="file-actions mt-3">
                        <button class="btn-action btn-view" onclick="window.dataService.viewFile('${fileId}')" title="عرض">
                          <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${fileId}')" title="تحميل">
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
          } else if (section === 'documents') {
            // For documents section, reload the page component's documents array
            // The component will handle the display
            console.log('File uploaded to documents section:', fileId);
          }
          
          await this.dialogService.success(
            (this.translation.t('fileUploadedSuccessfully') || 'تم رفع الملف بنجاح') + ': ' + file.name,
            this.translation.t('success')
          );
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

  // Toggle section - for governance and committees
  toggleSection(sectionId: string, allSections: string[] = []) {
    const content = document.getElementById(sectionId + '-content');
    const icon = document.getElementById(sectionId + '-icon');
    
    if (!content || !icon) {
      console.error('Section not found:', sectionId);
      return;
    }
    
    const menuItem = icon.closest('.submenu-item');
    
    // Close all other sections first
    if (allSections.length > 0) {
      allSections.forEach(id => {
        if (id !== sectionId) {
          const otherContent = document.getElementById(id + '-content');
          const otherIcon = document.getElementById(id + '-icon');
          if (otherContent && otherContent.classList.contains('show')) {
            otherContent.classList.remove('show');
            if (otherIcon) {
              const otherMenuItem = otherIcon.closest('.submenu-item');
              if (otherMenuItem && otherMenuItem.classList.contains('submenu-item')) {
                otherMenuItem.classList.remove('active');
              }
              otherIcon.classList.remove('fa-chevron-up');
              otherIcon.classList.add('fa-chevron-down');
            }
          }
        }
      });
    }
    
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

  async deleteFileFromList(button: any) {
    const confirmed = await this.dialogService.confirm(
      this.translation.t('confirmDeleteFile') || 'هل أنت متأكد من حذف هذا الملف؟',
      this.translation.t('confirmDelete')
    );
    
    if (confirmed) {
      try {
        const cardWrapper = button.closest('.col-md-4') || button.closest('.file-item');
        const container = cardWrapper?.closest('.row') || cardWrapper?.parentElement;
        const fileId = cardWrapper?.getAttribute('data-file-id');
        const fileName = cardWrapper?.querySelector('span, h6')?.textContent?.trim() || '';

        if (fileId) {
          await this.fileStorage.deleteFile(fileId);
        } else if (fileName) {
          await this.fileStorage.deleteFileByName(fileName);
        }

        if (cardWrapper) {
          cardWrapper.remove();
        }
        
        // Check if container is empty and add upload button
        if (container) {
          const remainingFiles = container.querySelectorAll('.file-item, .col-md-4, [data-file-id]');
          if (remainingFiles.length === 0) {
            // Get container ID to determine section
            const containerId = container.id;
            let section = '';
            let uploadText = 'رفع ملف';
            
            if (containerId === 'matrix-files') {
              section = 'matrix';
              uploadText = 'إضافة ملف جديد';
            } else if (containerId.includes('files')) {
              section = containerId.replace('-files', '');
            }
            
            const uploadButton = section 
              ? `<button class="btn-action btn-upload" onclick="window.dataService.uploadFileToList('${containerId}', '${section}')" style="margin-top: 1rem;">
                   <i class="fas fa-upload me-2"></i> ${uploadText}
                 </button>`
              : '';
            
            container.innerHTML = `
              <div class="no-file-box" style="text-align: center; padding: 2rem; color: var(--text-secondary);">
                <i class="fas fa-file-pdf" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>لا توجد ملفات مرفوعة</p>
                ${uploadButton}
              </div>
            `;
          }
        }
        
        await this.dialogService.success(
          this.translation.t('fileDeletedSuccessfully') || 'تم حذف الملف بنجاح',
          this.translation.t('success')
        );
      } catch (error) {
        await this.dialogService.error(
          this.translation.t('deleteError') || 'حدث خطأ أثناء حذف الملف',
          this.translation.t('error')
        );
      }
    }
  }

  async uploadFileToList(containerId: string, section?: string) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx';
    input.onchange = async (e: any) => {
      const file = e.target.files[0];
      if (file) {
        try {
          const maxSize = 50 * 1024 * 1024; // 50MB
          if (file.size > maxSize) {
            await this.dialogService.warning(
              this.translation.t('fileTooLarge') || 'حجم الملف كبير جداً. الحد الأقصى 50 ميجابايت',
              this.translation.t('warning')
            );
            return;
          }

          const fileId = await this.fileStorage.uploadFile(file, section);
          const size = (file.size / 1024 / 1024).toFixed(2);
          const date = new Date().toISOString().split('T')[0];
          
          const container = document.getElementById(containerId);
          if (!container) return;
          
          // Remove "no-file-box" if it exists
          const noFileBox = container.querySelector('.no-file-box');
          if (noFileBox) {
            noFileBox.remove();
          }
          // Also check for empty message
          const emptyMessage = container.querySelector('.text-center.py-4');
          if (emptyMessage && emptyMessage.textContent?.includes('لا توجد')) {
            emptyMessage.remove();
          }
          
          const isCardLayout = container.classList.contains('row');
          const fileIcon = this.getFileIcon(file.type);
          
          const fileHtml = isCardLayout ? `
            <div class="col-md-4" data-file-id="${fileId}">
              <div class="card file-card-with-actions">
                <div class="file-card-header">
                  <i class="${fileIcon} file-icon"></i>
                  <span>${file.name}</span>
                </div>
                <div class="file-actions mt-3">
                  <button class="btn-action btn-view" onclick="window.dataService.viewFile('${fileId}')" title="عرض">
                    <i class="fas fa-eye"></i>
                  </button>
                  <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${fileId}')" title="تحميل">
                    <i class="fas fa-download"></i>
                  </button>
                  <button class="btn-action btn-delete" onclick="window.dataService.deleteFileFromList(this)" title="حذف">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          ` : `
            <div class="file-item" data-file-id="${fileId}">
              <div class="file-info">
                <i class="${fileIcon} file-icon"></i>
                <div class="file-details">
                  <h6>${file.name}</h6>
                  <p>الحجم: ${size} MB | التاريخ: ${date}</p>
                </div>
              </div>
              <div class="file-actions">
                <button class="btn-action btn-view" onclick="window.dataService.viewFile('${fileId}')" title="عرض">
                  <i class="fas fa-eye"></i>
                </button>
                <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${fileId}')" title="تحميل">
                  <i class="fas fa-download"></i>
                </button>
                <button class="btn-action btn-delete" onclick="window.dataService.deleteFileFromList(this)" title="حذف">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
          `;
          
          container.insertAdjacentHTML('afterbegin', fileHtml);
          await this.dialogService.success(
            (this.translation.t('fileUploadedSuccessfully') || 'تم رفع الملف بنجاح') + ': ' + file.name,
            this.translation.t('success')
          );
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

  async deleteStructureFile() {
    const confirmed = await this.dialogService.confirm('هل أنت متأكد من حذف هذا الملف؟', 'تأكيد الحذف');
    if (confirmed) {
      const container = document.getElementById('structure-file-container');
      if (container) {
        container.innerHTML = `
          <div class="no-file-box">
            <i class="fas fa-file-pdf"></i>
            <p>لا يوجد ملف مرفق</p>
            <button class="btn-action btn-upload" onclick="window.dataService.uploadFile('structure')">
              <i class="fas fa-upload me-2"></i> رفع ملف
            </button>
          </div>
        `;
        await this.dialogService.success('تم حذف الملف بنجاح', 'نجح');
      }
    }
  }

  async deleteCurrentReport() {
    const confirmed = await this.dialogService.confirm(
      this.translation.t('confirmDeleteFile') || 'هل أنت متأكد من حذف هذا الملف؟',
      this.translation.t('confirmDelete')
    );
    if (confirmed) {
      try {
        const container = document.getElementById('current-report-container');
        const fileItem = container?.querySelector('[data-file-id]');
        const fileId = fileItem?.getAttribute('data-file-id');
        
        if (fileId) {
          await this.fileStorage.deleteFile(fileId);
        }
        
        // Also delete by section
        const files = await this.fileStorage.getAllFiles('current-report');
        for (const file of files) {
          await this.fileStorage.deleteFile(file.id);
        }
        
        if (container) {
          container.innerHTML = `
            <div class="no-file-box">
              <i class="fas fa-file-pdf"></i>
              <p>لا يوجد تقرير للعام الحالي</p>
              <button class="btn-action btn-upload" onclick="window.dataService.uploadFile('current-report')">
                <i class="fas fa-upload me-2"></i> رفع تقرير
              </button>
            </div>
          `;
        }
        await this.dialogService.success(
          this.translation.t('fileDeletedSuccessfully') || 'تم حذف الملف بنجاح',
          this.translation.t('success')
        );
      } catch (error) {
        await this.dialogService.error('حدث خطأ أثناء حذف الملف', 'خطأ');
      }
    }
  }

  async loadFilesToContainer(containerId: string, section?: string) {
    try {
      const files = await this.fileStorage.getAllFiles(section);
      const container = document.getElementById(containerId);
      if (!container) return;

      // Clear existing content including "no-file-box"
      container.innerHTML = '';

      if (files.length === 0) {
        // Add "no files" message and upload button if container is empty
        container.innerHTML = `
          <div class="col-12 text-center py-4 no-file-box">
            <p class="text-muted">لا توجد ملفات مرفوعة</p>
            <button class="btn-action btn-upload" onclick="window.dataService.uploadFileToList('${containerId}', '${section}')">
              <i class="fas fa-plus me-2"></i> إضافة ملف جديد
            </button>
          </div>
        `;
        return;
      }

      const isCardLayout = container.classList.contains('row');
      const fileHtml = files.map(file => {
        const size = (file.size / 1024 / 1024).toFixed(2);
        const date = new Date(file.uploadTime).toISOString().split('T')[0];
        const fileIcon = this.getFileIcon(file.type);

        return isCardLayout ? `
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
                <button class="btn-action btn-delete" onclick="window.dataService.deleteFileFromList(this)" title="حذف">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
          </div>
        ` : `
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
              <button class="btn-action btn-delete" onclick="window.dataService.deleteFileFromList(this)" title="حذف">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        `;
      }).join('');

      container.insertAdjacentHTML('afterbegin', fileHtml);
    } catch (error) {
      console.error('Error loading files:', error);
    }
  }

  getFileIcon(mimeType: string): string {
    if (mimeType.includes('pdf')) return 'fas fa-file-pdf';
    if (mimeType.includes('word') || mimeType.includes('document')) return 'fas fa-file-word';
    if (mimeType.includes('excel') || mimeType.includes('spreadsheet')) return 'fas fa-file-excel';
    if (mimeType.includes('powerpoint') || mimeType.includes('presentation')) return 'fas fa-file-powerpoint';
    if (mimeType.includes('image')) return 'fas fa-file-image';
    return 'fas fa-file';
  }

  openSignatureModal(fileName: string, docType: string, context: string) {
    // Remove any existing backdrop first
    const existingBackdrop = document.querySelector('.modal-backdrop');
    if (existingBackdrop) {
      existingBackdrop.remove();
    }
    document.body.classList.remove('modal-open');

    // Create or get modal
    let modalElement = document.getElementById('signatureModal');
    if (!modalElement) {
      // Create modal HTML - simplified version
      const modalHTML = `
        <div class="modal fade" id="signatureModal" tabindex="-1" aria-hidden="true">
          <div class="modal-dialog modal-xl modal-dialog-scrollable">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title">التوقيع الإلكتروني</h5>
                <button type="button" class="btn-close" onclick="window.dataService.closeSignatureModal()" aria-label="Close"></button>
              </div>
              <div class="modal-body">
                <p>ملف: ${fileName}</p>
                <p>نوع المستند: ${docType}</p>
                <p>السياق: ${context}</p>
                <div class="alert alert-info">نافذة التوقيع الإلكتروني - سيتم تطويرها لاحقاً</div>
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" onclick="window.dataService.closeSignatureModal()">إغلاق</button>
                <button type="button" class="btn btn-primary" onclick="alert('تم التوقيع بنجاح'); window.dataService.closeSignatureModal();">اعتماد التوقيع</button>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', modalHTML);
      modalElement = document.getElementById('signatureModal');
    }

    // Show modal using Bootstrap
    if (modalElement) {
      try {
        const bootstrap = (window as any).bootstrap;
        if (bootstrap && bootstrap.Modal) {
          const modal = new bootstrap.Modal(modalElement, {
            backdrop: true,
            keyboard: true
          });
          modal.show();
          
          // Clean up on hide
          modalElement.addEventListener('hidden.bs.modal', () => {
            this.closeSignatureModal();
          });
        } else {
          // Fallback: manually show modal
          modalElement.classList.add('show');
          modalElement.style.display = 'block';
          document.body.classList.add('modal-open');
          const backdrop = document.createElement('div');
          backdrop.className = 'modal-backdrop fade show';
          backdrop.onclick = () => this.closeSignatureModal();
          document.body.appendChild(backdrop);
        }
      } catch (e) {
        this.dialogService.info('فتح نافذة التوقيع الإلكتروني: ' + fileName, 'التوقيع الإلكتروني');
      }
    }
  }

  closeSignatureModal() {
    const modalElement = document.getElementById('signatureModal');
    if (modalElement) {
      const bootstrap = (window as any).bootstrap;
      if (bootstrap && bootstrap.Modal) {
        const modal = bootstrap.Modal.getInstance(modalElement);
        if (modal) {
          modal.hide();
        }
      } else {
        modalElement.classList.remove('show');
        modalElement.style.display = 'none';
      }
    }
    
    // Remove backdrop
    const backdrop = document.querySelector('.modal-backdrop');
    if (backdrop) {
      backdrop.remove();
    }
    document.body.classList.remove('modal-open');
  }
}

// Make DataService available globally for onclick handlers
declare global {
  interface Window {
    dataService: DataService;
  }
}
