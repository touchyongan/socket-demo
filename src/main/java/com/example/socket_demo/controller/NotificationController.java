package com.example.socket_demo.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/notifications")
@RequiredArgsConstructor
public class NotificationController {
    private final SimpMessagingTemplate simpMessagingTemplate;

    @PostMapping("/broadcast")
    public ResponseEntity<?> broadcast(@RequestBody final Map<String, Object> payload) {
        simpMessagingTemplate.convertAndSend("/topic/all", payload);
        return ResponseEntity.ok(
                Map.of("status", "Success")
        );
    }

    @PostMapping("/users")
    public ResponseEntity<?> notifyUser(@RequestBody final Map<String, Object> payload) {
        final var toUser = payload.get("toUser").toString();
        simpMessagingTemplate.convertAndSendToUser(toUser, "/queue/notifications", payload);
        return ResponseEntity.ok(
                Map.of("status", "Success")
        );
    }
}
