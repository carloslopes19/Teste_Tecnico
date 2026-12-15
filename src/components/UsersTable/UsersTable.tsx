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
            <th>Foto</th>
            <th>Nome</th>
            <th>Username</th>
            <th>Email</th>
            <th>Telefone</th>
            <th>Empresa</th>
            <th>Cargo</th>
            <th>Cidade</th>
            <th>Estado</th>
            <th>Sexo</th>
            <th>Idade</th>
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
              <td>
                <img
                  className={styles.avatar}
                  src={user.image}
                  alt={getFullName(user)}
                  width={40}
                  height={40}
                  loading="lazy"
                />
              </td>
              <td className={styles.name}>{getFullName(user)}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.company.name}</td>
              <td>{user.company.title}</td>
              <td>{user.address.city}</td>
              <td>{user.address.state}</td>
              <td>{formatGender(user.gender)}</td>
              <td>{user.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}