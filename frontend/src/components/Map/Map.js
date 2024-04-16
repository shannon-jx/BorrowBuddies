import React, { useRef, useEffect, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import "./Map.css";
import "@maptiler/geocoding-control/maplibregl";
import "@maptiler/geocoding-control/style.css";
import { ListingStatus } from "../../constants/enums";
import ReactDOMServer from "react-dom/server";
import Avatar from "../Avatar";
import HeartButton from "../HeartButton";
import StatusLabel from "../StatusLabel";
import { useNavigate } from "react-router-dom";


export default function Map({ latitude, longitude, newZoom }) {
  //default state
  const mapContainer = useRef(null);
  const map = useRef(null);
  const [defaultLng] = useState(103.8198);
  const [defaultLat] = useState(1.3521);
  const [defaultZoom] = useState(11.5);
  const [API_KEY] = useState("JFYaxWNO9w1DSaqa74ju");

  const [lng, setLng] = useState(longitude);
  const [lat, setLat] = useState(latitude);
  const [zoom, setZoom] = useState(newZoom);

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

  const navigate = useNavigate();

  useEffect(() => {
    if (map.current) return; // stops map from intializing more than once

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: `https://api.maptiler.com/maps/streets-v2/style.json?key=${API_KEY}`,
      center: [longitude, latitude],
      zoom: defaultZoom,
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

      // Create popup content using JSX
      const popupContent = (
          <a href={`http://localhost:3005/listing-detail/${item.id}`}
            className="relative flex flex-col border border-gray-200 rounded cursor-pointer"
          >
            <div className="absolute flex flex-row p-2 items-start justify-between w-full">
              <HeartButton />
              <StatusLabel item={item} />
            </div>

            <img
              src={
                "https://www.cartier.sg/content/dam/rcq/car/23/88/32/6/2388326.png.scale.600.high.chain-bag-small-panth%C3%A8re-de-cartier-calfskin.png"
              }
              alt="Listing Image"
              className="object-cover flex flex-grow"
            />

            <div className="bg-[#E6E8EC] p-4">
              <div className="text-sm font-bold">{item.itemName}</div>
              <div className="flex flex-row items-center py-[3px]">
                <Avatar
                  src={
                    item.images[0] ??
                    "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp"
                  }
                  className="mr-2"
                />
                <div className="text-[10px] text-gray-500">
                  {item.user.username}
                </div>
              </div>
              <div className="text-end font-bold text-[12px]">
                ${item.pricePerDay}/day
              </div>
            </div>
          </a>
      );

      // Convert JSX to HTML string
      const popupHTML = ReactDOMServer.renderToStaticMarkup(popupContent);

      new maplibregl.Marker({ color })
        .setLngLat([item.lng, item.lat])
        .addTo(map.current)
        .setPopup(new maplibregl.Popup().setHTML(popupHTML));

    });
  }, [API_KEY, defaultLng, defaultLat, defaultZoom, itemList]);

  useEffect(() => {
    if (map.current) {
      map.current.setCenter([longitude, latitude]);
      if (longitude != 103.8198 && latitude != 1.3521) {
        map.current.setZoom(18);
      } else {
        map.current.setZoom(11.5);
      }
    }
  }, [latitude, longitude]);

  return (
    <div className="map-wrap relative w-full xs:mt-12 md:mt-9 lg:mt-0">
      <div ref={mapContainer} className="map z-0 top-0" />
    </div>
  );
}
