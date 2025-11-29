import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation';
import { DataService } from '../../services/data';

declare var bootstrap: any;

@Component({
  selector: 'app-board-directors',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './board-directors.html',
  styleUrl: './board-directors.css'
})
export class BoardDirectorsComponent implements OnInit, AfterViewInit {
  selectedMeeting: any = null;

  meetings = [
    {
      id: 'meeting1',
      title: 'الاجتماع الأول',
      date: '2023-10-15',
      time: '10:00',
      location: 'قاعة الاجتماعات الرئيسية',
      supportingFiles: [
        { name: 'مسودة الميزانية السنوية 2024.pdf', size: '2.3 MB' },
        { name: 'تقرير لجنة الاستثمار - الربع الثالث.pdf', size: '1.5 MB' },
        { name: 'تقرير اللجنة التنفيذية - أكتوبر 2023.pdf', size: '1.8 MB' }
      ],
      minutes: [
        { name: 'محضر_الاجتماع_الاول.pdf', size: '1.2 MB' }
      ],
      decisions: [
        'الموافقة على الميزانية السنوية للعام ٢٠٢٤',
        'تعيين مدقق حسابات خارجي',
        'الموافقة على تشكيل لجنة المراجعة'
      ]
    },
    {
      id: 'meeting2',
      title: 'الاجتماع الثاني',
      date: '2023-11-20',
      time: '14:30',
      location: 'قاعة الاجتماعات الرئيسية',
      supportingFiles: [
        { name: 'خطة التوسع الاستراتيجية.pdf', size: '3.2 MB' },
        { name: 'تقرير الأداء المالي - الربع الرابع.pdf', size: '2.1 MB' }
      ],
      minutes: [
        { name: 'محضر_الاجتماع_الثاني.pdf', size: '1.5 MB' }
      ],
      decisions: [
        'الموافقة على خطة التوسع الاستراتيجية',
        'تعديل اللائحة الداخلية للمجلس'
      ]
    },
    {
      id: 'meeting3',
      title: 'الاجتماع الثالث',
      date: '2024-01-15',
      time: '09:00',
      location: 'قاعة المؤتمرات - الفرع الرئيسي',
      supportingFiles: [
        { name: 'تقرير لجنة الاستثمار - قرارات الاستثمار.pdf', size: '2.5 MB' },
        { name: 'تقرير اللجنة التنفيذية - برنامج التحول الرقمي.pdf', size: '3.1 MB' },
        { name: 'سياسة الاستدامة البيئية - مسودة.pdf', size: '1.9 MB' }
      ],
      minutes: [
        { name: 'محضر_الاجتماع_الثالث.pdf', size: '1.8 MB' }
      ],
      decisions: [
        'الموافقة على تعيين المدير التنفيذي الجديد',
        'اعتماد برنامج التحول الرقمي',
        'الموافقة على سياسة الاستدامة البيئية'
      ]
    }
  ];

  constructor(
    public translation: TranslationService,
    public dataService: DataService
  ) {}

  ngOnInit() {}

  ngAfterViewInit() {}

  formatTime(time: string): string {
    return this.dataService.formatTimeWithPeriod(time);
  }

  openMeetingDetails(meeting: any) {
    this.selectedMeeting = meeting;
    const modalElement = document.getElementById('meetingDetailsModal');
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

  getDecisions() {
    return this.selectedMeeting?.decisions || [];
  }
}
