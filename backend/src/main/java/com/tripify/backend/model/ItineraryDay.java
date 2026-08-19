package com.tripify.backend.model;

import java.util.ArrayList;
import java.util.List;

public class ItineraryDay {

    private int dayNumber;
    private String title;
    private List<Activity> activities = new ArrayList<>();

    public ItineraryDay() {
    }

    public ItineraryDay(int dayNumber, String title, List<Activity> activities) {
        this.dayNumber = dayNumber;
        this.title = title;
        this.activities = activities;
    }

    public int getDayNumber() {
        return dayNumber;
    }

    public void setDayNumber(int dayNumber) {
        this.dayNumber = dayNumber;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public List<Activity> getActivities() {
        return activities;
    }

    public void setActivities(List<Activity> activities) {
        this.activities = activities;
    }
}
