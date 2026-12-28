package com.lifeflow.service;

import com.lifeflow.entity.Event;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;

/**
 * Sends transactional reminder emails via the Resend HTTP API (no SMTP).
 * Respects Private Event confidentiality by never including encrypted/private details.
 */
@Service
public class EmailNotificationService {

    private static final Logger log = LoggerFactory.getLogger(EmailNotificationService.class);
    private static final String RESEND_API_URL = "https://api.resend.com/emails";
    private static final DateTimeFormatter DATE_TIME_FORMAT =
            DateTimeFormatter.ofPattern("EEE, MMM d, yyyy 'at' h:mm a");

    @Value("${resend.api-key:}")
    private String resendApiKey;

    @Value("${mail.from-email:onboarding@resend.dev}")
    private String fromEmail;

    @Value("${app.frontend-url:https://daydock-seven.vercel.app}")
    private String frontendUrl;

    private final RestClient restClient = RestClient.create();

    public boolean sendEventReminder(Event event, String recipientEmail) {
        if (resendApiKey == null || resendApiKey.isBlank()) {
            log.warn("RESEND_API_KEY is not configured; skipping reminder email for event id={}", event.getId());
            return false;
        }

        boolean isPrivate = event.isPrivate();
        String formattedTime = event.getStartDateTime().format(DATE_TIME_FORMAT);

        String subject = isPrivate
                ? "Reminder: Upcoming private event on DayDock"
                : "Reminder: " + event.getTitle();

        String bodyHeadline = isPrivate
                ? "You have an upcoming private event on DayDock."
                : escapeHtml(event.getTitle());

        String locationHtml = (!isPrivate && event.getLocation() != null && !event.getLocation().isBlank())
                ? "<p style=\"margin:6px 0 0;color:#6E6E73;font-size:14px;\">Location: "
                  + escapeHtml(event.getLocation()) + "</p>"
                : "";

        String html = "<div style=\"font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;"
                + "max-width:480px;margin:0 auto;padding:28px;border:1px solid #e5e5ea;"
                + "border-radius:16px;background:#ffffff;color:#1D1D1F;\">"
                + "<p style=\"margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:0.08em;"
                + "text-transform:uppercase;color:#0071E3;\">DayDock Reminder</p>"
                + "<h2 style=\"margin:0 0 12px;font-size:20px;font-weight:600;\">" + bodyHeadline + "</h2>"
                + "<p style=\"margin:0;color:#6E6E73;font-size:14px;\">" + formattedTime + "</p>"
                + locationHtml
                + "<div style=\"margin-top:24px;\">"
                + "<a href=\"" + escapeHtml(frontendUrl) + "\" "
                + "style=\"display:inline-block;padding:10px 20px;border-radius:999px;"
                + "background:#0071E3;color:#ffffff;text-decoration:none;font-size:14px;font-weight:500;\">"
                + "Open DayDock</a></div></div>";

        Map<String, Object> payload = Map.of(
                "from", fromEmail,
                "to", List.of(recipientEmail),
                "subject", subject,
                "html", html
        );

        restClient.post()
                .uri(RESEND_API_URL)
                .contentType(MediaType.APPLICATION_JSON)
                .header("Authorization", "Bearer " + resendApiKey.trim())
                .body(payload)
                .retrieve()
                .toBodilessEntity();

        log.info("Sent event reminder email for event id={} to {}", event.getId(), recipientEmail);
        return true;
    }

    private String escapeHtml(String input) {
        if (input == null) return "";
        return input
                .replace("&", "&amp;")
                .replace("<", "&lt;")
                .replace(">", "&gt;")
                .replace("\"", "&quot;")
                .replace("'", "&#39;");
    }
}
