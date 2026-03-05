import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../auth/slice/auth.slice";
import { studentNewsApi } from "../portals/student_portal/modules/dashboard/api/dashboard.api";
import { authApi } from "../auth/student_auth/api/authApi";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [studentNewsApi.reducerPath]: studentNewsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(studentNewsApi.middleware),
});

// Types for TypeScript apps
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
