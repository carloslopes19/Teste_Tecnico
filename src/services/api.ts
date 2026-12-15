import { type User, type UsersResponse } from "@/types/user";

const BASE_URL = "https://dummyjson.com";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

//toda funcao assincrona que faz req pra uma api precisa de um await
async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`) // /users

  //quando a resposta não for ok, lança um erro com a mensagem e o status da resposta
  if (!response.ok) {
    throw new ApiError(`Falha ao requisitar ${path}`, response.status);
  }

  return response.json() as Promise<T>
}

export async function getUsers(): Promise<User[]> {
  const data = await request<UsersResponse>("/users?limit=0");
  
  return data.users
}
export async function getUserById(id: number): Promise<User> {
    return request<User>(`/users/${id}`);
}