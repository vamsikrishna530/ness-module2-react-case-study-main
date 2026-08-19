package com.tripify.backend.model;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public class GenerateTripRequest {

    @NotBlank(message = "Destination is required")
    private String destination;

    @NotNull(message = "Days is required")
    @Min(value = 1, message = "Trip length must be between 1 and 14 days.")
    @Max(value = 14, message = "Trip length must be between 1 and 14 days.")
    private Integer days;

    @NotBlank(message = "Budget level is required")
    private String budgetLevel;

    @NotEmpty(message = "At least one interest is required")
    private List<String> interests;

    @NotBlank(message = "Pace is required")
    private String pace;

    @NotNull(message = "Travellers is required")
    @Min(value = 1, message = "Travellers must be between 1 and 10.")
    @Max(value = 10, message = "Travellers must be between 1 and 10.")
    private Integer travellers;

    public String getDestination() {
        return destination;
    }

    public void setDestination(String destination) {
        this.destination = destination;
    }

    public Integer getDays() {
        return days;
    }

    public void setDays(Integer days) {
        this.days = days;
    }

    public String getBudgetLevel() {
        return budgetLevel;
    }

    public void setBudgetLevel(String budgetLevel) {
        this.budgetLevel = budgetLevel;
    }

    public List<String> getInterests() {
        return interests;
    }

    public void setInterests(List<String> interests) {
        this.interests = interests;
    }

    public String getPace() {
        return pace;
    }

    public void setPace(String pace) {
        this.pace = pace;
    }

    public Integer getTravellers() {
        return travellers;
    }

    public void setTravellers(Integer travellers) {
        this.travellers = travellers;
    }
}
