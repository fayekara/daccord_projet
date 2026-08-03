export interface Client {
  id: string;
  nom: string;
  telephone: string;
  email: string | null;
  adresse: string | null;
  dateCreation: string;
  dateModification: string | null;
}

export interface ClientRequest {
  nom: string;
  telephone: string;
  email: string | null;
  adresse: string | null;
}

export interface PageResponse<T> {
  contenu: T[];
  page: number;
  taille: number;
  totalElements: number;
  totalPages: number;
  dernierePage: boolean;
}

export interface ErrorResponse {
  horodatage: string;
  statut: number;
  erreur: string;
  message: string;
  chemin: string;
  champsInvalides?: Record<string, string>;
}
