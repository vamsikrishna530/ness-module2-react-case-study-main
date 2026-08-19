package com.tripify.backend.controller;

import com.tripify.backend.model.AlternativeResponse;
import com.tripify.backend.model.GenerateTripRequest;
import com.tripify.backend.model.SwapActivityRequest;
import com.tripify.backend.model.Trip;
import com.tripify.backend.model.UpdateTripRequest;
import com.tripify.backend.service.TripService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
public class TripController {

    private final TripService tripService;

    public TripController(TripService tripService) {
        this.tripService = tripService;
    }

    @GetMapping("/destinations")
    public List<String> destinations() {
        return tripService.destinations();
    }

    @PostMapping("/trips/generate")
    public Trip generate(@Valid @RequestBody GenerateTripRequest request) {
        return tripService.generate(request);
    }

    @PostMapping("/trips")
    public Trip save(@RequestBody Trip trip) {
        return tripService.save(trip);
    }

    @GetMapping("/trips")
    public List<Trip> list(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String destination
    ) {
        return tripService.list(search, destination);
    }

    @GetMapping("/trips/{id}")
    public Trip getById(@PathVariable String id) {
        return tripService.getById(id);
    }

    @PutMapping("/trips/{id}")
    public Trip update(@PathVariable String id, @RequestBody UpdateTripRequest request) {
        return tripService.update(id, request);
    }

    @DeleteMapping("/trips/{id}")
    public void delete(@PathVariable String id) {
        tripService.delete(id);
    }

    @PostMapping("/trips/{id}/activities/{activityId}/alternatives")
    public AlternativeResponse alternatives(
            @PathVariable String id,
            @PathVariable String activityId,
            @RequestBody(required = false) SwapActivityRequest request
    ) {
        String reason = request == null ? "" : request.getReason();
        return tripService.alternatives(id, activityId, reason);
    }
}
