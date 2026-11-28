import { configureStore, combineReducers } from "@reduxjs/toolkit";
import UserReducer from "../reducer/user.reducer";
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";
import storage from "redux-persist/lib/storage";
const reduxStorage = (storage as any).default ?? storage;

const rootReducer = combineReducers({
    user:UserReducer,
})

const persistConfig= {
    key :"root",
    storage: reduxStorage,
}

const persistedReducer =  persistReducer (persistConfig , rootReducer)

const store = configureStore ({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
         getDefaultMiddleware({
        serializableCheck: {
            ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
    }),
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;
export default store;