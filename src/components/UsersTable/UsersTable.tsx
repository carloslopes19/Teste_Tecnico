import { useNavigate } from 'react-router'
import type { User } from '@/types/user'
import { formatGender, getFullName } from '@/utils/format'
import styles from './UsersTable.module.css'

interface UsersTableProps {
  users: User[]
}

export function UsersTable({ users }: UsersTableProps) {
  const navigate = useNavigate()

  if (users.length === 0) {
    return <p className={styles.empty}>Nenhum usuário encontrado.</p>
  }

  function openUser(id: number) {
    navigate(`/users/${id}`)
  }

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Funcionário</th>
            <th scope="col">Contato</th>
            <th scope="col">Empresa</th>
            <th scope="col">Localização</th>
            <th scope="col">Sexo</th>
            <th scope="col" className={styles.numeric}>
              Idade
            </th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              className={styles.row}
              tabIndex={0}
              onClick={() => openUser(user.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') openUser(user.id)
              }}
            >
              <td data-label="Funcionário">
                <div className={styles.person}>
                  <img
                    className={styles.avatar}
                    src={user.image}
                    alt={getFullName(user)}
                    width={40}
                    height={40}
                    loading="lazy"
                  />
                  <div className={styles.stack}>
                    <span className={styles.primary}>{getFullName(user)}</span>
                    <span className={styles.secondary}>@{user.username}</span>
                  </div>
                </div>
              </td>

              <td data-label="Contato">
                <div className={styles.stack}>
                  <span>{user.email}</span>
                  <span className={styles.secondary}>{user.phone}</span>
                </div>
              </td>

              <td data-label="Empresa">
                <div className={styles.stack}>
                  <span>{user.company.name}</span>
                  <span className={styles.secondary}>{user.company.title}</span>
                </div>
              </td>

              <td data-label="Localização">
                <div className={styles.stack}>
                  <span>{user.address.city}</span>
                  <span className={styles.secondary}>{user.address.state}</span>
                </div>
              </td>

              <td data-label="Sexo">
                <span className={`${styles.badge} ${styles[user.gender]}`}>
                  {formatGender(user.gender)}
                </span>
              </td>

              <td data-label="Idade" className={styles.numeric}>
                {user.age}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}