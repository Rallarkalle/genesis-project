
type GeniAuthResponse = {
  status?: "authorized" | "unknown";
  access_token?: string;
  refresh_token?: string;
  error?: {
    message?: string;
  };
};

declare global {
  interface Window {
    Geni: {
      init: (options: { app_id: string }) => void;
      connect: (callback: (response?: GeniAuthResponse) => void) => void;
    };
  }
}

export {};