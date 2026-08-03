package com.vnr.gestionclients.service;

import com.vnr.gestionclients.dto.request.ClientRequest;
import com.vnr.gestionclients.dto.response.ClientResponse;
import com.vnr.gestionclients.entity.Client;
import com.vnr.gestionclients.exception.DuplicateResourceException;
import com.vnr.gestionclients.exception.ResourceNotFoundException;
import com.vnr.gestionclients.repository.ClientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class ClientService {

    private final ClientRepository clientRepository;

    public Page<ClientResponse> rechercher(String recherche, Pageable pageable) {
        return clientRepository.rechercher(recherche, pageable).map(this::toResponse);
    }

    public ClientResponse trouverParId(UUID id) {
        Client client = trouverEntiteParId(id);
        return toResponse(client);
    }

    public ClientResponse creer(ClientRequest request) {
        if (clientRepository.existsByTelephone(request.telephone())) {
            throw new DuplicateResourceException(
                    "Un client avec le téléphone '" + request.telephone() + "' existe déjà");
        }

        Client client = Client.builder()
                .nom(request.nom())
                .telephone(request.telephone())
                .email(request.email())
                .adresse(request.adresse())
                .build();

        return toResponse(clientRepository.save(client));
    }

    public ClientResponse modifier(UUID id, ClientRequest request) {
        Client client = trouverEntiteParId(id);

        if (clientRepository.existsByTelephoneAndIdNot(request.telephone(), id)) {
            throw new DuplicateResourceException(
                    "Un client avec le téléphone '" + request.telephone() + "' existe déjà");
        }

        client.setNom(request.nom());
        client.setTelephone(request.telephone());
        client.setEmail(request.email());
        client.setAdresse(request.adresse());

        return toResponse(clientRepository.save(client));
    }

    public void supprimer(UUID id) {
        Client client = trouverEntiteParId(id);
        clientRepository.delete(client);
    }

    private Client trouverEntiteParId(UUID id) {
        return clientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Client introuvable avec l'id : " + id));
    }

    private ClientResponse toResponse(Client client) {
        return new ClientResponse(
                client.getId(),
                client.getNom(),
                client.getTelephone(),
                client.getEmail(),
                client.getAdresse(),
                client.getDateCreation(),
                client.getDateModification()
        );
    }
}
