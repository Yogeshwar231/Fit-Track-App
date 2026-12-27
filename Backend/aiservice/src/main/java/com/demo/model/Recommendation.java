package com.demo.model;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

// Plain-Java version (no Lombok). Same builder API, so ActivityAiService needs no change.
// Save this content as Recommendation.java.
@Document(collection = "recommendations")
public class Recommendation {

	@Id
	private String id;
	private String activityId;
	private String userId;
	private String type;
	private String recommendation;
	private List<String> improvements;
	private List<String> suggestions;
	private List<String> safety;
	@CreatedDate
	private LocalDateTime createdAt;

	public Recommendation() {
	}

	public static Builder builder() {
		return new Builder();
	}

	public static class Builder {
		private final Recommendation r = new Recommendation();

		public Builder id(String id) { r.id = id; return this; }
		public Builder activityId(String activityId) { r.activityId = activityId; return this; }
		public Builder userId(String userId) { r.userId = userId; return this; }
		public Builder type(String type) { r.type = type; return this; }
		public Builder recommendation(String recommendation) { r.recommendation = recommendation; return this; }
		public Builder improvements(List<String> improvements) { r.improvements = improvements; return this; }
		public Builder suggestions(List<String> suggestions) { r.suggestions = suggestions; return this; }
		public Builder safety(List<String> safety) { r.safety = safety; return this; }
		public Builder createdAt(LocalDateTime createdAt) { r.createdAt = createdAt; return this; }
		public Recommendation build() { return r; }
	}

	public String getId() { return id; }
	public void setId(String id) { this.id = id; }
	public String getActivityId() { return activityId; }
	public void setActivityId(String activityId) { this.activityId = activityId; }
	public String getUserId() { return userId; }
	public void setUserId(String userId) { this.userId = userId; }
	public String getType() { return type; }
	public void setType(String type) { this.type = type; }
	public String getRecommendation() { return recommendation; }
	public void setRecommendation(String recommendation) { this.recommendation = recommendation; }
	public List<String> getImprovements() { return improvements; }
	public void setImprovements(List<String> improvements) { this.improvements = improvements; }
	public List<String> getSuggestions() { return suggestions; }
	public void setSuggestions(List<String> suggestions) { this.suggestions = suggestions; }
	public List<String> getSafety() { return safety; }
	public void setSafety(List<String> safety) { this.safety = safety; }
	public LocalDateTime getCreatedAt() { return createdAt; }
	public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}