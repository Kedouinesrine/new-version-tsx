import axios from "axios";
import { Component } from "react";

const api = axios.create({
    baseURL:
    "https://localhost:5000/api",
});

export interface Template {
    id: number;
    name: string;
}

export const getTemplates = async ():Promise<Template[]> => {
    const response = await api.get<Template[]>("/Components/Templates");
    return response.data;
};

export const createTemplate = async(formData: FormData): Promise<Template> => {
    const response = await api.post<Template>("/Components/Templates", FormData,{
        headers: {"content-type":"multipart/from-data"}
    });
    return response.data;
};