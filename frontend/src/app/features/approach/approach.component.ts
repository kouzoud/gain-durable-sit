import { Component } from '@angular/core';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-approach',
  standalone: true,
  imports: [CommonModule, HeaderComponent],
  templateUrl: './approach.component.html'
})
export class ApproachComponent {}