import AxiosConfig from "./axiosConfig";

const RESOURCE = '/publishers';

export async function getAllPublishers() {
    const response = await AxiosConfig.get(RESOURCE);
    return response.data;
}