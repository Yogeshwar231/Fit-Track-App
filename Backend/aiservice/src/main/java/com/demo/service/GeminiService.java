package com.demo.service;

import java.time.Duration;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

@Service
public class GeminiService {

    private final WebClient webClient;
    private final String model;

    // No WebClient.Builder injection: Spring Boot 4 no longer guarantees that bean,
    // and we don't need any of its customisations here.
    public GeminiService(@Value("${gemini.api.url}") String apiUrl,
                         @Value("${gemini.api.key}") String apiKey,
                         @Value("${gemini.api.model}") String model) {
        this.model = model;
        this.webClient = WebClient.builder()
                .baseUrl(apiUrl)
                .defaultHeader(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_JSON_VALUE)
                .defaultHeader("x-goog-api-key", apiKey)
                .build();
    }

    /**
     * Calls the Gemini Interactions API and returns the raw JSON response
     * (the same JSON you see in Postman).
     */
    public String getRecommendations(String prompt) {
        // This is the body that produces the Postman response:
        // { "model": "gemini-3.5-flash-lite", "input": "<your prompt>" }
        Map<String, Object> requestBody = Map.of(
                "model", model,
                "input", prompt);

        return webClient.post()
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(String.class)
                .block(Duration.ofSeconds(60));
    }
}
		