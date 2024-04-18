import React from 'react'
import { ListingStatus } from '../types/enums.ts';

const StatusLabel = (item) => {

    const revertFormat = (formatted) => {
        if (formatted && formatted !== "") {
            const stringWithSpaces = formatted.replace(/_/g, " ");
    
            const original = stringWithSpaces
                .toLowerCase()
                .split(" ")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ");
    
            return original;
        }
        return "";
    };

    const listingStatus = revertFormat(item.item.listingStatus);
    const getColour = () => {
        if (item.item.listingStatus === ListingStatus.AVAILABLE) {
            return "#2DC071";
        } else if (item.item.listingStatus === ListingStatus.ON_LOAN) {
            return "#23A6F0";
        } else if (item.item.listingStatus === ListingStatus.LOOKING_FOR) {
            return "#23856D";
        } else {
            return "#000000";
        }
    }

    return (
        <div className={`flex items-center border px-2 rounded text-white text-xs bg-[${getColour()}]`}>
            {listingStatus}
        </div>
    )
}

export default StatusLabel