import axios from "axios";
import { BaseUrl } from "./BaseUrl";



export const createRecipe = (data) => {
  return axios.post(`${BaseUrl}/recipes`, data);
};


export const getAllRecipes = () => {
  return axios.get(`${BaseUrl}/recipes`);
};

export const getSingleRecipe = (id) => {
  return axios.get(`${BaseUrl}/recipes/${id}`);
};


export const updateRecipe = (id, data) => {
  return axios.put(`${BaseUrl}/recipes/${id}`, data);
};


export const deleteRecipe = (id) => {
  return axios.delete(`${BaseUrl}/recipes/${id}`);
};
