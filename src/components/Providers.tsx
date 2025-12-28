"use client";

import React, { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/store/store";
import { restoreAuth } from "@/store/slices/authSlice";

const Providers = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    store.dispatch(restoreAuth());
  }, []);
  return <Provider store={store}>{children}</Provider>;
};

export default Providers;
