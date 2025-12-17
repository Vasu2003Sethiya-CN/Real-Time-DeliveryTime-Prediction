package com.enduser.controller;

import com.enduser.service.LocationStore;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class LocationController {

    private final LocationStore locationStore;

    public LocationController(LocationStore locationStore) {
        this.locationStore = locationStore;
    }

    @GetMapping("/locations")
    public List<String> getLocations() {
        return locationStore.getAll();
    }
}
