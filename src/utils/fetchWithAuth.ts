import * as SecureStore from "expo-secure-store";

// const apiUrl = Constants.expoConfig?.extra?.API_BASE_URL;
// let isRefreshing = false;
// let refreshPromise: Promise<void> | null = null;

export const fetchWithAuth = async <T = unknown>(
  input: RequestInfo,
  init: RequestInit = {},
  options?: { clearAuthCallback?: () => void; ignore401?: boolean },
): Promise<T> => {
  const { clearAuthCallback, ignore401 } = options || {};

  const token = await SecureStore.getItemAsync("accessToken");
  const userId = await SecureStore.getItemAsync("userId");

  const isFormData =
    init.body && typeof init.body === "object" && (init.body as any)._parts;

  let res = await fetch(input, {
    ...init,
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      Authorization: `Bearer ${token}`,
      Cookie: `sid=${token}; user=${userId}`,
      ...(init.headers || {}),
    },
  });

  if (res.status === 401 && !ignore401) {
    if (clearAuthCallback) clearAuthCallback();
    throw new Error("Unauthorized");
  }
  // if (res.status === 401 && !ignore401) {
  //   try {
  //     if (!isRefreshing) {
  //       isRefreshing = true;
  //       refreshPromise = refreshAccessToken();
  //     }

  //     await refreshPromise;
  //     isRefreshing = false;

  //     const newToken = await SecureStore.getItemAsync("accessToken");

  //     res = await fetch(input, {
  //       ...init,
  //       headers: {
  //         "Content-Type": "application/json",
  //         Authorization: `Bearer ${newToken}`,
  //         ...(init.headers || {}),
  //       },
  //     });
  //   } catch (err) {
  //     isRefreshing = false;
  //     if (clearAuthCallback) clearAuthCallback();
  //     throw err;
  //   }
  // }

  if (!res.ok) {
    let message = `HTTP error ${res.status}`;

    try {
      const errorData = await res.json();
      message = errorData?.message || errorData?.error || message;
    } catch {}

    throw new Error(message);
  }

  return res.json();
};

// async function refreshAccessToken() {
//   const refreshToken = await SecureStore.getItemAsync("refreshToken");

//   const res = await fetch(`${apiUrl}/api/auth/refresh`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({ refreshToken }),
//   });

//   if (!res.ok) {
//     throw new Error("Refresh token failed");
//   }

//   const data = await res.json();

//   await SecureStore.setItemAsync("accessToken", data.accessToken);
// }
