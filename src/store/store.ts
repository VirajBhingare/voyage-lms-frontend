import { configureStore, Middleware } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import authReducer, { logout } from "@/store/slices/authSlice";
import { authApi } from "@/store/services/authApi";
import { userApi } from "@/store/services/userApi";

const resetApiStateOnLogout: Middleware = (storeAPI) => (next) => (action) => {
  if (logout.match(action)) {
    storeAPI.dispatch(authApi.util.resetApiState());
    storeAPI.dispatch(userApi.util.resetApiState());
  }
  return next(action);
};

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware, userApi.middleware)
      .concat(resetApiStateOnLogout),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
