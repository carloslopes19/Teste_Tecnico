import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiError, getUserById } from "@/services/api";
import type { User } from "@/types/user";
import { userKeys } from "./queryKeys";

export function useUser(id: number) {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => getUserById(id),
    enabled: Number.isInteger(id) && id > 0,
    // Se a lista já está em cache (veio do Dashboard), mostra o usuário na hora,
    // sem esperar uma nova requisição
    initialData: () =>
      queryClient
        .getQueryData<User[]>(userKeys.all)
        ?.find((user) => user.id === id),
    initialDataUpdatedAt: () =>
      queryClient.getQueryState(userKeys.all)?.dataUpdatedAt,
    // 404 (usuário inexistente) não adianta tentar de novo
    retry: (failureCount, error) =>
      !(error instanceof ApiError && error.status === 404) && failureCount < 1,
  });
}