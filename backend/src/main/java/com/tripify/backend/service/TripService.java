package com.tripify.backend.service;

import com.tripify.backend.exception.NotFoundException;
import com.tripify.backend.model.Activity;
import com.tripify.backend.model.AlternativeActivity;
import com.tripify.backend.model.AlternativeResponse;
import com.tripify.backend.model.GenerateTripRequest;
import com.tripify.backend.model.ItineraryDay;
import com.tripify.backend.model.Trip;
import com.tripify.backend.model.UpdateTripRequest;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@Service
public class TripService {

    private final Map<String, Trip> store = new ConcurrentHashMap<>();

    public List<String> destinations() {
        return List.of("Kerala", "Goa", "Jaipur", "Leh", "Darjeeling", "Rishikesh", "Andaman", "Mysore");
    }

    public Trip generate(GenerateTripRequest request) {
        Trip trip = new Trip();
        trip.setId("t" + UUID.randomUUID().toString().replace("-", "").substring(0, 7));
        trip.setDestination(request.getDestination());
        trip.setDays(request.getDays());
        trip.setBudgetLevel(request.getBudgetLevel());
        trip.setInterests(request.getInterests());
        trip.setPace(request.getPace());
        trip.setTravellers(request.getTravellers());
        trip.setTripName(request.getDays() + " Days in " + request.getDestination());
        trip.setSummary("A " + request.getPace().toLowerCase(Locale.ENGLISH) + " itinerary for " + request.getDestination() + ".");
        trip.setEstimatedCostPerPerson(15000 + (request.getDays() * 1200));
        trip.setCurrency("INR");
        trip.setBestTimeToVisit("September to March");
        trip.setGeneratedAt(Instant.now());
        trip.setUserNotes("");
        trip.setRating(0);
        trip.setItinerary(buildItinerary(request));
        return trip;
    }

    public Trip save(Trip trip) {
        if (trip.getId() == null || trip.getId().isBlank()) {
            trip.setId("t" + UUID.randomUUID().toString().replace("-", "").substring(0, 7));
        }
        if (trip.getGeneratedAt() == null) {
            trip.setGeneratedAt(Instant.now());
        }
        store.put(trip.getId(), trip);
        return trip;
    }

    public List<Trip> list(String search, String destination) {
        return store.values().stream()
                .filter(trip -> search == null || search.isBlank() ||
                        (trip.getTripName() != null && trip.getTripName().toLowerCase(Locale.ENGLISH).contains(search.toLowerCase(Locale.ENGLISH))) ||
                        (trip.getUserNotes() != null && trip.getUserNotes().toLowerCase(Locale.ENGLISH).contains(search.toLowerCase(Locale.ENGLISH))))
                .filter(trip -> destination == null || destination.isBlank() ||
                        (trip.getDestination() != null && trip.getDestination().equalsIgnoreCase(destination)))
                .sorted(Comparator.comparing(Trip::getGeneratedAt).reversed())
                .collect(Collectors.toCollection(ArrayList::new));
    }

    public Trip getById(String id) {
        Trip trip = store.get(id);
        if (trip == null) {
            throw new NotFoundException("Trip not found: " + id);
        }
        return trip;
    }

    public Trip update(String id, UpdateTripRequest request) {
        Trip existing = getById(id);
        existing.setTripName(request.getTripName());
        existing.setUserNotes(request.getUserNotes());
        existing.setRating(Math.max(0, Math.min(5, request.getRating())));
        store.put(id, existing);
        return existing;
    }

    public void delete(String id) {
        if (store.remove(id) == null) {
            throw new NotFoundException("Trip not found: " + id);
        }
    }

    public AlternativeResponse alternatives(String id, String activityId, String reason) {
        getById(id);
        List<AlternativeActivity> options = List.of(
                new AlternativeActivity(
                        "Kayaking in scenic backwaters",
                        "A guided paddle across calm canals with village stops.",
                        2,
                        1200,
                        "nature"
                ),
                new AlternativeActivity(
                        "Cycling trail through local neighborhoods",
                        "A relaxed route with curated food and culture halts.",
                        3,
                        900,
                        "culture"
                )
        );
        return new AlternativeResponse(activityId, options);
    }

    private List<ItineraryDay> buildItinerary(GenerateTripRequest request) {
        List<ItineraryDay> days = new ArrayList<>();
        for (int day = 1; day <= request.getDays(); day++) {
            List<Activity> activities = new ArrayList<>();
            activities.add(new Activity(
                    "a" + day + "m",
                    "MORNING",
                    "Local exploration in " + request.getDestination(),
                    "Start with a neighborhood walk and local breakfast.",
                    3,
                    600,
                    firstInterest(request)
            ));
            activities.add(new Activity(
                    "a" + day + "a",
                    "AFTERNOON",
                    "Signature experience",
                    "A curated activity based on your selected interests.",
                    3,
                    1000,
                    firstInterest(request)
            ));
            activities.add(new Activity(
                    "a" + day + "e",
                    "EVENING",
                    "Leisure and food trail",
                    "Wrap up with a relaxed market visit and dinner.",
                    2,
                    800,
                    "food"
            ));
            days.add(new ItineraryDay(day, "Day " + day + " highlights", activities));
        }
        return days;
    }

    private String firstInterest(GenerateTripRequest request) {
        if (request.getInterests() == null || request.getInterests().isEmpty()) {
            return "culture";
        }
        return request.getInterests().getFirst();
    }
}
