package com.tripify.backend.model;

public class Activity {

    private String activityId;
    private String timeOfDay;
    private String name;
    private String description;
    private int durationHours;
    private int estimatedCost;
    private String category;

    public Activity() {
    }

    public Activity(String activityId, String timeOfDay, String name, String description, int durationHours, int estimatedCost, String category) {
        this.activityId = activityId;
        this.timeOfDay = timeOfDay;
        this.name = name;
        this.description = description;
        this.durationHours = durationHours;
        this.estimatedCost = estimatedCost;
        this.category = category;
    }

    public String getActivityId() {
        return activityId;
    }

    public void setActivityId(String activityId) {
        this.activityId = activityId;
    }

    public String getTimeOfDay() {
        return timeOfDay;
    }

    public void setTimeOfDay(String timeOfDay) {
        this.timeOfDay = timeOfDay;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public int getDurationHours() {
        return durationHours;
    }

    public void setDurationHours(int durationHours) {
        this.durationHours = durationHours;
    }

    public int getEstimatedCost() {
        return estimatedCost;
    }

    public void setEstimatedCost(int estimatedCost) {
        this.estimatedCost = estimatedCost;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }
}
