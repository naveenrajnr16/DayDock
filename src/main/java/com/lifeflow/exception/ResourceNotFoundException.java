package com.lifeflow.exception;

/**
 * Thrown when a requested resource (Event, Milestone, User) is not found in the database.
 */
public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
