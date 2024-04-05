import axios from 'axios';

import { NotFoundError } from './error.utils';

class Geolocator {
    async getCoordinatesByPostalCode(postalCode: string): Promise<{ latitude: number, longitude: number }> {
        const url = `https://www.onemap.gov.sg/api/common/elastic/search?searchVal=${postalCode}&returnGeom=Y&getAddrDetails=N`;
        try {
            const response = await axios.get(url);
            if (response.data.found > 0) {
                const result = response.data.results[0];
                return {
                    latitude: parseFloat(result.LATITUDE),
                    longitude: parseFloat(result.LONGITUDE)
                };
            }
            throw new NotFoundError('No coordinates found for the given postal code.');
        } catch (error) {
            console.error('Error fetching coordinates:', error);
            throw error;
        }
    }
}

export const geolocator = new Geolocator();
