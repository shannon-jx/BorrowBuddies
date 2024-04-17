import React, { useRef, useEffect, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import "./Map.css";
import "@maptiler/geocoding-control/maplibregl";
import "@maptiler/geocoding-control/style.css";

export default function Map({ defaultLatitude, defaultLongitude }) {
    //default state
    const mapContainer = useRef(null);
    const map = useRef(null);
    const [defaultLng] = useState(103.8198);
    const [defaultLat] = useState(1.3521);
    const [defaultZoom] = useState(11.5);
    const [API_KEY] = useState("JFYaxWNO9w1DSaqa74ju");

    const [lng, setLng] = useState(defaultLng);
    const [lat, setLat] = useState(defaultLat);
    const [zoom, setZoom] = useState(defaultZoom);

    //mock data
    const itemList = [
        {
            id: 1,
            itemName: "Item 1",
            type: ListingStatus.AVAILABLE,
            description: "Listing 1",
            images: [
                "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
            ],
            pricePerDay: 12,
            user: { username: "johnnytan22" },
            postalCode: 119278,
            tab: "BORROWER",
            lng: 43.2573529,
            lat: -79.8675813,
        },
        {
            id: 2,
            itemName: "Item 2",
            type: ListingStatus.LOOKING_FOR,
            description: "Listing 2",
            images: [
                "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
            ],
            pricePerDay: 46,
            user: { username: "jamiekohdf" },
            postalCode: 119278,
            tab: "BORROWER",
            lng: 103.7577777778,
            lat: 1.3219444444,
        },
        {
            id: 3,
            itemName: "Item 3",
            type: ListingStatus.ITEM_FOUND,
            description: "Listing 3",
            images: [
                "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
            ],
            pricePerDay: 89,
            user: { username: "wendyliu23" },
            postalCode: 119278,
            tab: "BORROWER",
            lng: 103.7577777778,
            lat: 1.3219444444,
        },
        {
            id: 4,
            itemName: "Item 4",
            type: ListingStatus.ON_LOAN,
            description: "Listing 4",
            images: [
                "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
            ],
            pricePerDay: 23,
            user: { username: "kayliegond3" },
            postalCode: 119278,
            tab: "BORROWER",
            lng: 103.774,
            lat: 1.3,
        },
        {
            id: 5,
            itemName: "Item 5",
            type: ListingStatus.LOOKING_FOR,
            description: "Listing 5",
            images: [
                "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
            ],
            pricePerDay: 45,
            user: { username: "tanweeyin3" },
            postalCode: 119278,
            tab: "BORROWER",
            lng: 103.774,
            lat: 1.3,
        },
        {
            id: 6,
            itemName: "Item 6",
            type: ListingStatus.AVAILABLE,
            description: "Listing 6",
            images: [
                "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
            ],
            pricePerDay: 56,
            user: { username: "sakfero" },
            postalCode: 119278,
            tab: "LENDER",
            lng: 103.774,
            lat: 1.3,
        },
        {
            id: 7,
            itemName: "Item 7",
            type: ListingStatus.LOOKING_FOR,
            description: "Listing 7",
            images: [
                "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
            ],
            pricePerDay: 76,
            user: { username: "salkfdje" },
            postalCode: 119278,
            tab: "LENDER",
            lng: 103.774,
            lat: 1.3,
        },
        {
            id: 8,
            itemName: "Item 8",
            type: ListingStatus.EXPIRED,
            description: "Listing 8",
            images: [
                "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
            ],
            pricePerDay: 12,
            user: { username: "janetan324" },
            postalCode: 119278,
            tab: "LENDER",
            lng: 103.774,
            lat: 1.3,
        },
        {
            id: 9,
            itemName: "Item 9",
            type: ListingStatus.ON_LOAN,
            description: "Listing 9",
            images: [
                "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
            ],
            pricePerDay: 12,
            user: { username: "janetan324" },
            postalCode: 119278,
            tab: "LENDER",
            lng: 103.774,
            lat: 1.3,
        },
    ];

    useEffect(() => {
        if (map.current) return; // stops map from intializing more than once

        map.current = new maplibregl.Map({
            container: mapContainer.current,
            style: `https://api.maptiler.com/maps/streets-v2/style.json?key=${API_KEY}`,
            center: [defaultLongitude, defaultLatitude],
            zoom: zoom,
            geolocateControl: true,
        });

        map.current.addControl(new maplibregl.NavigationControl(), "top-right");
        const geolocate = new maplibregl.GeolocateControl({
            positionOptions: {
                enableHighAccuracy: true,
            },
            trackUserLocation: false,
        });

        map.current.addControl(geolocate, "top-right");
        geolocate.on("geolocate", function () {
            console.log("A geolocate event has occurred.");
        });

        itemList.forEach((item) => {
            const color = item.tab === "BORROWER" ? "#252B42" : "#E77C40";
            new maplibregl.Marker({ color })
                .setLngLat([item.lng, item.lat])
                .addTo(map.current)
                //change popup to listing
                .setPopup(
                    new maplibregl.Popup().setHTML(
                        `<h1>${item.itemName}</h1><p>$${item.pricePerDay}</p>`
                    )
                );
        });
    }, [API_KEY, defaultLng, defaultLat, defaultZoom, itemList]);

    return (
        <div className="map-wrap relative w-full">
            <div ref={mapContainer} className="map z-0 top-0" />
        </div>
    );
}
