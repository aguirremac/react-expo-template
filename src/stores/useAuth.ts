import { getMe, loginUser, logoutRequest } from "@/actions/auth";
import * as SecureStore from "expo-secure-store";
// import { jwtDecode } from "jwt-decode";
import { create } from "zustand";

export type AuthUser = {
  user: string;
  sid: string;
};

type serviceProvider = {
  _id: string;
  name: string;
  siteId: string;
  type: string;
};

export type User = {
  createdAt: string;
  defaultOrg: string;
  deletedAt: string;
  email: string;
  name: string;
  password: string;
  status: string;
  updatedAt: string;
  type: string;
  serviceProviders: serviceProvider[];
  _id: string;
};

type AuthStore = {
  user: User | null;
  isAuthLoading: boolean;

  setUser: (user: User | null) => void;
  clearAuth: () => void;

  login: (data: Record<string, any>) => Promise<User | null>;
  logout: () => Promise<void>;

  initAuth: () => Promise<void>;
};

// const isTokenExpired = (token: string) => {
//   try {
//     const decoded: { exp: number } = jwtDecode(token);
//     return decoded.exp < Math.floor(Date.now() / 1000);
//   } catch {
//     return true;
//   }
// };

export const useAuth = create<AuthStore>((set, get) => ({
  user: null,
  isAuthLoading: false,

  setUser: (user) => set({ user }),
  clearAuth: () => set({ user: null }),

  login: async (data) => {
    const loggedUser = await loginUser(data);

    if (!loggedUser) {
      get().clearAuth();
      return null;
    }

    set({ user: loggedUser });
    return loggedUser;
  },

  logout: async () => {
    await logoutRequest();
    await SecureStore.deleteItemAsync("accessToken");
    await SecureStore.deleteItemAsync("userId");
    set({ user: null });
  },

  initAuth: async () => {
    set({ isAuthLoading: true });
    try {
      const accessToken = await SecureStore.getItemAsync("accessToken");

      let user = null;

      if (accessToken) {
        user = await getMe(() => get().clearAuth());
        set({ user });
      }

      // if (accessToken && !isTokenExpired(accessToken)) {
      //   user = await getMe(() => get().clearAuth());
      //   console.log("user", user);
      //   set({ user });
      // }
    } catch (err) {
      console.log("Init auth failed", err);
      set({ user: null });
    } finally {
      set({ isAuthLoading: false });
    }
  },
}));
