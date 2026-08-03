package com.vnr.gestionclients.repository;

import com.vnr.gestionclients.entity.Client;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface ClientRepository extends JpaRepository<Client, UUID> {

    boolean existsByTelephone(String telephone);

    boolean existsByTelephoneAndIdNot(String telephone, UUID id);

    Optional<Client> findByTelephone(String telephone);

    @Query("""
            SELECT c FROM Client c
            WHERE (:recherche IS NULL OR :recherche = ''
                   OR LOWER(c.nom) LIKE LOWER(CONCAT('%', :recherche, '%'))
                   OR c.telephone LIKE CONCAT('%', :recherche, '%'))
            """)
    Page<Client> rechercher(@Param("recherche") String recherche, Pageable pageable);
}
