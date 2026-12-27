package com.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserValidationService {
	
	@Autowired
	private  WebClient userServiceWebClient;
	
	public boolean validateUser(String userId) {
		try {		
		return userServiceWebClient.get().uri("/api/users/{userId}/validate", userId).retrieve().bodyToMono(Boolean.class).block();
		}catch(WebClientResponseException e) {
			e.printStackTrace();
		}
		return false;
		
		}
}
