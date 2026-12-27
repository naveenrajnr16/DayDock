package com.lifeflow.controller;

import com.lifeflow.dto.ApiResponse;
import com.lifeflow.dto.AssistantQueryRequest;
import com.lifeflow.dto.AssistantQueryResponse;
import com.lifeflow.service.AssistantService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

/**
 * Controller for the privacy-first AI Schedule Assistant.
 * Protected by JWT authentication via SecurityConfig.
 */
@RestController
@RequestMapping("/api/assistant")
@Tag(name = "AI Assistant", description = "Privacy-first Gemini Schedule Assistant")
public class AssistantController {

    @Autowired
    private AssistantService assistantService;

    @PostMapping("/query")
    @Operation(summary = "Ask the AI assistant about your non-private schedule and milestones")
    public ResponseEntity<ApiResponse<AssistantQueryResponse>> query(
            @Valid @RequestBody AssistantQueryRequest request,
            Authentication authentication
    ) {
        String email = authentication.getName();
        String reply = assistantService.query(request.getMessage(), email);
        return ResponseEntity.ok(ApiResponse.success("Assistant reply generated", new AssistantQueryResponse(reply)));
    }
}
