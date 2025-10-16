import axiosInstance from "@/utils/axiosInstance";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getAllPosition = createAsyncThunk(
  "position/getAllPosition",
  async () => {
    const response = await axiosInstance.get("positions");
    return response.data;
  }
);

export const getPositionByIdApi = createAsyncThunk(
  "position/getPositionById",
  async (id: number) => {
    const response = await axiosInstance.get(`positions/${id}`);
    return response.data;
  }
);

export const createPosition = createAsyncThunk(
  "position/createPosition",
  async (payload: { positionName: string; description: string; positionStatus: string }) => {
    const response = await axiosInstance.post(`positions`, payload);
    return response.data;
  }
);

// --- Plain async helpers for TanStack Query --------------------------
// Các hàm bên dưới là các helper thuần async (không phải redux thunk). Chúng
// trả về dữ liệu đã được unwrap (thường là response.data.data) để dễ dùng
// trực tiếp với TanStack Query (`useQuery`, `useMutation`).
// Lưu ý: nếu cấu trúc API khác (ví dụ `response.data` trực tiếp), hãy điều
// chỉnh cho phù hợp với backend của bạn.
export const fetchPositions = async () => {
  // Gọi API lấy danh sách vị trí
  const response = await axiosInstance.get("positions");
  // Trả về mảng positions (giả định backend đóng gói payload trong response.data.data)
  return response?.data?.data;
};

export const fetchPositionById = async (id: number) => {
  // Gọi API lấy chi tiết 1 position theo id
  const response = await axiosInstance.get(`positions/${id}`);
  // Trả về object position
  return response?.data?.data;
};

export const createPositionApi = async (payload: {
  positionName: string;
  description: string;
  positionStatus: string;
}) => {
  // Gọi API tạo mới position. Dùng trong useMutation (mutations):
  // - mutate / mutateAsync để thực hiện
  // - onSuccess => invalidate queries (ví dụ invalidate 'positions')
  const response = await axiosInstance.post(`positions`, payload);
  return response?.data?.data;
};

export const updatePositionApi = async ({
  id,
  payload,
}: {
  id: number;
  payload: Partial<{ positionName: string; description: string; positionStatus: string }>;
}) => {
  // Gọi API cập nhật position theo id
  const response = await axiosInstance.put(`positions/${id}`, payload);
  return response?.data?.data;
};

export const deletePositionApi = async (id: number) => {
  // Gọi API xóa position theo id. Thường dùng cùng useMutation và
  // sau khi thành công thì invalidate lại cache 'positions'.
  const response = await axiosInstance.delete(`positions/${id}`);
  return response?.data;
};
