package com.lifeflow.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

/**
 * DTO for user login requests.
 * Contains validated fields for email and password.
 */
@Data
public class LoginRequest {

    // User's email address - must be a valid email format
    @NotBlank
    @Email
    private String email;

    // User's password - must not be blank
    @NotBlank
    private String password;
}
