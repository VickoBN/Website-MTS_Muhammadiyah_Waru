import { useCallback, useEffect, useState } from "react";

export const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:8000"
).replace(/\/$/, "");

const TOKEN_KEY = "mts_access_token";
const REFRESH_KEY = "mts_refresh_token";

export const token = {
  get: () => sessionStorage.getItem(TOKEN_KEY),

  set: (access, refresh) => {
    sessionStorage.setItem(TOKEN_KEY, access);

    if (refresh) {
      sessionStorage.setItem(REFRESH_KEY, refresh);
    }
  },

  clear: () => {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(REFRESH_KEY);
  },
};

export function mediaUrl(value) {
  if (!value) return "";
  if (/^(https?:|data:)/i.test(value)) return value;

  const separator = value.startsWith("/") ? "" : "/";
  return `${API_URL}${separator}${value}`;
}

export async function api(path, options = {}) {
  const { body, headers = {}, auth = false, ...rest } = options;
  const isFormData = body instanceof FormData;
  const url = `${API_URL}${path.startsWith("/") ? path : `/${path}`}`;

  const requestHeaders = {
    ...(!isFormData && body ? { "Content-Type": "application/json" } : {}),
    ...(auth && token.get() ? { Authorization: `Bearer ${token.get()}` } : {}),
    ...headers,
  };

  const requestBody =
    body && !isFormData && typeof body !== "string"
      ? JSON.stringify(body)
      : body;

  let response;
  try {
    response = await fetch(url, {
      ...rest,
      headers: requestHeaders,
      body: requestBody,
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Server belum dapat dijangkau. Pastikan layanan backend sedang aktif, lalu coba lagi.",
      );
    }
    throw error;
  }

  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const detail =
      data?.detail ||
      Object.entries(data || {})
        .map(([key, value]) => {
          const message = Array.isArray(value) ? value.join(", ") : value;
          return `${key}: ${message}`;
        })
        .join(" · ");

    throw new Error(detail || `Permintaan gagal (${response.status})`);
  }

  return data;
}

export function useApi(path, options = {}) {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: "",
  });

  const refresh = useCallback(async () => {
    setState((current) => ({ ...current, loading: true, error: "" }));

    try {
      const data = await api(path, options);
      setState({ data, loading: false, error: "" });
      return data;
    } catch (error) {
      setState({ data: null, loading: false, error: error.message });
      return null;
    }
  }, [path, JSON.stringify(options)]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { ...state, refresh };
}

export function useJudul(title) {
  useEffect(() => {
    document.title = `${title} · MTs Muhammadiyah Waru`;
  }, [title]);
}
