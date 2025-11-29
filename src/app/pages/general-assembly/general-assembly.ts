import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslationService } from '../../services/translation';
import { DataService } from '../../services/data';

declare var bootstrap: any;

@Component({
  selector: 'app-general-assembly',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './general-assembly.html',
  styleUrl: './general-assembly.css'
})
export class GeneralAssemblyComponent implements OnInit, AfterViewInit {
  searchTerm = '';
  dateFilter = '';
  typeFilter = '';
  selectedAssembly: any = null;

  assemblies = [
    { 
      name: 'الجمعية العامة الأولى', 
      type: 'عادية', 
      date: '2025-03-01', 
      time: '10:00', 
      status: 'active',
      voteStart: '2025-02-25T08:00',
      voteEnd: '2025-02-28T20:00'
    },
    { 
      name: 'الجمعية العامة الثانية', 
      type: 'غير عادية', 
      date: '2024-11-18', 
      time: '14:30', 
      status: 'finished',
      voteStart: '2024-11-10T09:00',
      voteEnd: '2024-11-15T18:00'
    },
    { 
      name: 'الجمعية العامة الثالثة', 
      type: 'عادية', 
      date: '2025-06-20', 
      time: '11:00', 
      status: 'upcoming',
      voteStart: '2025-06-15T10:00',
      voteEnd: '2025-06-18T22:00'
    }
  ];

  assemblySupportingFiles: any = {
    '2025-03-01': [
      { name: 'مسودة الميزانية السنوية 2024.pdf', size: '2.3 MB' },
      { name: 'تقرير مجلس الإدارة.pdf', size: '3.1 MB' },
      { name: 'تقرير لجنة الاستثمار.pdf', size: '1.8 MB' },
      { name: 'تقرير اللجنة التنفيذية.pdf', size: '2.2 MB' }
    ],
    '2024-11-18': [
      { name: 'تقرير الأداء المالي - الربع الثالث.pdf', size: '2.5 MB' },
      { name: 'تقرير لجنة المراجعة.pdf', size: '1.9 MB' }
    ],
    '2025-06-20': [
      { name: 'تقرير الأداء السنوي 2024.pdf', size: '4.2 MB' },
      { name: 'تقرير مجلس الإدارة - النصف الأول.pdf', size: '3.5 MB' },
      { name: 'تقرير لجنة الاستثمار - قرارات الاستثمار.pdf', size: '2.1 MB' }
    ]
  };

  constructor(
    public translation: TranslationService,
    public dataService: DataService
  ) {}

  ngOnInit() {}

  ngAfterViewInit() {}

  getFilteredAssemblies() {
    return this.assemblies.filter(a => {
      const matchesSearch = !this.searchTerm || a.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesDate = !this.dateFilter || a.date === this.dateFilter;
      const matchesType = !this.typeFilter || a.type === this.typeFilter;
      return matchesSearch && matchesDate && matchesType;
    });
  }

  formatTime(time: string): string {
    return this.dataService.formatTimeWithPeriod(time);
  }

  getDateFromISO(iso: string): string {
    if (!iso) return '';
    return iso.split('T')[0];
  }

  getTimeFromISO(iso: string): string {
    if (!iso) return '';
    const date = new Date(iso);
    return this.dataService.formatTimeFromDate(date);
  }

  openAssemblyDetails(assembly: any) {
    this.selectedAssembly = assembly;
    const modalElement = document.getElementById('assemblyDetailsModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }

  getSupportingFiles() {
    if (!this.selectedAssembly) return [];
    return this.assemblySupportingFiles[this.selectedAssembly.date] || [];
  }
}
