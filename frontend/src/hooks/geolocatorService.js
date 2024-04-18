import axios from 'axios';

class GeolocatorService {
    async getCoordinatesByPostalCode(query) {
        const url = `https://www.onemap.gov.sg/api/common/elastic/search?searchVal=${query}&returnGeom=Y&getAddrDetails=N`;
        try {
            const response = await axios.get(url);
            if (response.data.found > 0) {
                const result = response.data.results[0];
                return {
                    latitude: parseFloat(result.LATITUDE),
                    longitude: parseFloat(result.LONGITUDE)
                };
            }
            throw new Error('No coordinates found for the given search query.');
        } catch (error) {
            console.error('Error fetching coordinates:', error);
            throw error;
        }
    }
}

export const geolocatorService = new GeolocatorService();
