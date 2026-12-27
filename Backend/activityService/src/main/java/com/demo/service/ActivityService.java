package com.demo.service;

import java.util.List;
import java.util.stream.Collectors;

import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import com.demo.dto.ActivityRequest;
import com.demo.dto.ActivityResponse;
import com.demo.model.Activity;
import com.demo.reository.ActivityRepository;

import lombok.Builder;
import lombok.RequiredArgsConstructor;


@Builder
@Service
@RequiredArgsConstructor
public class ActivityService {

	@Autowired
	private final ActivityRepository activityRepository;
	
	public ActivityService (ActivityRepository activityRepository) {
		this.activityRepository = activityRepository;
	
	}
	
	@Autowired
	private UserValidationService userValidationService;
	
	@Autowired
	private KafkaTemplate<String, Activity>kafkaTemplate;
	
	@Value("${kafka.topic.name}")
	private String topicName;
	
	public ActivityResponse trackActivity(ActivityRequest request) {
		// TODO Auto-generated method stub
		
		 boolean isValid =  userValidationService.validateUser(request.getUserId());
		
		 if(!isValid) {
			 throw new RuntimeException("Invalid User : " + request.getUserId());
		 }
		      Activity activity = new Activity();
		    activity.setUserId(request.getUserId());
		    activity.setType(request.getType());
		    activity.setDuration(request.getDuration());
		    activity.setCaloriesBurned(request.getCaloriesBurned());
		    activity.setStartTime(request.getStartTime());
		    activity.setAdditionalMetrics(request.getAdditionalMetrics());
		    Activity savedActivity = activityRepository.save(activity);	   
	
	try {
		kafkaTemplate.send(topicName, savedActivity.getUserId(), savedActivity);
	} catch (Exception e) {
		e.printStackTrace();
	}
	
	 return mapToResponse(savedActivity);
	}
	
	
	private ActivityResponse mapToResponse(Activity activity) {
		// TODO Auto-generated method stub
		ActivityResponse response = new ActivityResponse();
		response.setId(activity.getId());
		response.setUserId(activity.getUserId());
		response.setType(activity.getType());
		response.setDuration(activity.getDuration());
		response.setCaloriesBurned(activity.getCaloriesBurned());
		response.setStartTime(activity.getStartTime());
		response.setAdditionalMetrics(activity.getAdditionalMetrics());
		response.setCreatedAt(activity.getCreatedAt());
		response.setUpdatedAt(activity.getUpdatedAt());
		return response;		
	}


	public List<ActivityResponse> getUserActivities(String userId) {
		List<Activity> activityList = activityRepository.findByUserId(userId);
		// TODO Auto-generated method stub
		return activityList.stream().map(this::mapToResponse).collect(Collectors.toList());
	}	
	
	public void deleteActivity(String id, String userId) {
	    Activity activity = activityRepository.findById(id)
	            .filter(a -> userId.equals(a.getUserId())) // only the owner can delete
	            .orElseThrow();
	    activityRepository.delete(activity);
	}
	
}
