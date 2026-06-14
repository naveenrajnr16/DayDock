package com.lifeflow.repository;

import com.lifeflow.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

/**
 * Repository for User entity.
 * Spring Data JPA automatically provides CRUD operations.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Find a user by their email address (used for login and authentication)
    Optional<User> findByEmail(String email);

    // Check if an email is already registered (used during registration)
    boolean existsByEmail(String email);
}
