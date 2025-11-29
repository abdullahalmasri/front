import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation';
import { DataService } from '../../services/data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  boardStartYear = 2023;
  boardEndYear = 2026;

  companyData = {
    basicInfo: {
      name: "شركة أسس الانظمة الجديدة",
      entity: "ذات مسؤولية محدودة",
      crNumber: "1010123456",
      establishmentDate: "2020-01-15"
    },
    board: {
      membersCount: 7,
      startDate: "2023-01-15",
      endDate: "2026-01-14",
    },
    shareholders: {
      count: 1250,
      percentage: "100%",
    },
    capital: {
      registered: "50,000,000 ريال",
      sharesCount: 5000000,
      shareValue: 10,
      percentage: "100%",
    },
    contact: {
      email: "info@asas-systems.com",
      phone: "+966 11 4567890",
      website: "www.asas-systems.com",
      address: "الرياض، السعودية"
    },
  };

  files: any[] = [];

  constructor(
    public translation: TranslationService,
    public dataService: DataService
  ) {}

  ngOnInit() {
    // Format dates
    this.boardStartYear = new Date(this.companyData.board.startDate).getFullYear();
    this.boardEndYear = new Date(this.companyData.board.endDate).getFullYear();
    
    // Load files from storage
    this.loadFilesFromStorage();
  }

  async loadFilesFromStorage() {
    try {
      const files = await this.dataService.fileStorage.getAllFiles('company-files');
      if (files.length > 0) {
        this.files = files.map(file => ({
          name: file.name,
          id: file.id
        }));
      }
    } catch (error) {
      console.error('Error loading files from storage:', error);
    }
  }

  formatDate(iso: string): string {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('ar-SA');
  }

  viewFile(name: string) {
    this.dataService.viewFile(name);
  }

  editFile(name: string) {
    this.dataService.editFile(name);
  }
}
