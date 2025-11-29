import { Injectable } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DialogComponent } from '../components/dialog/dialog';

export interface DialogOptions {
  title?: string;
  message: string;
  type?: 'info' | 'success' | 'warning' | 'error' | 'confirm';
  confirmText?: string;
  cancelText?: string;
  icon?: string;
}

@Injectable({
  providedIn: 'root'
})
export class DialogService {
  constructor(private modalService: NgbModal) {}

  alert(message: string, title: string = 'تنبيه', type: 'info' | 'success' | 'warning' | 'error' = 'info'): Promise<void> {
    return new Promise((resolve) => {
      const modalRef = this.modalService.open(DialogComponent, {
        centered: true,
        backdrop: 'static',
        keyboard: false
      });
      
      modalRef.componentInstance.title = title;
      modalRef.componentInstance.message = message;
      modalRef.componentInstance.type = type;
      modalRef.componentInstance.showCancel = false;
      modalRef.componentInstance.confirmText = 'موافق';
      
      modalRef.componentInstance.onConfirm = () => {
        modalRef.close();
        resolve();
      };
    });
  }

  success(message: string, title: string = 'نجح'): Promise<void> {
    return this.alert(message, title, 'success');
  }

  error(message: string, title: string = 'خطأ'): Promise<void> {
    return this.alert(message, title, 'error');
  }

  warning(message: string, title: string = 'تحذير'): Promise<void> {
    return this.alert(message, title, 'warning');
  }

  info(message: string, title: string = 'معلومة'): Promise<void> {
    return this.alert(message, title, 'info');
  }

  confirm(message: string, title: string = 'تأكيد', confirmText: string = 'نعم', cancelText: string = 'إلغاء'): Promise<boolean> {
    return new Promise((resolve) => {
      const modalRef = this.modalService.open(DialogComponent, {
        centered: true,
        backdrop: 'static',
        keyboard: false
      });
      
      modalRef.componentInstance.title = title;
      modalRef.componentInstance.message = message;
      modalRef.componentInstance.type = 'confirm';
      modalRef.componentInstance.showCancel = true;
      modalRef.componentInstance.confirmText = confirmText;
      modalRef.componentInstance.cancelText = cancelText;
      
      modalRef.componentInstance.onConfirm = () => {
        modalRef.close();
        resolve(true);
      };
      
      modalRef.componentInstance.onCancel = () => {
        modalRef.close();
        resolve(false);
      };
    });
  }
}

