import { create } from 'zustand';

interface Settings {
  siteName_fr: string;
  siteName_ar: string;
  siteDescription_fr: string;
  siteDescription_ar: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress_fr: string;
  contactAddress_ar: string;
  socialFacebook: string;
  socialTwitter: string;
  socialLinkedIn: string;
  socialInstagram: string;
  logoUrl: string;
}

interface SettingsStore {
  settings: Settings | null;
  loading: boolean;
  fetchSettings: () => Promise<void>;
}

export const useSettingsStore = create<SettingsStore>((set) => ({
  settings: null,
  loading: true,
  fetchSettings: async () => {
    try {
      const res = await fetch("/api/settings");
      if (res.ok) {
        const data = await res.json();
        set({ settings: data, loading: false });
      } else {
        set({ loading: false });
      }
    } catch (error) {
      console.error("Failed to fetch settings", error);
      set({ loading: false });
    }
  },
}));
