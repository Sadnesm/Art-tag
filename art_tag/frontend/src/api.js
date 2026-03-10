import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const fetchImages = (tags = '') => {
    const url = tags ? `${API_URL}images/?tags=${tags}` : `${API_URL}images/`;
    return axios.get(url);
};

export const uploadImage = (formData) => {
    return axios.post(`${API_URL}images/`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
};