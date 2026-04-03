import API from "./axios";
import { API_BASE } from "../config";



/* ---------- PRODUCTS ---------- */

export const getBrands = () => API.get("/system/get_brands");



//display service/ catrgory in home page
export const getServiceCategories = async () => {
  const res = await fetch(`${API_BASE}/system/get_categories/true`);
  return await res.json();
  
};
//api for models by brand
export const getModelsByBrand = (brand) => {
  return API.get(`/product/brand/${brand}/models`);
};

//api for seris by brand
export const getSeriesByBrand = (brand) => {
  return API.get(`/product/brand/${brand}/series`);
};
//disply each seris on click 
export const getModelsBySeries = (brand, series) => {
  return API.get(`/product/brand/${brand}/${series}/models`);
  
};
//api for varints
export const getVariantsByModel = (brand, model) => {
  return API.get(`/product/${brand}/${model}`);
};

export const getQuestionsByModelSlug = (modelSlug) => {
  return API.get(`/sell/questions/${modelSlug}`);
};


export const createSellListing = (data) =>
  API.post("/sell/listings", data);

export const getBrandsByCategory = (category) =>
  API.get(`/system/get_brands/${category}`);


export const getProductsByBrand = (brand) =>
  API.get(`/product/brand/${brand}/products`);








/* ---------- AUTH ---------- */

export const loginUser = (data) =>
  API.post("/auth/login", data);

export const registerUser = (data) =>
  API.post("/auth/register", data);

/* 🔥 ADD THESE FOR OTP LOGIN */

export const requestOtp = (data) =>
  API.post("/auth/request_otp", data);

export const verifyOtp = (data) =>
  API.post("/auth/verify_otp", data);

/* ---------- CART ---------- */

export const addToCart = (data) =>
  API.post("/cart/add", data);

export const initiateLogin = (data) =>
  API.post("/auth/initiate", data);

