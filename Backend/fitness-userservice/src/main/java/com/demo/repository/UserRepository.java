package com.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.demo.model.User;

@Repository
public interface UserRepository extends JpaRepository<User,String> {

	Boolean existsByEmail(String email);

	Boolean existsByKeyCloakId(String userId);

	User findByEmail(String email);

}

