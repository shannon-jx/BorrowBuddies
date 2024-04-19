import axios from 'axios';

const instance = axios.create({
    baseURL: 'https://borrowbuddies-backend.vercel.app/api',
});

export default instance;
