"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.geolocator = void 0;
const https_1 = __importDefault(require("https"));
const error_utils_1 = require("./error.utils");
class Geolocator {
    getCoordinatesByPostalCode(postalCode) {
        return __awaiter(this, void 0, void 0, function* () {
            const url = `https://www.onemap.gov.sg/api/common/elastic/search?searchVal=${postalCode}&returnGeom=Y&getAddrDetails=N`;
            return new Promise((resolve, reject) => {
                https_1.default.get(url, (res) => {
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
                        }
                        else {
                            reject(new error_utils_1.NotFoundError('No coordinates found for the given postal code.'));
                        }
                    });
                }).on('error', (error) => {
                    console.error('Error fetching coordinates:', error);
                    reject(error);
                });
            });
        });
    }
}
exports.geolocator = new Geolocator();
