import React from 'react'
import { ListingStatus } from '../types/enums.ts';

const StatusLabel = (item) => {

    const listingStatus = item.item.listingStatus;
    const getColour = () => {
        if (listingStatus === ListingStatus.AVAILABLE) {
            return "#2DC071";
        } else if (listingStatus === ListingStatus.ON_LOAN) {
            return "#23A6F0";
        } else if (listingStatus === ListingStatus.LOOKING_FOR) {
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