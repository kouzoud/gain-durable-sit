import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../shared/components/header/header.component';

@Component({
  selector: 'app-actions',
  standalone: true,
  imports: [CommonModule, HeaderComponent],
  templateUrl : './actions.component.html'
})
export class ActionsComponent {}