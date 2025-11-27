import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

// Dummy types for demonstration
type Faq = { id: number, question: string, answer: string, category: string };
type PaginatedResponse<T> = {
  data: T[],
  current_page: number,
  last_page: number,
  total: number,
  // Mapping the Laravel pagination structure to simplified properties
  page: number; // custom property to map current_page
};

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  /**
   * Fetches paginated FAQs with optional search and category filters.
   */
  getFaqs(page=1, per_page=10, search='', category=''): Observable<PaginatedResponse<Faq>> {
    let params = new HttpParams().set('page', page).set('per_page', per_page);

    if(search) params = params.set('search', search);
    if(category) params = params.set('category', category);

    return this.http.get<PaginatedResponse<Faq>>('/api/faqs', {params});
  }

  // Other API methods like getTickets, createTicket, etc. would go here
}
