package com.lifeflow;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

/**
 * DayDock Application - Smart Event Scheduler and Manager.
 * This is the main entry point for the Spring Boot application.
 */
@SpringBootApplication
@EnableScheduling
public class EventSphereApplication {

    public static void main(String[] args) {
        SpringApplication.run(EventSphereApplication.class, args);
    }
}
