package com.demo.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import com.demo.model.Activity;
import com.demo.model.Recommendation;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

@Service
public class ActivityAiService {

	private static final Logger log = LoggerFactory.getLogger(ActivityAiService.class);
	private static final JsonMapper MAPPER = JsonMapper.builder().build();

	private final GeminiService geminiService;

	public ActivityAiService(GeminiService geminiService) {
		this.geminiService = geminiService;
	}

	public Recommendation generateRecommendation(Activity activity) {
		try {
			String prompt = createPromptForActivity(activity);
			String aiResponse = geminiService.getRecommendations(prompt);
			log.info("Response from AI: {}", aiResponse);
			return processAiResponse(activity, aiResponse);
		} catch (Exception e) {
			// network error, 4xx/5xx from Gemini, bad JSON ... never break the Kafka listener
			log.error("Could not generate AI recommendation for activity {}", activity.getId(), e);
			return createDefaultRecommendation(activity);
		}
	}

	private Recommendation processAiResponse(Activity activity, String aiResponse) {
		JsonNode rootNode = MAPPER.readTree(aiResponse);

		// The model's answer is the text inside the "model_output" step(s).
		String modelText = extractModelText(rootNode);
		if (modelText.isBlank()) {
			throw new IllegalStateException("Gemini returned no model_output text");
		}

		// The model asked for JSON, but the JSON is itself inside a text string.
		JsonNode analysisJson = MAPPER.readTree(cleanJson(modelText));
		JsonNode analysisNode = analysisJson.path("analysis");

		StringBuilder fullAnalysis = new StringBuilder();
		addAnalysisSection(fullAnalysis, analysisNode, "overall", "Overall: ");
		addAnalysisSection(fullAnalysis, analysisNode, "pace", "Pace: ");
		addAnalysisSection(fullAnalysis, analysisNode, "heartRate", "Heart Rate: ");
		addAnalysisSection(fullAnalysis, analysisNode, "caloriesBurned", "Calories Burned: ");

		List<String> improvements = extractImprovements(analysisJson.path("improvements"));
		List<String> suggestions = extractSuggestions(analysisJson.path("suggestions"));
		List<String> safety = extractSafetyGuidelines(analysisJson.path("safety"));

		return Recommendation.builder()
				.activityId(activity.getId())
				.userId(activity.getUserId())
				.type(typeOf(activity))
				.recommendation(fullAnalysis.toString().trim())
				.improvements(improvements)
				.suggestions(suggestions)
				.safety(safety)
				.createdAt(LocalDateTime.now())
				.build();
	}

	/**
	 * Response shape (Interactions API):
	 * steps[ {type:"thought"}, {type:"model_output", content:[{type:"text", text:"..."}]} ]
	 * The "thought" step has no content, so we must not hard-code an index.
	 */
	private String extractModelText(JsonNode root) {
		StringBuilder text = new StringBuilder();
		for (JsonNode step : root.path("steps")) {
			if (!"model_output".equals(step.path("type").asString())) {
				continue;
			}
			for (JsonNode part : step.path("content")) {
				if ("text".equals(part.path("type").asString())) {
					text.append(part.path("text").asString());
				}
			}
		}
		return text.toString();
	}

	/** Removes ```json fences / any chatter around the JSON object. */
	private String cleanJson(String text) {
		String t = text.trim();
		int start = t.indexOf('{');
		int end = t.lastIndexOf('}');
		return (start >= 0 && end > start) ? t.substring(start, end + 1) : t;
	}

	private void addAnalysisSection(StringBuilder fullAnalysis, JsonNode analysisNode, String key, String prefix) {
		JsonNode node = analysisNode.path(key);
		if (!node.isMissingNode() && !node.isNull()) {
			fullAnalysis.append(prefix).append(node.asString()).append("\n\n");
		}
	}

	private List<String> extractImprovements(JsonNode improvementsNode) {
		List<String> improvements = new ArrayList<>();
		if (improvementsNode.isArray()) {
			improvementsNode.forEach(improvement -> {
				String area = improvement.path("area").asString();
				String detail = improvement.path("recommendation").asString();
				improvements.add(String.format("%s: %s", area, detail));
			});
		}
		return improvements.isEmpty()
				? Collections.singletonList("No specific improvements provided")
				: improvements;
	}

	private List<String> extractSuggestions(JsonNode suggestionsNode) {
		List<String> suggestions = new ArrayList<>();
		if (suggestionsNode.isArray()) {
			suggestionsNode.forEach(suggestion -> {
				String workout = suggestion.path("workout").asString();
				String description = suggestion.path("description").asString();
				suggestions.add(String.format("%s: %s", workout, description));
			});
		}
		return suggestions.isEmpty()
				? Collections.singletonList("No specific suggestions provided")
				: suggestions;
	}

	private List<String> extractSafetyGuidelines(JsonNode safetyNode) {
		List<String> safety = new ArrayList<>();
		if (safetyNode.isArray()) {
			safetyNode.forEach(item -> safety.add(item.asString()));
		}
		return safety.isEmpty()
				? Collections.singletonList("Follow general safety guidelines")
				: safety;
	}

	/** Activity.getType() is an enum (ActivityType); Recommendation stores it as a String. */
	private String typeOf(Activity activity) {
		return activity.getType() == null ? null : activity.getType().name();
	}

	private Recommendation createDefaultRecommendation(Activity activity) {
		return Recommendation.builder()
				.activityId(activity.getId())
				.userId(activity.getUserId())
				.type(typeOf(activity))
				.recommendation("Unable to generate detailed analysis")
				.improvements(Collections.singletonList("Continue with your current routine"))
				.suggestions(Collections.singletonList("Consider consulting a fitness professional"))
				.safety(Arrays.asList("Always warm up before exercise", "Stay hydrated", "Listen to your body"))
				.createdAt(LocalDateTime.now())
				.build();
	}

	private String createPromptForActivity(Activity activity) {
		return """
				Analyze this fitness activity and respond ONLY with valid JSON (no markdown, no code fences)
				in exactly this format:
				{
				  "analysis": {
				    "overall": "Overall analysis here",
				    "pace": "Pace analysis here",
				    "heartRate": "Heart rate analysis here",
				    "caloriesBurned": "Calories analysis here"
				  },
				  "improvements": [
				    { "area": "Area name", "recommendation": "Detailed recommendation" }
				  ],
				  "suggestions": [
				    { "workout": "Workout name", "description": "Detailed workout description" }
				  ],
				  "safety": [
				    "Safety point 1",
				    "Safety point 2"
				  ]
				}

				Analyze this activity:
				Activity Type: %s
				Duration: %s minutes
				Calories Burned: %s
				Additional Metrics: %s

				Provide detailed analysis focusing on performance, improvements, next workout suggestions,
				and safety guidelines. Ensure the response follows the EXACT JSON format shown above.
				""".formatted(
				activity.getType(),
				activity.getDuration(),
				activity.getCaloriesBurned(),
				activity.getAdditionalMetrics());
	}
}