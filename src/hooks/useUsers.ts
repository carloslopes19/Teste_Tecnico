import { getUsers } from "@/services/api";
import { userKeys } from "./queryKeys";
import { useQuery } from "@tanstack/react-query";

export function useUsers() {
  return useQuery({
    queryKey: userKeys.all,
    queryFn: getUsers,
  })
}