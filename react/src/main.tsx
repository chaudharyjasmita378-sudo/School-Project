import { createRoot } from "react-dom/client";
import "./assets/css/global.css";
import Routerconfig from "./router/Router";
import AuthProvider from "./context/provider/AuthProvider";
import { Toaster } from "sonner";
import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";
import store, { persistor } from "./config/store";


createRoot(document.getElementById("root")!).render(
  <>
    <AuthProvider>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <Toaster richColors />
          <Routerconfig />
        </PersistGate>
      </Provider>
    </AuthProvider>
  </>,
);
