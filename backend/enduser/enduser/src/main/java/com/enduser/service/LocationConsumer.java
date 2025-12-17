package com.enduser.service;

import com.enduser.AppConstants;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class LocationConsumer {

    private final LocationStore locationStore;

    public LocationConsumer(LocationStore locationStore) {
        this.locationStore = locationStore;
    }

    @KafkaListener(
            topics = AppConstants.LOCATION_UPDATE_TOPIC,
            groupId = AppConstants.GROUP_ID
    )
    public void updatedLocation(String value) {

        System.out.println("📍 Location received: " + value);
        locationStore.add(value);
    }
}
