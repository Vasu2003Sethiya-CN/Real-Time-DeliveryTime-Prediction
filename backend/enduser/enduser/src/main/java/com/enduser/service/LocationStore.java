package com.enduser.service;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class LocationStore {

    private final List<String> locations = new ArrayList<>();

    public synchronized void add(String location) {
        locations.add(location);

        // keep only last 50 locations
        if (locations.size() > 50) {
            locations.remove(0);
        }
    }

    public synchronized List<String> getAll() {
        return new ArrayList<>(locations);
    }
}
