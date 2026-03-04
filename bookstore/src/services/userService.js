import axios from "axios";
import AxiosConfig from "./axiosConfig";

const RESOURCE = '/Auth';

export async function loginUser(userData) {
    const response = await AxiosConfig.post(`${RESOURCE}/login`, userData);
    return response.data;
}

export async function getUserProfile() {
    const response = await AxiosConfig.get(`${RESOURCE}/profile`);
    return response.data;
}