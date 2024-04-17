import "@maptiler/geocoding-control/maplibregl";
import "@maptiler/geocoding-control/style.css";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import React, { useEffect, useRef, useState } from "react";
import ReactDOMServer from "react-dom/server";
import { useNavigate } from "react-router-dom";
import { ListingStatus, ListingType } from "../../types/enums.ts";
import Avatar from "../Avatar";
import HeartButton from "../HeartButton";
import StatusLabel from "../StatusLabel";
import "./Map.css";


export default function Map({ latitude, longitude, newZoom, itemList }) {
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

    const navigate = useNavigate();

    useEffect(() => {
        // if (map.current) return; // stops map from intializing more than once
        
        console.log(itemList);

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
            const color = item.ListingType === ListingType.BORROWER ? "#252B42" : "#E77C40";

            // Create popup content using JSX
            const popupContent = (
                <a href={`http://localhost:3000/listing-detail/${item.id}`}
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
                        alt="Listing"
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
                .setLngLat([item.longitude, item.latitude])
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
