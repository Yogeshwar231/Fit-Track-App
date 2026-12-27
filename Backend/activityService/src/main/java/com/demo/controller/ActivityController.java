package com.demo.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.dto.ActivityRequest;
import com.demo.dto.ActivityResponse;
import com.demo.service.ActivityService;

import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/activities")
@AllArgsConstructor
public class ActivityController {

	@Autowired
	private	ActivityService  activityService;

	@PostMapping
		public ResponseEntity<ActivityResponse> trackActivity(@RequestBody ActivityRequest request , @RequestHeader("X-User-ID") String userId){
		request.setUserId(userId);
		return ResponseEntity.ok(activityService.trackActivity(request));
	}

	@GetMapping
	public ResponseEntity<List<ActivityResponse>> getUserActivities(
	        @RequestHeader("X-User-ID") String userId) {
	    return ResponseEntity.ok(activityService.getUserActivities(userId));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteActivity(@PathVariable("id") String id,
	        @RequestHeader("X-User-ID") String userId) {
	    activityService.deleteActivity(id, userId);
	    return ResponseEntity.noContent().build();
	}
}
	
