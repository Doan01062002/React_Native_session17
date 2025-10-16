import { createPositionApi } from "@/apis/position.api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import PositionForm from "../../../components/PositionForm";
import { Position } from "../../../types";

export default function AddPositionScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const createMutation = useMutation({
    mutationFn: (data: Omit<Position, "id" | "createdAt">) =>
      createPositionApi({
        positionName: data.positionName,
        description: data.description,
        positionStatus: data.positionStatus,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["positions"] });
      if (router.canGoBack()) router.back();
    },
  });

  // Giải thích:
  // - useMutation trả về object để gọi mutate / mutateAsync
  // - onSuccess: dùng để invalidate cache (refresh list) và chuyển màn hình
  // - queryClient.invalidateQueries({ queryKey: ['positions'] }) sẽ khiến
  //   useQuery(['positions']) refetch dữ liệu mới từ API

  const handleAddPosition = async (data: Omit<Position, "id" | "createdAt">) => {
    try {
      await createMutation.mutateAsync(data);
    } catch (e) {
      console.error("Create position failed", e);
    }
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <PositionForm onSubmit={handleAddPosition} submitButtonText="Thêm vị trí" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
});
