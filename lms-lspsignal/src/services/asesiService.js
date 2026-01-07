import { apiInstanceAuth } from "../utils/axios";

export const getAsesis = async () => apiInstanceAuth.get('/asesis').then(res => res.data)

export const getDetailAsesi = async (id) => apiInstanceAuth.get(`/asesis/${id}`).then(res => res.data)

export const createAsesi = async (data) => apiInstanceAuth.post('/asesis', data, {
    headers : {
        "Content-Type": "multiple/form-data"
    }
}).then((res) => res.data)

export const update = async (data, id) => apiInstanceAuth.put(`/asesis/${id}`, data, {
    headers : {
        "Content-Type": "multiple/form-data"
    }
}).then((res) => res.data)

export const deleteAsesi = async (id) => apiInstanceAuth.delete(`/asesis/${id}`).then(res => res.data)