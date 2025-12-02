import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import PostList from "./components/PostList";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import App from "./components/App";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <App /> */}
    {/* <QueryClientProvider client={queryClient}>
      <PostList />
      <ReactQueryDevtools />
    </QueryClientProvider> */}
    {/* <Practice /> */}
    <App />
  </StrictMode>
);
