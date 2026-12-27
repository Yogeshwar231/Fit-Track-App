package com.demo.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

import com.demo.model.Activity;
import com.demo.model.Recommendation;
import com.demo.repository.RecommendationRepository;

@Service
public class ActivityMessageListener {

	private static final Logger log = LoggerFactory.getLogger(ActivityMessageListener.class);

	private final ActivityAiService activityAiService;
	private final RecommendationRepository recommendationRepository;

	public ActivityMessageListener(ActivityAiService activityAiService,
	                               RecommendationRepository recommendationRepository) {
		this.activityAiService = activityAiService;
		this.recommendationRepository = recommendationRepository;
	}

	@KafkaListener(topics = "${kafka.topic.name}", groupId = "activity-processor-group")
	public void processActivity(Activity activity) {
		log.info("Received Activity for processing: {}", activity.getUserId());

		Recommendation recommendation = activityAiService.generateRecommendation(activity);

		// Previously the recommendation was generated but never stored.
		recommendationRepository.save(recommendation);
		log.info("Saved recommendation for activity {}", activity.getId());
	}
}