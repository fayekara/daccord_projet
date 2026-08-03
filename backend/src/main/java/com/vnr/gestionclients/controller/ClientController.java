package com.vnr.gestionclients.controller;

import com.vnr.gestionclients.dto.request.ClientRequest;
import com.vnr.gestionclients.dto.response.ClientResponse;
import com.vnr.gestionclients.dto.response.PageResponse;
import com.vnr.gestionclients.service.ClientService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/clients")
@RequiredArgsConstructor
@Tag(name = "Clients", description = "Gestion des clients (CRUD, recherche, pagination)")
public class ClientController {

    private final ClientService clientService;

    @GetMapping
    @Operation(summary = "Lister/rechercher les clients",
            description = "Recherche par nom ou téléphone, avec pagination et tri")
    public ResponseEntity<PageResponse<ClientResponse>> lister(
            @Parameter(description = "Terme de recherche (nom ou téléphone)")
            @RequestParam(required = false) String recherche,
            @PageableDefault(size = 10, sort = "dateCreation") Pageable pageable) {

        Page<ClientResponse> resultat = clientService.rechercher(recherche, pageable);
        return ResponseEntity.ok(PageResponse.from(resultat));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtenir un client par son id")
    public ResponseEntity<ClientResponse> obtenir(@PathVariable UUID id) {
        return ResponseEntity.ok(clientService.trouverParId(id));
    }

    @PostMapping
    @Operation(summary = "Créer un nouveau client")
    public ResponseEntity<ClientResponse> creer(@Valid @RequestBody ClientRequest request) {
        ClientResponse cree = clientService.creer(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(cree);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Modifier un client existant")
    public ResponseEntity<ClientResponse> modifier(@PathVariable UUID id,
                                                     @Valid @RequestBody ClientRequest request) {
        return ResponseEntity.ok(clientService.modifier(id, request));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Supprimer un client")
    public ResponseEntity<Void> supprimer(@PathVariable UUID id) {
        clientService.supprimer(id);
        return ResponseEntity.noContent().build();
    }
}
