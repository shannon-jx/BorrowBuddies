import React, { useRef, useEffect, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import "./Map.css";
import "@maptiler/geocoding-control/maplibregl";
import "@maptiler/geocoding-control/style.css";

export default function Map() {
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
  const products = [
    {
      id: 1,
      name: "Product 1",
      price: 10.99,
      lng: 103.7577777778,
      lat: 1.3219444444,
      type: "lend",
    },
    {
      id: 2,
      name: "Product 2",
      price: 20.99,
      lng: 103.774,
      lat: 1.3,
      type: "borrow",
    },
    {
      id: 3,
      name: "Product 3",
      price: 20.99,
      lng: 103.9021,
      lat: 1.4064,
      type: "borrow",
    },
  ];

  useEffect(() => {
    if (map.current) return; // stops map from intializing more than once

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: `https://api.maptiler.com/maps/streets-v2/style.json?key=${API_KEY}`,
      center: [lng, lat],
      zoom: zoom,
      geolocateControl: true,
    });

    map.current.addControl(new maplibregl.NavigationControl(), "bottom-right");
    const geolocate = new maplibregl.GeolocateControl({
      positionOptions: {
        enableHighAccuracy: true,
      },
      trackUserLocation: false,
    });

    map.current.addControl(geolocate);
    geolocate.on("geolocate", function () {
      console.log("A geolocate event has occurred.");
    });

    products.forEach((product) => {
      const color = product.type === "borrow" ? "#252B42" : "#E77C40";
      new maplibregl.Marker({ color })
        .setLngLat([product.lng, product.lat])
        .addTo(map.current)
        //change popup to listing
        .setPopup(
          new maplibregl.Popup().setHTML(
            `<h1>${product.name}</h1><p>$${product.price}</p>`
          )
        );
    });
  }, [API_KEY, defaultLng, defaultLat, defaultZoom, products]);

  return (
    <div className="map-wrap relative w-full">
      <div ref={mapContainer} className="map z-0 top-0" />
    </div>
  );
}
