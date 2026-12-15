import { useUsers } from "./hooks/useUsers";

export default function App() {
  const { data: users, isLoading, isError } = useUsers()

  if (isLoading) { return <p>Carregando...</p> }
  if (isError) { return <p>Erro ao carregar usuários.</p> }

  return <p>{users?.length} usuarios carregados</p>
}