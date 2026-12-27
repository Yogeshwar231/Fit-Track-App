package com.demo;

import java.text.ParseException;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import org.springframework.web.server.WebFilter;
import org.springframework.web.server.WebFilterChain;

import com.demo.user.RegisterRequest;
import com.demo.user.UserService;
import com.nimbusds.jwt.JWTClaimsSet;
import com.nimbusds.jwt.SignedJWT;

import reactor.core.publisher.Mono;

@Component
public class KeyCloakUserSyncFilter implements WebFilter {

    private static final Logger log = LoggerFactory.getLogger(KeyCloakUserSyncFilter.class);

    private final UserService userService;

    public KeyCloakUserSyncFilter(UserService userService) {
        this.userService = userService;
    }

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, WebFilterChain chain) {
        String token = exchange.getRequest().getHeaders().getFirst("Authorization");
        if (token == null || !token.startsWith("Bearer ")) {
            return chain.filter(exchange);
        }

        RegisterRequest registerRequest = getUserDetails(token);
        if (registerRequest == null || registerRequest.getKeyCloakId() == null) {
            return chain.filter(exchange);
        }

         String userId = registerRequest.getKeyCloakId();

        return userService.validateUser(userId)
                .flatMap(exists -> {
                    if (!exists) {
                        return userService.registerUser(registerRequest).then();
                    }
                    log.info("User already exists, skipping sync");
                    return Mono.empty();
                })
                .then(Mono.defer(() -> {
                    ServerHttpRequest mutatedRequest = exchange.getRequest().mutate()
                            .header("X-USER-ID", userId)
                            .build();
                    return chain.filter(exchange.mutate().request(mutatedRequest).build());
                }));
    }

    private RegisterRequest getUserDetails(String token) {
        try {
            SignedJWT signedJWT = SignedJWT.parse(token.substring(7).trim());
            JWTClaimsSet claims = signedJWT.getJWTClaimsSet();

            RegisterRequest request = new RegisterRequest();
            request.setEmail(claims.getStringClaim("email"));
            request.setKeyCloakId(claims.getSubject());
            request.setFirstName(claims.getStringClaim("given_name"));
            request.setLastName(claims.getStringClaim("family_name"));
            request.setPassword("dummy@1234");
            return request;
        } catch (ParseException e) {
            log.warn("Could not parse token", e);
            return null;
            
        }
    }
}
