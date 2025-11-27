import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <footer class="footer">
      <div class="container">
        <div class="newsletter">
          <h3>Restez informé·e</h3>
          <p>Inscrivez-vous à notre newsletter pour recevoir nos actualités</p>
          <form (ngSubmit)="subscribe()" class="newsletter-form">
            <input 
              type="email" 
              [(ngModel)]="email" 
              name="email"
              placeholder="Votre email" 
              required>
            <button type="submit" class="btn-primary">S'inscrire</button>
          </form>
          @if (subscribed) {
            <p class="success-message">Merci pour votre inscription !</p>
          }
        </div>

        <div class="footer-content">
          <div class="footer-section">
            <h4>Contact</h4>
            <p>Email: contact&#64;grainedurable.org</p>
            <p>Téléphone: +212 XXX XXX XXX</p>
          </div>

          <div class="footer-section">
            <h4>Suivez-nous</h4>
            <div class="social-links">
              <a href="#" aria-label="Facebook">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="#f5f3eb"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="#f5f3eb" stroke-width="2"/>
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect x="2" y="9" width="4" height="12"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
            </div>
          </div>

          <div class="footer-section">
            <h4>Liens rapides</h4>
            <ul>
              <li><a href="/about">À propos</a></li>
              <li><a href="/approach">Notre Approche</a></li>
              <li><a href="/news">Actualités</a></li>
              <li><a href="/partnerships">Partenariats</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <p>&copy; 2025 GRAINE Durable. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #f5f3eb;
      padding: 4rem 0 2rem;
      margin-top: 4rem;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .newsletter {
      text-align: center;
      margin-bottom: 3rem;
      padding: 2rem;
      background: #ffffff;
      border-radius: 8px;
    }

    .newsletter h3 {
      color: #a2af7f;
      margin-bottom: 0.5rem;
    }

    .newsletter-form {
      display: flex;
      gap: 1rem;
      max-width: 500px;
      margin: 1.5rem auto 0;
    }

    .newsletter-form input {
      flex: 1;
      padding: 0.75rem 1rem;
      border: 2px solid #a2af7f;
      border-radius: 4px;
      font-size: 1rem;
    }

    .btn-primary {
      padding: 0.75rem 2rem;
      background: #a2af7f;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 600;
      transition: 0.3s;
    }

    .btn-primary:hover {
      background: #8a9668;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(162, 175, 127, 0.3);
    }

    .success-message {
      color: #a2af7f;
      margin-top: 1rem;
      font-weight: 600;
    }

    .footer-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      margin-bottom: 2rem;
    }

    .footer-section h4 {
      color: #a2af7f;
      margin-bottom: 1rem;
    }

    .footer-section ul {
      list-style: none;
      padding: 0;
    }

    .footer-section ul li {
      margin-bottom: 0.5rem;
    }

    .footer-section a {
      color: #333333;
      text-decoration: none;
      transition: color 0.3s;
    }

    .footer-section a:hover {
      color: #a2af7f;
    }

    .social-links {
      display: flex;
      gap: 1rem;
    }

    .social-links a {
      color: #a2af7f;
      transition: transform 0.3s;
    }

    .social-links a:hover {
      transform: scale(1.2);
    }

    .footer-bottom {
      text-align: center;
      padding-top: 2rem;
      border-top: 1px solid #d0d0d0;
      color: #666666;
    }

    @media (max-width: 768px) {
      .newsletter-form {
        flex-direction: column;
      }
    }
  `]
})
export class FooterComponent {
  email = '';
  subscribed = false;

  subscribe() {
    if (this.email) {
      console.log('Newsletter subscription:', this.email);
      this.subscribed = true;
      this.email = '';
      
      setTimeout(() => {
        this.subscribed = false;
      }, 5000);
    }
  }
}
