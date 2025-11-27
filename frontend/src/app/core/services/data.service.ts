  import { Injectable } from '@angular/core';
  import { Observable, of } from 'rxjs';
  import { News, Partner, Project, TeamMember } from '../models.model';
  
  @Injectable({
    providedIn: 'root'
  })
  export class DataService {
    
    getNews(): Observable<News[]> {
      return of([
        {
          id: '1',
          title: 'Nouvelle école durable inaugurée',
          summary: 'Une école éco-responsable ouvre ses portes',
          content: 'Contenu complet de l\'actualité...',
          image: '/assets/news/school.jpg',
          date: new Date('2025-11-15'),
          category: 'terrain',
          oddGoals: [4, 11, 13]
        }
      ]);
    }
  
    getProjects(): Observable<Project[]> {
      return of([
        {
          id: '1',
          title: 'Écoles Durables',
          description: 'Programme de sensibilisation dans les écoles',
          image: '/assets/projects/schools.jpg',
          oddGoals: [4, 13],
          impact: [
            { label: 'Écoles accompagnées', value: 25, unit: '' },
            { label: 'Élèves sensibilisés', value: 500, unit: '' }
          ],
          status: 'ongoing',
          location: 'Oriental, Maroc'
        }
      ]);
    }
  
    getPartners(): Observable<Partner[]> {
      return of([
        {
          id: '1',
          name: 'Ministère de l\'Éducation',
          logo: '/assets/partners/education.png',
          category: 'public',
          description: 'Partenariat pour l\'éducation au développement durable',
          collaboration: 'Formation des enseignants'
        }
      ]);
    }
  
    getTeamMembers(): Observable<TeamMember[]> {
      return of([
        {
          id: '1',
          name: 'Sabri Rahaoui',
          role: 'Président',
          bio: 'Passionné de développement humain et territorial',
          photo: '/assets/team/sabri.jpg'
        }
      ]);
    }
  
    getStats(): Observable<any> {
      return of({
        families: 150,
        trees: 5000,
        trained: 320
      });
    }
  }
  
