package com.demo.user;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientRequestException;
import org.springframework.web.reactive.function.client.WebClientResponseException;
import org.springframework.web.server.ResponseStatusException;

import reactor.core.publisher.Mono;

@Service
public class UserService {

    private final WebClient userServiceWebClient;

    public UserService(WebClient userServiceWebClient) {
        this.userServiceWebClient = userServiceWebClient;
    }

    public Mono<Boolean> validateUser(String userId) {
        return userServiceWebClient.get()
                .uri("/api/users/{userId}/validate", userId)
                .retrieve()
                .bodyToMono(Boolean.class)
                .onErrorResume(WebClientResponseException.class, e -> {
                    if (e.getStatusCode() == HttpStatus.NOT_FOUND) {
                        return Mono.just(false);
                    }
                    return Mono.error(handleResponseError(e));
                })
                .onErrorResume(WebClientRequestException.class,
                        e -> Mono.error(handleConnectionError(e)));
    }

    public Mono<Void> registerUser(RegisterRequest request) {
        return userServiceWebClient.post()
                .uri("/api/users/register")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(Void.class)
                .onErrorResume(WebClientResponseException.class,
                        e -> Mono.error(handleResponseError(e)))
                .onErrorResume(WebClientRequestException.class,
                        e -> Mono.error(handleConnectionError(e)));
    }

    
    private ResponseStatusException handleResponseError(WebClientResponseException e) {
        String message = e.getStatusCode() == HttpStatus.BAD_REQUEST
                ? "Invalid user request"
                : "User service error";
        return new ResponseStatusException(e.getStatusCode(), message, e);
    }

    // user service could not be reached
    private ResponseStatusException handleConnectionError(WebClientRequestException e) {
        return new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                "User service is unreachable", e);
    }
}
