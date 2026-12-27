package com.demo.service;
import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.demo.dto.RegisterRequest;
import com.demo.dto.UserResponse;
import com.demo.model.User;
import com.demo.repository.UserRepository;

@Service

public class userService {
	
		@Autowired
	    private UserRepository repository;
	    public userService(UserRepository repository) {
	        this.repository = repository;
	    }	
	
	public UserResponse register(RegisterRequest request) {
		
		if(repository.existsByEmail(request.getEmail())) {
		
			User existingUser = repository.findByEmail(request.getEmail());
			UserResponse userResponse = new UserResponse();
			userResponse.setId(existingUser.getId());
			
			userResponse.setEmail(existingUser.getEmail());
			userResponse.setFirstName(existingUser.getFirstName());
			userResponse.setLastName(existingUser.getLastName());
			userResponse.setCreatedAt(existingUser.getCreatedAt());
			userResponse.setUpdatedAt(existingUser.getUpdatedAt());
			return userResponse;
			
		};
		
		User user = new User();
		user.setEmail(request.getEmail());
	    user.setKeyCloakId(request.getKeyCloakId());   
		user.setFirstName(request.getFirstName());
		user.setLastName(request.getLastName());
		user.setPassword(request.getPassword());
		
		User savedUser = repository.save(user);
		UserResponse userResponse = new UserResponse();
		userResponse.setId(savedUser.getId());
		userResponse.setEmail(savedUser.getEmail());
		userResponse.setKeyCloakId(savedUser.getKeyCloakId());
		userResponse.setFirstName(savedUser.getFirstName());
		userResponse.setLastName(savedUser.getLastName());
		userResponse.setCreatedAt(savedUser.getCreatedAt());
		userResponse.setUpdatedAt(savedUser.getUpdatedAt());
		return userResponse;
		
	}

	public UserResponse getUserProfile(String userId) {
		User user = repository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
		UserResponse userResponse = new UserResponse();
		userResponse.setId(user.getId());
		userResponse.setEmail(user.getEmail());
		userResponse.setFirstName(user.getFirstName());
		userResponse.setLastName(user.getLastName());
		userResponse.setKeyCloakId(user.getKeyCloakId());
		userResponse.setCreatedAt(user.getCreatedAt());
		userResponse.setUpdatedAt(user.getUpdatedAt());
		return userResponse;
		
		// TODO Auto-generated method stub
		
	}

	public Boolean existByUserId(String userId) {
		// TODO Auto-generated method stub
		return repository.existsByKeyCloakId(userId);
		
		
	}
	
}
