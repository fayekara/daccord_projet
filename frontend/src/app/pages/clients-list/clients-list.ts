import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { Client } from '../../core/models/client.model';
import { ClientService } from '../../core/services/client.service';

@Component({
  selector: 'app-clients-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './clients-list.html',
  styleUrl: './clients-list.css',
})
export class ClientsList implements OnInit, OnDestroy {
  readonly clients = signal<Client[]>([]);
  readonly chargement = signal(true);
  readonly erreur = signal<string | null>(null);
  readonly recherche = signal('');

  readonly page = signal(0);
  readonly taillePage = 8;
  readonly totalElements = signal(0);
  readonly totalPages = signal(0);

  readonly clientASupprimer = signal<Client | null>(null);
  readonly suppressionEnCours = signal(false);

  private readonly rechercheSubject = new Subject<string>();

  constructor(private readonly clientService: ClientService) {}

  ngOnInit(): void {
    this.rechercheSubject.pipe(debounceTime(350), distinctUntilChanged()).subscribe((valeur) => {
      this.recherche.set(valeur);
      this.page.set(0);
      this.charger();
    });
    this.charger();
  }

  ngOnDestroy(): void {
    this.rechercheSubject.complete();
  }

  onRechercheChange(valeur: string): void {
    this.rechercheSubject.next(valeur);
  }

  charger(): void {
    this.chargement.set(true);
    this.erreur.set(null);

    this.clientService.lister(this.recherche(), this.page(), this.taillePage).subscribe({
      next: (reponse) => {
        this.clients.set(reponse.contenu);
        this.totalElements.set(reponse.totalElements);
        this.totalPages.set(reponse.totalPages);
        this.chargement.set(false);
      },
      error: () => {
        this.chargement.set(false);
        this.erreur.set("Impossible de charger les clients. Vérifiez que l'API est bien démarrée.");
      },
    });
  }

  pageSuivante(): void {
    if (this.page() + 1 < this.totalPages()) {
      this.page.update((p) => p + 1);
      this.charger();
    }
  }

  pagePrecedente(): void {
    if (this.page() > 0) {
      this.page.update((p) => p - 1);
      this.charger();
    }
  }

  demanderSuppression(client: Client): void {
    this.clientASupprimer.set(client);
  }

  annulerSuppression(): void {
    this.clientASupprimer.set(null);
  }

  confirmerSuppression(): void {
    const client = this.clientASupprimer();
    if (!client) {
      return;
    }

    this.suppressionEnCours.set(true);
    this.clientService.supprimer(client.id).subscribe({
      next: () => {
        this.suppressionEnCours.set(false);
        this.clientASupprimer.set(null);
        this.charger();
      },
      error: () => {
        this.suppressionEnCours.set(false);
        this.erreur.set('La suppression a échoué. Réessayez.');
      },
    });
  }
}
