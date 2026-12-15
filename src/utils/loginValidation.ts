export type LoginError = "empty_fields"

export interface LoginValidationResult {
  valid: boolean
  error: LoginError | null
  message: string
}

export function validateLogin(email: string, senha: string): LoginValidationResult {
  if (!email.trim() || !senha.trim()) {
    return {
      valid: false,
      error: "empty_fields",
      message: "Preencha o e-mail e a senha para continuar.",
    }
  }

  return {
    valid: true,
    error: null,
    message: "",
  }
}
