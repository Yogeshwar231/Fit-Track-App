package com.demo.service;

import java.util.List;
import java.util.Optional;

import org.jspecify.annotations.Nullable;
import org.springframework.stereotype.Service;

import com.demo.model.Recommendation;
import com.demo.repository.RecommendationRepository;



@Service

public class RecommendationService {
	
	private final RecommendationRepository recommendationRepository;
	
	public RecommendationService(RecommendationRepository recommendationRepository) {
		this.recommendationRepository = recommendationRepository;
	}
	
	
	public  List<Recommendation> getUserRecommendation(String userId) {
		// TODO Auto-generated method stub
		return recommendationRepository.findByUserId(userId);
	}


	public Recommendation getActivityRecommendation(String activityId) {
		// TODO Auto-generated method stub
		return recommendationRepository.findByActivityId(activityId).orElseThrow(() -> new RuntimeException("No Recommendation Found" + activityId));
	}

}
