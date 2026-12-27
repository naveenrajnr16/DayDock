package com.lifeflow.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.lifeflow.entity.Event;
import com.lifeflow.entity.Milestone;
import com.lifeflow.entity.User;
import com.lifeflow.exception.ResourceNotFoundException;
import com.lifeflow.repository.EventRepository;
import com.lifeflow.repository.MilestoneRepository;
import com.lifeflow.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;

/**
 * Privacy-first AI Schedule Assistant powered by Google Gemini.
 *
 * CRITICAL PRIVACY GUARANTEE:
 * Events where isPrivate == true are STRICTLY EXCLUDED before constructing the prompt.
 * Only a total count of private events is shared with the LLM.
 */
@Service
public class AssistantService {

    private static final DateTimeFormatter DATE_FORMAT = DateTimeFormatter.ofPattern("MMM d, yyyy");
    private static final DateTimeFormatter TIME_12H_FORMAT = DateTimeFormatter.ofPattern("h:mm a");
    private static final DateTimeFormatter NOW_FORMAT = DateTimeFormatter.ofPattern("EEEE, MMM d, yyyy 'at' h:mm a");

    @Value("${gemini.api.key:}")
    private String apiKey;

    @Value("${gemini.model:gemini-3.5-flash-lite}")
    private String model;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private MilestoneRepository milestoneRepository;

    private final RestClient restClient = RestClient.create();
    private final ObjectMapper objectMapper = new ObjectMapper();

    public String query(String userMessage, String email) {
        if (apiKey == null || apiKey.isBlank()) {
            throw new AssistantServiceException(503,
                    "AI Schedule Assistant is not configured yet. Please set GEMINI_API_KEY.");
        }

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));

        // Fetch strictly the authenticated user's records
        List<Event> allEvents = eventRepository.findAllByUserId(user.getId());
        List<Milestone> milestones = milestoneRepository.findAllByUserId(user.getId());

        // CRITICAL PRIVACY GUARD: Never pass private event data to Gemini
        long privateEventCount = allEvents.stream().filter(Event::isPrivate).count();
        List<Event> publicEvents = allEvents.stream().filter(e -> !e.isPrivate()).toList();

        String scheduleContext = buildScheduleContext(publicEvents, privateEventCount, milestones);
        String systemPrompt = "You are the DayDock Schedule Assistant — a concise, friendly personal schedule assistant. "
                + "Answer strictly based on the provided schedule data. "
                + "Always format times in 12-hour AM/PM format (e.g., 2:30 PM). "
                + "Write in a crisp, natural chat style with short lines. "
                + "When listing multiple events or milestones, use clean single-level bullet points and avoid deeply nested lists. "
                + "If the user asks about private events or details that are hidden, remind them briefly in italics that "
                + "private events are encrypted and hidden from the assistant for security. "
                + "Do not invent events or milestones that are not listed.";

        String combinedPrompt = scheduleContext + "\n\nUser Question: " + userMessage.trim();

        Map<String, Object> requestBody = Map.of(
                "system_instruction", Map.of(
                        "parts", List.of(Map.of("text", systemPrompt))
                ),
                "contents", List.of(
                        Map.of(
                                "role", "user",
                                "parts", List.of(Map.of("text", combinedPrompt))
                        )
                )
        );

        String url = "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent";

        try {
            String rawResponse = restClient.post()
                    .uri(url)
                    .contentType(MediaType.APPLICATION_JSON)
                    .header("x-goog-api-key", apiKey.trim())
                    .body(requestBody)
                    .retrieve()
                    .body(String.class);

            return extractReplyText(rawResponse);
        } catch (RestClientResponseException ex) {
            int code = ex.getStatusCode().value();
            if (code == 429) {
                throw new AssistantServiceException(429,
                        "Assistant is temporarily rate-limited. Please wait a moment and try again.");
            }
            if (code == 400 || code == 401 || code == 403) {
                throw new AssistantServiceException(502,
                        "Unable to authenticate with Gemini API. Please check GEMINI_API_KEY and model settings.");
            }
            throw new AssistantServiceException(502,
                    "AI Assistant service returned an error (" + code + "). Please try again.");
        } catch (Exception ex) {
            throw new AssistantServiceException(502,
                    "Could not reach the AI Assistant right now. Please try again.");
        }
    }

    private String buildScheduleContext(List<Event> publicEvents, long privateEventCount, List<Milestone> milestones) {
        StringBuilder sb = new StringBuilder();
        sb.append("Current Date & Time: ").append(LocalDateTime.now().format(NOW_FORMAT)).append("\n\n");

        sb.append("Visible Events (").append(publicEvents.size()).append("):\n");
        if (publicEvents.isEmpty()) {
            sb.append("- None\n");
        } else {
            for (Event e : publicEvents) {
                sb.append("- ").append(e.getTitle())
                        .append(" | Date: ").append(e.getStartDateTime().format(DATE_FORMAT))
                        .append(" | Time: ").append(e.getStartDateTime().format(TIME_12H_FORMAT))
                        .append(" - ").append(e.getEndDateTime().format(TIME_12H_FORMAT));
                if (e.getLocation() != null && !e.getLocation().isBlank()) {
                    sb.append(" | Location: ").append(e.getLocation());
                }
                sb.append(" | Category: ").append(e.getCategory())
                        .append(" | Priority: ").append(e.getPriority())
                        .append(" | Status: ").append(e.getStatus())
                        .append("\n");
            }
        }

        if (privateEventCount > 0) {
            sb.append("\nNote: The user also has ").append(privateEventCount)
                    .append(" private event(s) whose details are hidden for privacy.\n");
        }

        sb.append("\nMilestones (").append(milestones.size()).append("):\n");
        if (milestones.isEmpty()) {
            sb.append("- None\n");
        } else {
            for (Milestone m : milestones) {
                int progress = m.getProgress() != null ? m.getProgress() : 0;
                String status = m.getStatus() != null ? m.getStatus().name() : (progress == 100 ? "COMPLETED" : "UPCOMING");
                sb.append("- ").append(m.getTitle())
                        .append(" | Start Date: ").append(m.getStartDate().format(DATE_FORMAT))
                        .append(" | Progress: ").append(progress).append("%")
                        .append(" | Status: ").append(status)
                        .append(" | Category: ").append(m.getCategory())
                        .append("\n");
            }
        }

        return sb.toString();
    }

    private String extractReplyText(String rawJson) throws Exception {
        if (rawJson == null || rawJson.isBlank()) {
            return "I couldn't generate a response right now. Please try again.";
        }
        JsonNode root = objectMapper.readTree(rawJson);
        JsonNode textNode = root.path("candidates").path(0).path("content").path("parts").path(0).path("text");
        if (textNode.isMissingNode() || textNode.asText().isBlank()) {
            return "I couldn't generate a response right now. Please try again.";
        }
        return textNode.asText().trim();
    }

    public static class AssistantServiceException extends RuntimeException {
        private final int statusCode;

        public AssistantServiceException(int statusCode, String message) {
            super(message);
            this.statusCode = statusCode;
        }

        public int getStatusCode() {
            return statusCode;
        }
    }
}
