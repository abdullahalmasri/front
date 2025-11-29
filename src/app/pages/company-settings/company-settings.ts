import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { TranslationService } from '../../services/translation';
import { DataService } from '../../services/data';
import { DialogService } from '../../services/dialog.service';

declare var bootstrap: any;

@Component({
  selector: 'app-company-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './company-settings.html',
  styleUrl: './company-settings.css'
})
export class CompanySettingsComponent implements OnInit, AfterViewInit {
  @ViewChild('form') companyNgForm?: NgForm;
  
  searchTerm = '';
  editIndex = -1;
  companies: any[] = [];
  
  companyForm: any = {
    nameAr: '',
    nameEn: '',
    crNumber: '',
    sharesCount: 0,
    shareholdersCount: 0,
    capital: 0,
    nominalShareValue: 0,
    paidValue: 0,
    address: '',
    logo: '',
    stamp: '',
    administratorEmail: '',
    administratorPhone: '',
    administratorName: '',
    administratorId: '',
    shareholderRelationsPhone: '',
    shareholderRelationsEmail: ''
  };

  logoPreview: string | null = null;
  stampPreview: string | null = null;

  constructor(
    public translation: TranslationService,
    public dataService: DataService,
    private dialogService: DialogService
  ) {}

  ngOnInit() {
    const stored = localStorage.getItem('companies');
    this.companies = stored ? JSON.parse(stored) : [];
    if (this.companies.length === 0) {
      this.companies = [
        {
          nameAr: 'شركة أسس الانظمة الجديدة',
          nameEn: 'ASAS New Systems Company',
          crNumber: '1010123456',
          sharesCount: 5000000,
          shareholdersCount: 1250,
          capital: 50000000,
          nominalShareValue: 10,
          paidValue: 10,
          address: 'الرياض، السعودية',
          logo: '',
          stamp: '',
          administratorEmail: 'admin@asas.com',
          administratorPhone: '+966501234567',
          administratorName: 'أحمد محمد السالم',
          administratorId: '1234567890',
          shareholderRelationsPhone: '+966501234568',
          shareholderRelationsEmail: 'shareholders@asas.com'
        }
      ];
      localStorage.setItem('companies', JSON.stringify(this.companies));
    }
  }

  ngAfterViewInit() {}

  getFilteredCompanies() {
    if (!this.searchTerm) return this.companies;
    const term = this.searchTerm.toLowerCase();
    return this.companies.filter(c => 
      c.nameAr.toLowerCase().includes(term) || 
      c.nameEn.toLowerCase().includes(term) ||
      c.crNumber.includes(term)
    );
  }

  openAddCompanyModal() {
    this.editIndex = -1;
    this.companyForm = {
      nameAr: '',
      nameEn: '',
      crNumber: '',
      sharesCount: 0,
      shareholdersCount: 0,
      capital: 0,
      nominalShareValue: 0,
      paidValue: 0,
      address: '',
      logo: '',
      stamp: '',
      administratorEmail: '',
      administratorPhone: '',
      administratorName: '',
      administratorId: '',
      shareholderRelationsPhone: '',
      shareholderRelationsEmail: ''
    };
    this.logoPreview = null;
    this.stampPreview = null;
    const modalElement = document.getElementById('addCompanyModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
      // Reset file inputs
      setTimeout(() => {
        const logoInput = document.getElementById('companyLogoInput') as HTMLInputElement;
        const stampInput = document.getElementById('companyStampInput') as HTMLInputElement;
        if (logoInput) logoInput.value = '';
        if (stampInput) stampInput.value = '';
      }, 100);
    }
  }

  editCompany(company: any) {
    this.editIndex = this.companies.indexOf(company);
    this.companyForm = { ...company };
    // Set previews if logo/stamp exist
    this.logoPreview = company.logoPreview || null;
    this.stampPreview = company.stampPreview || null;
    const modalElement = document.getElementById('addCompanyModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
      // Don't reset file inputs when editing, keep existing values
    }
  }

  async deleteCompany(company: any) {
    const confirmed = await this.dialogService.confirm('هل أنت متأكد من حذف هذه الشركة؟', 'تأكيد الحذف');
    if (confirmed) {
      const index = this.companies.indexOf(company);
      if (index > -1) {
        this.companies.splice(index, 1);
        localStorage.setItem('companies', JSON.stringify(this.companies));
        await this.dialogService.success('تم حذف الشركة بنجاح', 'نجح');
      }
    }
  }

