export type User = {
  id: string;
  name: string;
  role: string;
};

export type AuthStoreType = {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  logoutUser: () => void;
};
