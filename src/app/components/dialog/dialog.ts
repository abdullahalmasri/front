import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dialog.html',
  styleUrl: './dialog.scss'
})
export class DialogComponent {
  @Input() title: string = 'تنبيه';
  @Input() message: string = '';
  @Input() type: 'info' | 'success' | 'warning' | 'error' | 'confirm' = 'info';
  @Input() showCancel: boolean = false;
  @Input() confirmText: string = 'موافق';
  @Input() cancelText: string = 'إلغاء';

  onConfirm?: () => void;
  onCancel?: () => void;

  constructor(public activeModal: NgbActiveModal) {}

  getIconClass(): string {
    switch (this.type) {
      case 'success':
        return 'fa-check-circle text-success';
      case 'error':
        return 'fa-exclamation-circle text-danger';
      case 'warning':
        return 'fa-exclamation-triangle text-warning';
      case 'confirm':
        return 'fa-question-circle text-primary';
      default:
        return 'fa-info-circle text-info';
    }
  }

  getConfirmButtonClass(): string {
    switch (this.type) {
      case 'success':
        return 'btn-success';
      case 'error':
        return 'btn-danger';
      case 'warning':
        return 'btn-warning';
      case 'confirm':
        return 'btn-primary';
      default:
        return 'btn-primary';
    }
  }

  confirm() {
    if (this.onConfirm) {
      this.onConfirm();
    } else {
      this.activeModal.close();
    }
  }

  cancel() {
    if (this.onCancel) {
      this.onCancel();
    } else {
      this.activeModal.dismiss();
    }
  }
}

