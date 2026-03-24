import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { auth } from "../firebase";
import {
  clearStoredAdminToken,
  fetchAdminProfile,
  loginAdmin,
} from "../services/adminApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adminProfile, setAdminProfile] = useState(null);
  const [adminLoading, setAdminLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    let active = true;

    async function hydrateAdminSession() {
      try {
        const profile = await fetchAdminProfile();
        if (active) {
          setAdminProfile(profile);
        }
      } finally {
        if (active) {
          setAdminLoading(false);
        }
      }
    }

    hydrateAdminSession();

    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(
    () => {
      const isAdmin = !!adminProfile;

      async function signInAdmin(loginId, password) {
        const profile = await loginAdmin({ loginId, password });
        try {
          await signInWithEmailAndPassword(auth, profile?.email, password);
        } catch (error) {
          if (error?.code === "auth/user-not-found") {
            await createUserWithEmailAndPassword(auth, profile?.email, password);
          } else {
            throw new Error(
              "Admin backend login succeeded, but Firebase auth failed. Ensure Firebase admin user password matches backend ADMIN_LOGIN_PASSWORD.",
            );
          }
        }
        setAdminProfile(profile);
      }

      async function signOutAdmin() {
        clearStoredAdminToken();
        await signOut(auth);
        setAdminProfile(null);
      }

      return {
        user,
        loading: loading || adminLoading,
        isAdmin,
        adminProfile,
        signIn: (email, password) => signInWithEmailAndPassword(auth, email, password),
        signUp: (email, password) =>
          createUserWithEmailAndPassword(auth, email, password),
        signOutUser: async () => {
          clearStoredAdminToken();
          setAdminProfile(null);
          await signOut(auth);
        },
        signInAdmin,
        signOutAdmin,
      };
    },
    [adminLoading, adminProfile, loading, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
