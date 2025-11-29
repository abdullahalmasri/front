import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslationService } from '../../services/translation';
import { DataService } from '../../services/data';
import { DialogService } from '../../services/dialog.service';

declare var bootstrap: any;

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class UsersComponent implements OnInit, AfterViewInit {
  users: any[] = [];
  searchTerm = '';
  totalShares = 5000000;
  
  allSystemPermissions = [
    // General Assembly
    { id: 'view-assembly', label: 'الاطلاع على الجمعية العمومية', category: 'الجمعية العمومية' },
    { id: 'create-assembly', label: 'إنشاء جمعية', category: 'الجمعية العمومية' },
    { id: 'edit-assembly', label: 'تعديل الجمعية', category: 'الجمعية العمومية' },
    { id: 'delete-assembly', label: 'حذف الجمعية', category: 'الجمعية العمومية' },
    { id: 'view-invitation', label: 'الاطلاع على دعوة الجمعية', category: 'الجمعية العمومية' },
    { id: 'view-assembly-files', label: 'الاطلاع على ملفات الجمعية', category: 'الجمعية العمومية' },
    { id: 'view-voting-card', label: 'الاطلاع على بطاقة التصويت', category: 'الجمعية العمومية' },
    { id: 'sign-assembly-files', label: 'التوقيع على ملفات الجمعية', category: 'الجمعية العمومية' },
    
    // Board of Directors
    { id: 'view-board', label: 'الاطلاع على مجلس الإدارة', category: 'مجلس الإدارة' },
    { id: 'create-board-meeting', label: 'إنشاء اجتماع مجلس إدارة', category: 'مجلس الإدارة' },
    { id: 'edit-board-meeting', label: 'تعديل اجتماع مجلس إدارة', category: 'مجلس الإدارة' },
    { id: 'delete-board-meeting', label: 'حذف اجتماع مجلس إدارة', category: 'مجلس الإدارة' },
    { id: 'view-board-minutes', label: 'الاطلاع على محضر مجلس الإدارة', category: 'مجلس الإدارة' },
    { id: 'view-board-supporting-files', label: 'الاطلاع على الملفات الداعمة لمجلس الإدارة', category: 'مجلس الإدارة' },
    { id: 'sign-board-files', label: 'التوقيع على ملفات مجلس الإدارة', category: 'مجلس الإدارة' },
    
    // Committees
    { id: 'view-committees', label: 'الاطلاع على اللجان', category: 'اللجان' },
    { id: 'view-committee-audit', label: 'الاطلاع على لجنة المراجعة', category: 'اللجان' },
    { id: 'view-committee-reward', label: 'الاطلاع على لجنة المكافآت والترشيحات', category: 'اللجان' },
    { id: 'view-committee-invest', label: 'الاطلاع على لجنة الاستثمار', category: 'اللجان' },
    { id: 'view-committee-exec', label: 'الاطلاع على اللجنة التنفيذية', category: 'اللجان' },
    { id: 'create-committee-meeting', label: 'إنشاء اجتماع لجنة', category: 'اللجان' },
    { id: 'edit-committee-meeting', label: 'تعديل اجتماع لجنة', category: 'اللجان' },
    { id: 'delete-committee-meeting', label: 'حذف اجتماع لجنة', category: 'اللجان' },
    { id: 'view-committee-minutes', label: 'الاطلاع على محضر اللجنة', category: 'اللجان' },
    { id: 'view-committee-supporting-files', label: 'الاطلاع على الملفات الداعمة للجنة', category: 'اللجان' },
    
    // Governance
    { id: 'view-governance', label: 'الاطلاع على الحوكمة', category: 'الحوكمة' },
    { id: 'view-organizational-structure', label: 'الاطلاع على الهيكل التنظيمي', category: 'الحوكمة' },
    { id: 'view-policies', label: 'الاطلاع على السياسات واللوائح', category: 'الحوكمة' },
    { id: 'view-board-report', label: 'الاطلاع على تقرير المجلس', category: 'الحوكمة' },
    { id: 'view-permissions-matrix', label: 'الاطلاع على مصفوفة الصلاحيات', category: 'الحوكمة' },
    { id: 'edit-policies', label: 'تعديل السياسات واللوائح', category: 'الحوكمة' },
    
    // Reports
    { id: 'view-reports', label: 'الاطلاع على التقارير', category: 'التقارير' },
    { id: 'create-report', label: 'إنشاء تقرير', category: 'التقارير' },
    { id: 'edit-report', label: 'تعديل تقرير', category: 'التقارير' },
    { id: 'delete-report', label: 'حذف تقرير', category: 'التقارير' },
    
    // Internal Audit
    { id: 'view-internal-audit', label: 'الاطلاع على المراجعة الداخلية', category: 'المراجعة الداخلية' },
    { id: 'create-internal-audit', label: 'إنشاء مراجعة داخلية', category: 'المراجعة الداخلية' },
    { id: 'edit-internal-audit', label: 'تعديل مراجعة داخلية', category: 'المراجعة الداخلية' },
    
    // Risk Management
    { id: 'view-risk-management', label: 'الاطلاع على إدارة المخاطر', category: 'إدارة المخاطر' },
    { id: 'create-risk-management', label: 'إنشاء إدارة مخاطر', category: 'إدارة المخاطر' },
    { id: 'edit-risk-management', label: 'تعديل إدارة مخاطر', category: 'إدارة المخاطر' },
    
    // Users Management
    { id: 'view-users', label: 'عرض المستخدمين', category: 'إدارة المستخدمين' },
    { id: 'create-user', label: 'إضافة مستخدم', category: 'إدارة المستخدمين' },
    { id: 'edit-user', label: 'تعديل مستخدم', category: 'إدارة المستخدمين' },
    { id: 'delete-user', label: 'حذف مستخدم', category: 'إدارة المستخدمين' }
  ];

  editIndex = -1;
  userForm = {
    fullName: '',
    email: '',
    phone: '',
    role: '',
    shares: 0,
    committee: '',
    isBoardMember: false
  };

  constructor(
    public translation: TranslationService,
    public dataService: DataService,
    private dialogService: DialogService
  ) {}

  ngOnInit() {
    const stored = localStorage.getItem('users');
    this.users = stored ? JSON.parse(stored) : [];
    if (this.users.length === 0) {
      this.initializeSampleData();
    }
  }

  ngAfterViewInit() {
    (window as any).usersComponent = this;
  }

  initializeSampleData() {
    this.users = [
      {
        fullName: 'أحمد محمد السالم',
        email: 'ahmed.salem@example.com',
        phone: '+966501234567',
        role: 'admin',
        shares: 500000,
        permissions: { default: {}, custom: {} }
      },
      {
        fullName: 'سارة أحمد الخالدي',
        email: 'sara.khaldi@example.com',
        phone: '+966502345678',
        role: 'board_member',
        shares: 300000,
        permissions: { default: {}, custom: {} }
      }
    ];
    localStorage.setItem('users', JSON.stringify(this.users));
  }

  getFilteredUsers() {
    if (!this.searchTerm) return this.users;
    const term = this.searchTerm.toLowerCase();
    return this.users.filter(u => 
      u.fullName.toLowerCase().includes(term) || 
      u.email.toLowerCase().includes(term)
    );
  }

  getPercentage(shares: number): string {
    return ((shares / this.totalShares) * 100).toFixed(2);
  }

  getRoleName(role: string): string {
    const roles: any = {
      'admin': 'مدير',
      'board_chairman': 'رئيس مجلس الإدارة',
      'ceo': 'رئيس تنفيذي',
      'board_member': 'عضو مجلس إدارة',
      'shareholder': 'مساهم',
      'committee_member': 'عضو لجنة',
      'viewer': 'مشاهد'
    };
    return roles[role] || role;
  }

  openAddUserModal() {
    this.editIndex = -1;
    this.userForm = {
      fullName: '',
      email: '',
      phone: '',
      role: '',
      shares: 0,
      committee: '',
      isBoardMember: false
    };
    const modalElement = document.getElementById('addUserModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
      // Switch to first tab
      const firstTab = document.getElementById('user-info-tab');
      if (firstTab) {
        const tab = new bootstrap.Tab(firstTab);
        tab.show();
      }
    }
    this.loadPermissionsForRole('');
  }

  updatePermissionsBasedOnRole() {
    const role = this.userForm.role;
    const committeeDiv = document.getElementById('committeeSelectionDiv');
    const isBoardMemberDiv = document.getElementById('isBoardMemberDiv');
    
    if (committeeDiv && isBoardMemberDiv) {
      if (role === 'committee_member') {
        committeeDiv.style.display = 'block';
        isBoardMemberDiv.style.display = 'block';
      } else {
        committeeDiv.style.display = 'none';
        isBoardMemberDiv.style.display = 'none';
      }
    }
    
    this.loadPermissionsForRole(role);
  }

  getDefaultPermissionsForRole(role: string, committee: string, isBoardMember: boolean): any {
    const defaultPerms: any = {};
    const allPermIds = this.allSystemPermissions.map(p => p.id);
    
    switch(role) {
      case 'board_chairman':
      case 'admin':
        allPermIds.forEach(permId => {
          defaultPerms[permId] = true;
        });
        break;
      case 'ceo':
        defaultPerms['view-assembly'] = true;
        defaultPerms['view-invitation'] = true;
        defaultPerms['view-assembly-files'] = true;
        defaultPerms['view-board'] = true;
        defaultPerms['view-board-minutes'] = true;
        defaultPerms['view-board-supporting-files'] = true;
        defaultPerms['view-committees'] = true;
        defaultPerms['view-committee-audit'] = true;
        defaultPerms['view-committee-reward'] = true;
        defaultPerms['view-committee-invest'] = true;
        defaultPerms['view-committee-exec'] = true;
        defaultPerms['view-committee-minutes'] = true;
        defaultPerms['view-committee-supporting-files'] = true;
        defaultPerms['view-governance'] = true;
        defaultPerms['view-organizational-structure'] = true;
        defaultPerms['view-policies'] = true;
        defaultPerms['view-board-report'] = true;
        defaultPerms['view-permissions-matrix'] = true;
        defaultPerms['view-reports'] = true;
        defaultPerms['view-internal-audit'] = true;
        defaultPerms['view-risk-management'] = true;
        defaultPerms['view-users'] = true;
        break;
      case 'board_member':
        defaultPerms['view-governance'] = true;
        defaultPerms['view-organizational-structure'] = true;
        defaultPerms['view-policies'] = true;
        defaultPerms['view-board-report'] = true;
        defaultPerms['view-permissions-matrix'] = true;
        defaultPerms['view-board'] = true;
        defaultPerms['view-board-minutes'] = true;
        defaultPerms['view-board-supporting-files'] = true;
        defaultPerms['view-committees'] = true;
        defaultPerms['view-committee-audit'] = true;
        defaultPerms['view-committee-reward'] = true;
        defaultPerms['view-committee-invest'] = true;
        defaultPerms['view-committee-exec'] = true;
        defaultPerms['view-committee-minutes'] = true;
        defaultPerms['view-committee-supporting-files'] = true;
        defaultPerms['view-reports'] = true;
        defaultPerms['sign-board-files'] = true;
        break;
      case 'committee_member':
        if (isBoardMember) {
          // Same as board_member
          defaultPerms['view-governance'] = true;
          defaultPerms['view-organizational-structure'] = true;
          defaultPerms['view-policies'] = true;
          defaultPerms['view-board-report'] = true;
          defaultPerms['view-permissions-matrix'] = true;
          defaultPerms['view-board'] = true;
          defaultPerms['view-board-minutes'] = true;
          defaultPerms['view-board-supporting-files'] = true;
          defaultPerms['view-committees'] = true;
          defaultPerms['view-committee-audit'] = true;
          defaultPerms['view-committee-reward'] = true;
          defaultPerms['view-committee-invest'] = true;
          defaultPerms['view-committee-exec'] = true;
          defaultPerms['view-committee-minutes'] = true;
          defaultPerms['view-committee-supporting-files'] = true;
          defaultPerms['view-reports'] = true;
          defaultPerms['sign-board-files'] = true;
        } else {
          const committeePerms: any = {
            'audit': 'view-committee-audit',
            'reward': 'view-committee-reward',
            'invest': 'view-committee-invest',
            'exec': 'view-committee-exec'
          };
          if (committee && committeePerms[committee]) {
            defaultPerms[committeePerms[committee]] = true;
            defaultPerms['view-committee-minutes'] = true;
            defaultPerms['view-committee-supporting-files'] = true;
          }
          if (committee === 'audit') {
            defaultPerms['view-internal-audit'] = true;
            defaultPerms['view-risk-management'] = true;
          }
        }
        break;
      case 'shareholder':
        defaultPerms['view-assembly'] = true;
        defaultPerms['view-invitation'] = true;
        defaultPerms['view-assembly-files'] = true;
        defaultPerms['view-voting-card'] = true;
        break;
    }
    
    return defaultPerms;
  }

  loadPermissionsForRole(role: string) {
    const permissionsContent = document.getElementById('permissionsContent');
    if (!permissionsContent) return;
    
    if (!role) {
      permissionsContent.innerHTML = '<p class="text-muted text-center py-4">يرجى اختيار الدور أولاً</p>';
      return;
    }

    const committee = this.userForm.committee || '';
    const isBoardMember = this.userForm.isBoardMember;
    const defaultPerms = this.getDefaultPermissionsForRole(role, committee, isBoardMember);
    
    // Get existing permissions if editing
    let existingPerms: any = {};
    if (this.editIndex >= 0 && this.users[this.editIndex]?.permissions?.custom) {
      existingPerms = this.users[this.editIndex].permissions.custom;
    }

    // Group permissions by category
    const permissionsByCategory: any = {};
    this.allSystemPermissions.forEach(perm => {
      if (!permissionsByCategory[perm.category]) {
        permissionsByCategory[perm.category] = [];
      }
      permissionsByCategory[perm.category].push(perm);
    });

    const roleNames: any = {
      'board_chairman': 'رئيس مجلس الإدارة',
      'ceo': 'رئيس تنفيذي',
      'board_member': 'عضو مجلس إدارة',
      'committee_member': 'عضو لجنة',
      'shareholder': 'مساهم',
      'admin': 'أدمن'
    };

    let html = `
      <div class="permissions-container">
        <div class="alert alert-info mb-3">
          <i class="fas fa-info-circle me-2"></i>
          <strong>الدور:</strong> ${roleNames[role] || role}
          <br><small>الصلاحيات الافتراضية للدور معلمة ومقفلة. يمكنك إضافة صلاحيات إضافية من القائمة أدناه.</small>
        </div>
    `;

    Object.keys(permissionsByCategory).forEach(category => {
      html += `
        <div class="permission-section mb-4">
          <h6 class="mb-3" style="color: var(--primary-blue); font-weight: bold; font-size: 0.95rem;">
            <i class="fas fa-folder me-2"></i> ${category}
          </h6>
          <div class="row g-3">
      `;
      
      permissionsByCategory[category].forEach((perm: any) => {
        const isDefault = defaultPerms[perm.id] || false;
        const isChecked = isDefault || existingPerms[perm.id] || false;
        const isDisabled = isDefault;
        
        html += `
          <div class="col-md-6">
            <div class="form-check">
              <input 
                class="form-check-input" 
                type="checkbox" 
                id="perm-${perm.id}" 
                ${isChecked ? 'checked' : ''} 
                ${isDisabled ? 'disabled' : ''}
                data-perm-id="${perm.id}"
              >
              <label class="form-check-label ${isDisabled ? 'text-muted' : ''}" for="perm-${perm.id}">
                ${perm.label}
                ${isDisabled ? '<span class="badge bg-secondary ms-2" style="font-size: 0.7rem;">افتراضي</span>' : ''}
              </label>
            </div>
          </div>
        `;
      });
      
      html += `
          </div>
        </div>
      `;
    });

    html += '</div>';
    permissionsContent.innerHTML = html;
  }

  async submitUserForm() {
    const role = this.userForm.role;
    const committee = this.userForm.committee || '';
    const isBoardMember = this.userForm.isBoardMember;

    if (!this.userForm.fullName || !this.userForm.email || !this.userForm.phone || !role || !this.userForm.shares) {
      await this.dialogService.warning(this.translation.t('fillAllFields'), this.translation.t('warning'));
      return;
    }

    // Get default permissions
    const defaultPerms = this.getDefaultPermissionsForRole(role, committee, isBoardMember);
    
    // Get custom permissions
    const customPerms: any = {};
    this.allSystemPermissions.forEach(perm => {
      const checkbox = document.getElementById(`perm-${perm.id}`) as HTMLInputElement;
      if (checkbox && !checkbox.disabled && checkbox.checked) {
        customPerms[perm.id] = true;
      }
    });

    const userData = {
      fullName: this.userForm.fullName,
      email: this.userForm.email,
      phone: this.userForm.phone,
      role: role,
      shares: this.userForm.shares,
      committee: role === 'committee_member' ? committee : null,
      isBoardMember: isBoardMember,
      permissions: {
        role: role,
        committee: role === 'committee_member' ? committee : null,
        isBoardMember: isBoardMember,
        default: defaultPerms,
        custom: customPerms
      }
    };

    if (this.editIndex >= 0) {
      this.users[this.editIndex] = userData;
      await this.dialogService.success(this.translation.t('userUpdatedSuccessfully'), this.translation.t('success'));
    } else {
      this.users.push(userData);
      await this.dialogService.success(this.translation.t('userAddedSuccessfully'), this.translation.t('success'));
    }

    localStorage.setItem('users', JSON.stringify(this.users));
    
    const modalElement = document.getElementById('addUserModal');
    if (modalElement) {
      const modal = bootstrap.Modal.getInstance(modalElement);
      if (modal) modal.hide();
    }
  }

  editUser(index: number) {
    const user = this.users[index];
    this.editIndex = index;
    this.userForm = {
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      role: user.role || '',
      shares: user.shares,
      committee: user.committee || '',
      isBoardMember: user.isBoardMember || false
    };
    
    this.updatePermissionsBasedOnRole();
    
    // Restore custom permissions after a delay
    setTimeout(() => {
      if (user.permissions && user.permissions.custom) {
        Object.keys(user.permissions.custom).forEach(permId => {
          const checkbox = document.getElementById(`perm-${permId}`) as HTMLInputElement;
          if (checkbox && !checkbox.disabled) {
            checkbox.checked = user.permissions.custom[permId];
          }
        });
      }
    }, 100);
    
    const modalElement = document.getElementById('addUserModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
      const firstTab = document.getElementById('user-info-tab');
      if (firstTab) {
        const tab = new bootstrap.Tab(firstTab);
        tab.show();
      }
    }
  }

  async deleteUser(index: number) {
    const confirmed = await this.dialogService.confirm(
      this.translation.t('confirmDeleteUser'),
      this.translation.t('confirmDelete'),
      this.translation.t('yes'),
      this.translation.t('cancel')
    );
    if (confirmed) {
      this.users.splice(index, 1);
      localStorage.setItem('users', JSON.stringify(this.users));
      await this.dialogService.success(this.translation.t('userDeletedSuccessfully'), this.translation.t('success'));
    }
  }
}

declare global {
  interface Window {
    usersComponent: UsersComponent;
  }
}
