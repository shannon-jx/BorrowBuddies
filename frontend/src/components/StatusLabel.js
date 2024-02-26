import React from 'react'
import { ListingStatus } from '../constants/enums'

const StatusLabel = (item) => {

    const type = item.item.type;
    const getColour = () => {
        if (type === ListingStatus.AVAILABLE) {
            return "#2DC071";
        } else if (type === ListingStatus.ON_LOAN) {
            return "#23A6F0";
        } else if (type === ListingStatus.LOOKING_FOR) {
            return "#23856D";
        } else {
            return "#000000";
        }
    }

    return (
        <div className={`flex items-center border px-2 rounded text-white text-xs bg-[${getColour()}]`}>
            {type}
        </div>
    )
}

export default StatusLabel