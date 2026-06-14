package com.lifeflow.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

/**
 * DTO for user registration requests.
 * Contains validated fields for name, email, and password.
 */
@Data
public class RegisterRequest {

    // User's display name - must not be blank
    @NotBlank
    private String name;

    // User's email address - must be a valid email format
    @NotBlank
    @Email
    private String email;

    // User's password - must be at least 6 characters long
    @NotBlank
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;
}
