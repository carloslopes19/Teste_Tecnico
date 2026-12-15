import { useState } from "react"
import { validateLogin } from "@/utils/loginValidation"
import styles from "./Login.module.css"
import { useNavigate } from "react-router"

export default function Login() {
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setSuccess("")

    /* Validacao minima: campos nao podem estar vazios */
    const validation = validateLogin(email, senha)
    if (!validation.valid) {
      setError(validation.message)
      return
    }

    setLoading(true)

    /* Simulacao de login (apenas front) */
    setTimeout(() => {
      setLoading(false)
      setSuccess("Login realizado com sucesso!")
      navigate("/dashboard")
    }, 800)
  }

  return (
    <form className={styles.container} onSubmit={handleSubmit} noValidate>
      <div className={styles.card}>
        <div className={styles.title}>
          <span className={styles.accent}>&#9679;</span> Login
        </div>
        <p className={styles.subtitle}>Acesse sua conta</p>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="email">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            className={styles.input}
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="senha">
            Senha
          </label>
          <input
            id="senha"
            type="password"
            className={styles.input}
            placeholder="••••••••"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            autoComplete="current-password"
          />
        </div>

        <button className={styles.button} type="submit" disabled={loading}>
          {loading ? "Acessando..." : "Entrar"}
        </button>

        {error && <p className={styles.errorText}>{error}</p>}
        {success && <p className={styles.success}>{success}</p>}
      </div>
    </form>
  )
}
