import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslationService } from '../../services/translation';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class SettingsComponent implements OnInit {
  constructor(public translation: TranslationService) {}

  ngOnInit() {}

  setLanguage(lang: 'ar' | 'en') {
    this.translation.setLanguage(lang);
  }
}
