package com.tripify.backend.model;

import java.util.List;

public class AlternativeResponse {

    private String activityId;
    private List<AlternativeActivity> alternatives;

    public AlternativeResponse() {
    }

    public AlternativeResponse(String activityId, List<AlternativeActivity> alternatives) {
        this.activityId = activityId;
        this.alternatives = alternatives;
    }

    public String getActivityId() {
        return activityId;
    }

    public void setActivityId(String activityId) {
        this.activityId = activityId;
    }

    public List<AlternativeActivity> getAlternatives() {
        return alternatives;
    }

    public void setAlternatives(List<AlternativeActivity> alternatives) {
        this.alternatives = alternatives;
    }
}
