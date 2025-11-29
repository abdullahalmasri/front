import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation';

@Component({
  selector: 'app-consultations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './consultations.html',
  styleUrl: './consultations.css'
})
export class ConsultationsComponent {
  constructor(public translation: TranslationService) {}
}
