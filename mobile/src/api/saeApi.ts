// Centralise tous les appels HTTP entre le mobile et le backend.
import axios from 'axios';

type LoginPayload = {
  username: string;
  password: string;
};

type AuthResponse = {
  username: string;
  token: string;
};

type UploadImageResponse = {
  url: string;
};

type UploadImagePayload = {
  fileUri: string;
  fileName: string;
  mimeType?: string;
  webFile?: File;
};

// Client HTTP utilise par l'application mobile pour parler au back Spring Boot.
const envApiUrl = process.env.EXPO_PUBLIC_API_URL?.trim();
const BASE_URL = envApiUrl || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const setAuthToken = (token: string | null) => {
  if (token) {
    api.defaults.headers.common['X-Auth-Token'] = token;
    return;
  }

  delete api.defaults.headers.common['X-Auth-Token'];
};

export const login = async (payload: LoginPayload): Promise<AuthResponse> => {
  const res = await api.post('/auth/login', payload);
  return res.data;
};

export const logout = async () => {
  await api.post('/auth/logout');
};

export const getSaes = async () => {
  const res = await api.get('/saes');
  return res.data;
};

export const getSaeNoteStats = async (id: number) => {
  const res = await api.get(`/saes/${id}/notes/stats`);
  return res.data;
};

export const getSaesByAnnee = async (annee: number) => {
  const res = await api.get(`/saes/annee/${annee}`);
  return res.data;
};

export const addSae = async (saeData: any) => {
  const res = await api.post('/saes', saeData);
  return res.data;
};

export const uploadImage = async ({
  fileUri,
  fileName,
  mimeType,
  webFile,
}: UploadImagePayload): Promise<UploadImageResponse> => {
  const formData = new FormData();

  if (webFile) {
    formData.append('file', webFile, fileName);
  } else {
    formData.append('file', {
      uri: fileUri,
      name: fileName,
      type: mimeType || 'image/jpeg',
    } as any);
  }

  const res = await api.post('/uploads/images', formData, {
    timeout: 20000,
  });

  return res.data;
};

export const getUes = async () => {
  const res = await api.get('/ues');
  return res.data;
};

export const getAcs = async () => {
  const res = await api.get('/acs');
  return res.data;
};

export default api;