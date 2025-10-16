import store from "@/redux/store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Slot } from "expo-router";
import React from "react";
import { Provider } from "react-redux";
// Khởi tạo QueryClient mặc định cho toàn bộ ứng dụng.
// QueryClient chứa cache, settings cho các query/mutation.
// Bạn có thể cấu hình thêm (defaultOptions, logger, etc.) tại đây.
const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        // RootLayout được expo-router dùng như layout gốc; đặt QueryClientProvider ở
        // đây đảm bảo mọi component con (các screen trong Slot) đều có thể truy cập
        // context của TanStack Query thông qua useQuery / useMutation / useQueryClient.
        // Nếu QueryClientProvider không bao bọc, gọi useQueryClient() trong các
        // component sẽ ném lỗi: "No QueryClient set, use QueryClientProvider to set one".
        <Slot />
      </QueryClientProvider>
    </Provider>
  );
}
