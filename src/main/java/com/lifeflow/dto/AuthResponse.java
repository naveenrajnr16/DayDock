package com.lifeflow.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO for authentication responses.
 * Returned after successful login or registration, containing the JWT token and user info.
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class AuthResponse {

    // JWT authentication token
    private String token;

    // User's display name
    private String name;

    // User's email address
    private String email;
}
