import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Client, ClientRequest, PageResponse } from '../models/client.model';

@Injectable({ providedIn: 'root' })
export class ClientService {
  private readonly baseUrl = `${environment.apiUrl}/clients`;

  constructor(private readonly http: HttpClient) {}

  lister(recherche: string, page: number, taille: number, tri = 'dateCreation,desc'): Observable<PageResponse<Client>> {
    let params = new HttpParams().set('page', page).set('size', taille).set('sort', tri);
    if (recherche) {
      params = params.set('recherche', recherche);
    }
    return this.http.get<PageResponse<Client>>(this.baseUrl, { params });
  }

  obtenir(id: string): Observable<Client> {
    return this.http.get<Client>(`${this.baseUrl}/${id}`);
  }

  creer(client: ClientRequest): Observable<Client> {
    return this.http.post<Client>(this.baseUrl, client);
  }

  modifier(id: string, client: ClientRequest): Observable<Client> {
    return this.http.put<Client>(`${this.baseUrl}/${id}`, client);
  }

  supprimer(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