  async submitCompanyForm() {
    // Get form element by ID for HTML5 validation
    let formElement = document.getElementById('addCompanyForm') as HTMLFormElement;
    if (!formElement) {
      // Try to find form in modal
      const modal = document.getElementById('addCompanyModal');
      const form = modal?.querySelector('form') as HTMLFormElement;
      if (!form) {
        await this.dialogService.error('خطأ في تحميل النموذج', 'خطأ');
        return;
      }
      formElement = form;
    }

    // Check HTML5 validation first
    if (!formElement.checkValidity()) {
      formElement.reportValidity();
      return;
    }

    // Also check Angular form validation if available
    if (this.companyNgForm && !this.companyNgForm.valid) {
      // Mark all fields as touched to show validation errors
      Object.keys(this.companyNgForm.controls).forEach(key => {
        this.companyNgForm?.controls[key].markAsTouched();
      });
      return;
    }

    // Additional validation for numeric fields and trimmed strings
    if (!this.companyForm.nameAr || !this.companyForm.nameAr.trim() ||
        !this.companyForm.nameEn || !this.companyForm.nameEn.trim() ||
        !this.companyForm.crNumber || !this.companyForm.crNumber.trim() ||
        !this.companyForm.address || !this.companyForm.address.trim() ||
        !this.companyForm.sharesCount || this.companyForm.sharesCount <= 0 ||
        !this.companyForm.shareholdersCount || this.companyForm.shareholdersCount <= 0 ||
        !this.companyForm.capital || this.companyForm.capital <= 0 ||
        !this.companyForm.nominalShareValue || this.companyForm.nominalShareValue <= 0 ||
        !this.companyForm.paidValue || this.companyForm.paidValue <= 0 ||
        !this.companyForm.administratorEmail || !this.companyForm.administratorEmail.trim() ||
        !this.companyForm.administratorPhone || !this.companyForm.administratorPhone.trim() ||
        !this.companyForm.administratorName || !this.companyForm.administratorName.trim() ||
        !this.companyForm.administratorId || !this.companyForm.administratorId.trim() ||
        !this.companyForm.shareholderRelationsPhone || !this.companyForm.shareholderRelationsPhone.trim() ||
        !this.companyForm.shareholderRelationsEmail || !this.companyForm.shareholderRelationsEmail.trim()) {
      await this.dialogService.warning('يرجى ملء جميع الحقول المطلوبة بشكل صحيح', 'تحذير');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.companyForm.administratorEmail)) {
      await this.dialogService.warning('يرجى إدخال بريد إلكتروني صحيح لمسؤول الشركة', 'تحذير');
      return;
    }
    if (!emailRegex.test(this.companyForm.shareholderRelationsEmail)) {
      await this.dialogService.warning('يرجى إدخال بريد إلكتروني صحيح لعلاقات المساهمين', 'تحذير');
      return;
    }

    // Save logo and stamp previews if they exist
    const companyData = { ...this.companyForm };
    if (this.logoPreview) {
      companyData.logoPreview = this.logoPreview;
    }
    if (this.stampPreview) {
      companyData.stampPreview = this.stampPreview;
    }

    if (this.editIndex >= 0) {
      this.companies[this.editIndex] = companyData;
    } else {
      this.companies.push(companyData);
    }
    localStorage.setItem('companies', JSON.stringify(this.companies));
    const modalElement = document.getElementById('addCompanyModal');
    if (modalElement) {
      const modal = bootstrap.Modal.getInstance(modalElement);
      if (modal) modal.hide();
    }
    await this.dialogService.success(
      this.editIndex >= 0 ? 'تم تعديل الشركة بنجاح' : 'تم إضافة الشركة بنجاح',
      'نجح'
    );
  }

  async onLogoChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        // Check file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
          await this.dialogService.warning('حجم الملف كبير جداً. الحد الأقصى 5 ميجابايت', 'تحذير');
          event.target.value = '';
          return;
        }
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.logoPreview = e.target.result;
          this.companyForm.logo = file.name;
        };
        reader.readAsDataURL(file);
      } else {
        await this.dialogService.warning('يرجى اختيار ملف صورة', 'تحذير');
        event.target.value = '';
      }
    } else {
      this.logoPreview = null;
      this.companyForm.logo = '';
    }
  }

  async onStampChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        // Check file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
          await this.dialogService.warning('حجم الملف كبير جداً. الحد الأقصى 5 ميجابايت', 'تحذير');
          event.target.value = '';
          return;
        }
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.stampPreview = e.target.result;
          this.companyForm.stamp = file.name;
        };
        reader.readAsDataURL(file);
      } else {
        await this.dialogService.warning('يرجى اختيار ملف صورة', 'تحذير');
        event.target.value = '';
      }
    } else {
      this.stampPreview = null;
      this.companyForm.stamp = '';
    }
  }
}
