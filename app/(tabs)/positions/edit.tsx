import { fetchPositionById, updatePositionApi } from "@/apis/position.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text } from "react-native";
import PositionForm from "../../../components/PositionForm";

export default function EditPositionScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const positionId = Number(id);
  const queryClient = useQueryClient();

  const { data: position, isLoading } = useQuery({
    queryKey: ["positions", positionId],
    queryFn: () => fetchPositionById(positionId),
    enabled: !Number.isNaN(positionId),
  });

  const updateMutation = useMutation({
    mutationFn: (payload: any) => updatePositionApi({ id: positionId, payload }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["positions"] });
      if (router.canGoBack()) router.back();
    },
  });

  // Giải thích chi tiết:
  // - useQuery(['positions', id]) để fetch chi tiết 1 position. Key gồm id
  //   nên cache sẽ lưu riêng cho từng id.
  // - useMutation được cấu hình với updatePositionApi. Khi mutate thành công
  //   ta invalidate query của danh sách để dữ liệu list được cập nhật.
  // - Bạn có thể làm optimistic update bằng cách:
  //     1) onMutate -> cập nhật cache tạm thời
  //     2) onError -> rollback
  //     3) onSettled/onSuccess -> invalidate hoặc refetch

  const handleUpdatePosition = async (data: any) => {
    if (position) {
      try {
        await updateMutation.mutateAsync(data);
      } catch (e) {
        console.error("Update failed", e);
      }
    }
  };

  if (isLoading) return <ActivityIndicator size="large" />;
  if (!position) return <Text style={styles.errorText}>Không tìm thấy vị trí.</Text>;

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <PositionForm
        onSubmit={handleUpdatePosition}
        initialValues={{
          positionName: position.positionName,
          description: position.description,
          positionStatus: position.positionStatus,
        }}
        submitButtonText="Cập nhật"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  errorText: { textAlign: "center", marginTop: 50, fontSize: 18, color: "red" },
});
