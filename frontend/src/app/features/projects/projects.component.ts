import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../shared/components/header/header.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, HeaderComponent],
  template: `
    <app-header></app-header>

    <main class="pt-32 pb-20 bg-background">
      <div class="container">
        
        <h1 class="titre-section mb-12 text-left">Nos Actualités & Projets</h1>

        <div class="grid md:grid-cols-2 gap-8 mb-16">
          <div class="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition group cursor-pointer">
            <div class="h-64 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" alt="Projet">
            </div>
            <div class="p-6">
               <span class="text-xs font-bold text-primary uppercase">À la une</span>
               <h3 class="font-heading font-bold text-2xl mt-2 mb-2 group-hover:text-secondary transition">Lancement de notre nouveau programme</h3>
            </div>
          </div>
          <div class="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition group cursor-pointer">
            <div class="h-64 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" alt="Partenariat">
            </div>
            <div class="p-6">
               <span class="text-xs font-bold text-primary uppercase">Communauté</span>
               <h3 class="font-heading font-bold text-2xl mt-2 mb-2 group-hover:text-secondary transition">Signature d'un partenariat avec la Fondation XYZ</h3>
            </div>
          </div>
        </div>

        <div class="mb-16">
          <h2 class="font-heading font-bold text-xl mb-6">Sur le terrain</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div class="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
              <img src="https://images.unsplash.com/photo-1427504494785-3a9ca28015b7?auto=format&fit=crop&w=400&q=80" class="h-40 w-full object-cover" alt="École">
              <div class="p-4">
                <h4 class="font-bold mb-2 text-sm">Écoles Durables</h4>
                <span class="badge">Éducation</span>
              </div>
            </div>
            <div class="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
              <img src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=400&q=80" class="h-40 w-full object-cover" alt="Solidarité">
              <div class="p-4">
                <h4 class="font-bold mb-2 text-sm">Inclusion & Solidarité</h4>
                <span class="badge">Social</span>
              </div>
            </div>
            <div class="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
              <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=400&q=80" class="h-40 w-full object-cover" alt="Energie">
              <div class="p-4">
                <h4 class="font-bold mb-2 text-sm">Environnement & Innovation</h4>
                <span class="badge">Écologie</span>
              </div>
            </div>
            <div class="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
              <img src="https://images.unsplash.com/photo-1594708767771-a7502209ff51?auto=format&fit=crop&w=400&q=80" class="h-40 w-full object-cover" alt="Synergies">
              <div class="p-4">
                <h4 class="font-bold mb-2 text-sm">Synergies Locales</h4>
                <span class="badge">Réseau</span>
              </div>
            </div>
          </div>
        </div>

        <div class="mb-16">
          <h2 class="font-heading font-bold text-xl mb-6">Portraits & Témoignages</h2>
          <div class="grid md:grid-cols-2 gap-8">
             <div class="bg-white p-8 rounded-xl shadow-sm flex flex-col md:flex-row items-center gap-6 border-l-4 border-primary">
               <div class="flex-1">
                 <p class="italic text-gray-600 mb-4">"Grâce à Graine Durable, notre association a mis en place un projet de formation aux métiers verts pour les jeunes de notre quartier. Cela a changé bien des choses !"</p>
                 <button class="text-sm font-bold text-white bg-secondary px-4 py-2 rounded hover:opacity-90">Lire le portrait</button>
               </div>
               <div class="text-center">
                 <img src="https://i.pravatar.cc/150?img=68" class="w-20 h-20 rounded-full mb-2 mx-auto">
                 <div class="font-bold text-sm">Samir M.</div>
                 <div class="text-xs text-gray-500">Bénévole</div>
               </div>
             </div>
             <div class="bg-white p-8 rounded-xl shadow-sm flex flex-col items-center text-center">
                <img src="https://i.pravatar.cc/150?img=53" class="w-24 h-24 rounded-full mb-4">
                <h3 class="font-bold text-lg">Le mot du partenaire</h3>
                <p class="text-sm text-gray-500 italic mb-4">"Une approche innovante."</p>
                <div class="font-bold text-secondary">Jean R.</div>
             </div>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-12">
           <div>
              <h2 class="font-heading font-bold text-xl mb-6">Événements & Campagnes</h2>
              <div class="bg-white rounded-xl p-4 flex gap-4 shadow-sm items-center">
                 <img src="https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=200&q=80" class="w-24 h-24 rounded object-cover">
                 <div>
                   <span class="text-xs text-primary font-bold uppercase">Samedi 24 Juin</span>
                   <h3 class="font-bold text-lg leading-tight mb-2">Atelier de création d'un jardin partagé</h3>
                   <span class="badge bg-primary">Gratuit</span>
                 </div>
              </div>
           </div>
           
           <div>
              <h2 class="font-heading font-bold text-xl mb-6">Médias & Presse</h2>
              <div class="bg-white rounded-xl p-6 shadow-sm">
                 <h3 class="font-bold mb-2">Vu dans la presse</h3>
                 <p class="text-sm text-gray-600 mb-4">Communiqué de programme d'un commerce signé ce jour...</p>
                 <div class="space-y-2">
                    <div class="h-px bg-gray-200"></div>
                    <p class="text-xs text-gray-500">Le matin du canoë et espoir</p>
                    <div class="h-px bg-gray-200"></div>
                 </div>
              </div>
           </div>
        </div>

      </div>
    </main>
  `
})
export class ProjectsComponent {}