import https from 'https';
import { NotFoundError } from './error.utils';

class Geolocator {
    async getCoordinatesByPostalCode(postalCode: string): Promise<{ latitude: number, longitude: number }> {
        const url = `https://www.onemap.gov.sg/api/common/elastic/search?searchVal=${postalCode}&returnGeom=Y&getAddrDetails=N`;

        return new Promise((resolve, reject) => {
            https.get(url, (res) => {
                let data = '';

                res.on('data', (chunk) => {
                    data += chunk;
                });

                res.on('end', () => {
                    const response = JSON.parse(data);
                    if (response.found > 0) {
                        const result = response.results[0];
                        resolve({
                            latitude: parseFloat(result.LATITUDE),
                            longitude: parseFloat(result.LONGITUDE)
                        });
                    } else {
                        reject(new NotFoundError('No coordinates found for the given postal code.'));
                    }
                });
            }).on('error', (error) => {
                console.error('Error fetching coordinates:', error);
                reject(error);
            });
        });
    }
}

export const geolocator = new Geolocator();
