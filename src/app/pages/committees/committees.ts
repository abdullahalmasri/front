import { Component, OnInit, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation';
import { DataService } from '../../services/data';

declare var bootstrap: any;

@Component({
  selector: 'app-committees',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './committees.html',
  styleUrl: './committees.css'
})
export class CommitteesComponent implements OnInit, AfterViewInit {
  selectedMeeting: any = null;
  activeSection = 'audit'; // Default to first committee

  committees = [
    {
      id: 'audit',
      name: 'لجنة المراجعة',
      color: 'blue',
      icon: 'fas fa-search-dollar',
      membersCount: 5,
      chair: 'أحمد محمد السالم',
      meetings: [
        {
          id: 'audit-m1',
          title: 'الاجتماع الأول',
          date: '2024-01-15',
          time: '10:00',
          location: 'قاعة الاجتماعات الرئيسية',
          attendees: '5',
          supportingFiles: [
            { name: 'تقرير المراجعة الداخلية - الربع الأول.pdf', size: '1.8 MB' },
            { name: 'تقرير المدقق الخارجي.pdf', size: '2.1 MB' }
          ],
          minutes: [
            { name: 'محضر اجتماع لجنة المراجعة - يناير 2024', size: '2.5 MB', date: '2024-01-15' }
          ]
        },
        {
          id: 'audit-m2',
          title: 'الاجتماع الثاني',
          date: '2024-04-20',
          time: '14:00',
          location: 'قاعة الاجتماعات الرئيسية',
          attendees: '5',
          supportingFiles: [
            { name: 'تقرير المراجعة الداخلية - الربع الثاني.pdf', size: '2.3 MB' },
            { name: 'تقرير الامتثال.pdf', size: '1.5 MB' }
          ],
          minutes: [
            { name: 'محضر اجتماع لجنة المراجعة - أبريل 2024', size: '2.1 MB', date: '2024-04-20' }
          ]
        }
      ]
    },
    {
      id: 'reward',
      name: 'لجنة المكافآت والترشيحات',
      color: 'green',
      icon: 'fas fa-award',
      membersCount: 4,
      chair: 'سارة أحمد الخالدي',
      meetings: [
        {
          id: 'reward-m1',
          title: 'الاجتماع الأول',
          date: '2024-02-10',
          time: '11:00',
          location: 'قاعة الاجتماعات - الطابق الثاني',
          attendees: '4',
          supportingFiles: [
            { name: 'تقرير تقييم الأداء للموظفين.pdf', size: '3.2 MB' },
            { name: 'مقترحات الترقيات.pdf', size: '1.1 MB' }
          ],
          minutes: [
            { name: 'محضر اجتماع لجنة المكافآت والترشيحات - فبراير 2024', size: '1.9 MB', date: '2024-02-10' }
          ]
        },
        {
          id: 'reward-m2',
          title: 'الاجتماع الثاني',
          date: '2024-05-18',
          time: '15:00',
          location: 'قاعة الاجتماعات - الطابق الثاني',
          attendees: '4',
          supportingFiles: [
            { name: 'قرارات الترقيات والترشيحات.pdf', size: '1.5 MB' },
            { name: 'سياسة المكافآت والحوافز.pdf', size: '2.3 MB' }
          ],
          minutes: [
            { name: 'محضر اجتماع لجنة المكافآت والترشيحات - مايو 2024', size: '2.0 MB', date: '2024-05-18' }
          ]
        }
      ]
    },
    {
      id: 'invest',
      name: 'لجنة الاستثمار',
      color: 'purple',
      icon: 'fas fa-chart-line',
      membersCount: 5,
      chair: 'مراد العلي',
      meetings: [
        {
          id: 'invest-m1',
          title: 'الاجتماع الأول',
          date: '2024-03-05',
          time: '09:30',
          location: 'قاعة الاجتماعات التنفيذية',
          attendees: '5',
          supportingFiles: [
            { name: 'تقرير أداء المحفظة الاستثمارية.pdf', size: '4.1 MB' },
            { name: 'مقترحات استثمارية جديدة.pdf', size: '1.6 MB' },
            { name: 'تحليل السوق الاستثماري.pdf', size: '2.8 MB' }
          ],
          minutes: [
            { name: 'محضر اجتماع لجنة الاستثمار - مارس 2024', size: '2.7 MB', date: '2024-03-05' }
          ]
        },
        {
          id: 'invest-m2',
          title: 'الاجتماع الثاني',
          date: '2024-06-12',
          time: '13:00',
          location: 'قاعة الاجتماعات التنفيذية',
          attendees: '5',
          supportingFiles: [
            { name: 'تقرير أداء المحفظة الاستثمارية - النصف الأول.pdf', size: '3.8 MB' },
            { name: 'تقرير لجنة الاستثمار - قرارات الاستثمار.pdf', size: '2.2 MB' }
          ],
          minutes: [
            { name: 'محضر اجتماع لجنة الاستثمار - يونيو 2024', size: '2.4 MB', date: '2024-06-12' }
          ]
        }
      ]
    },
    {
      id: 'exec',
      name: 'اللجنة التنفيذية',
      color: 'orange',
      icon: 'fas fa-briefcase',
      membersCount: 6,
      chair: 'خالد عبدالله النعيمي',
      meetings: [
        {
          id: 'exec-m1',
          title: 'الاجتماع الأول',
          date: '2024-01-25',
          time: '10:30',
          location: 'قاعة الاجتماعات التنفيذية',
          attendees: '6',
          supportingFiles: [
            { name: 'خطة العمل للربع الأول 2024.pdf', size: '2.9 MB' },
            { name: 'تقرير الأداء الشهري.pdf', size: '1.7 MB' },
            { name: 'تقرير لجنة الاستثمار.pdf', size: '1.5 MB' }
          ],
          minutes: [
            { name: 'محضر اجتماع اللجنة التنفيذية - يناير 2024', size: '3.2 MB', date: '2024-01-25' }
          ]
        },
        {
          id: 'exec-m2',
          title: 'الاجتماع الثاني',
          date: '2024-04-30',
          time: '16:00',
          location: 'قاعة الاجتماعات التنفيذية',
          attendees: '6',
          supportingFiles: [
            { name: 'تقرير الأداء للربع الأول.pdf', size: '4.5 MB' },
            { name: 'خطة العمل للربع الثاني.pdf', size: '2.6 MB' },
            { name: 'تقرير لجنة التنفيذية.pdf', size: '2.1 MB' }
          ],
          minutes: [
            { name: 'محضر اجتماع اللجنة التنفيذية - أبريل 2024', size: '3.0 MB', date: '2024-04-30' }
          ]
        }
      ]
    }
  ];

  constructor(
    public translation: TranslationService,
    public dataService: DataService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    // Ensure first section is active
    if (this.committees && this.committees.length > 0) {
      this.activeSection = this.committees[0].id;
    }
  }

  ngAfterViewInit() {
    // Force update to ensure first section is shown
    if (this.committees && this.committees.length > 0) {
      this.activeSection = this.committees[0].id;
      this.cdr.detectChanges();
    }
  }

  toggleSection(sectionId: string) {
    if (this.activeSection === sectionId) {
      this.activeSection = '';
    } else {
      this.activeSection = sectionId;
    }
  }

  formatTime(time: string): string {
    return this.dataService.formatTimeWithPeriod(time);
  }

  getColor(color: string): string {
    const colors: any = {
      'blue': 'var(--primary-blue)',
      'green': 'var(--success)',
      'purple': 'var(--accent-purple)',
      'orange': 'var(--warning)'
    };
    return colors[color] || 'var(--primary-blue)';
  }

  openMeetingDetails(meeting: any, committeeId: string) {
    this.selectedMeeting = meeting;
    const modalElement = document.getElementById('committeeMeetingDetailsModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }

  getSupportingFiles() {
    return this.selectedMeeting?.supportingFiles || [];
  }

  getMinutes() {
    return this.selectedMeeting?.minutes || [];
  }
}
