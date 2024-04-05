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
const axios_1 = __importDefault(require("axios"));
const error_utils_1 = require("./error.utils");
class Geolocator {
    getCoordinatesByPostalCode(postalCode) {
        return __awaiter(this, void 0, void 0, function* () {
            const url = `https://www.onemap.gov.sg/api/common/elastic/search?searchVal=${postalCode}&returnGeom=Y&getAddrDetails=N`;
            try {
                const response = yield axios_1.default.get(url);
                if (response.data.found > 0) {
                    const result = response.data.results[0];
                    return {
                        latitude: parseFloat(result.LATITUDE),
                        longitude: parseFloat(result.LONGITUDE)
                    };
                }
                throw new error_utils_1.NotFoundError('No coordinates found for the given postal code.');
            }
            catch (error) {
                console.error('Error fetching coordinates:', error);
                throw error;
            }
        });
    }
}
exports.geolocator = new Geolocator();
