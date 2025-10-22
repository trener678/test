import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthContainer } from "./components/Auth/AuthContainer";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="App">
        <AuthContainer />
      </div>
    </QueryClientProvider>
  );
}

export default App;
