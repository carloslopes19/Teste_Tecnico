import { useLocation, useNavigate, useParams } from 'react-router'
import { ArrowLeft, Building2, Contact, CreditCard, MapPin, UserRound, UserX } from 'lucide-react'
import { useUser } from '@/hooks/useUser'
import { ApiError } from '@/services/api'
import { InfoSection } from '@/components/InfoSection/InfoSection'
import {
  formatAddress,
  formatDate,
  formatEyeColor,
  formatGender,
  formatMeasure,
  getFullName,
  maskCardNumber,
} from '@/utils/format'
import styles from './UserDetail.module.css'
import { ErrorState } from '@/components/ErrorState/ErrorState'
import { Skeleton } from '@/components/Skeleton/Skeleton'

export default function UserDetail() {
  const { id } = useParams()
  const userId = Number(id)
  const isValidId = Number.isInteger(userId) && userId > 0

  const navigate = useNavigate()
  const location = useLocation()
  const { data: user, isLoading, isError, error, refetch, isFetching } = useUser(userId)

  // Se a pessoa abriu o link direto, não há página anterior no app:
  // nesse caso, "Voltar" leva ao Dashboard.
  function goBack() {
    if (location.key === 'default') {
      navigate('/dashboard')
    } else {
      navigate(-1)
    }
  }

  const backButton = (
    <button type="button" className={styles.backButton} onClick={goBack}>
      <ArrowLeft size={18} aria-hidden />
      Voltar
    </button>
  )

  const isNotFound = !isValidId || (error instanceof ApiError && error.status === 404)

  if (isNotFound) {
    return (
      <main className={styles.page}>
        {backButton}
        <ErrorState
          icon={UserX}
          title="Usuário não encontrado."
          message="Verifique o link ou volte para a lista de funcionários."
        />
      </main>
    )
  }

  if (isLoading) {
    return (
      <main className={styles.page} aria-busy="true">
        <p className="sr-only" role="status">
          Carregando usuário...
        </p>

        <div className={styles.header}>
          <Skeleton width={96} height={96} radius={999} />
          <div className={styles.skeletonText}>
            <Skeleton width={220} height={28} />
            <Skeleton width={160} height={16} />
          </div>
        </div>

        <div className={styles.sections}>
          {Array.from({ length: 5 }, (_, index) => (
            <Skeleton key={index} height={180} radius={12} />
          ))}
        </div>
      </main>
    )
  }

 if (isError || !user) {
    return (
      <main className={styles.page}>
        {backButton}
        <ErrorState onRetry={() => refetch()} isRetrying={isFetching} />
      </main>
    )
  }

  return (
    <main className={styles.page}>
      {backButton}

      <header className={styles.header}>
        <img
          className={styles.avatar}
          src={user.image}
          alt={getFullName(user)}
          width={96}
          height={96}
        />
        <div>
          <h1 className={styles.name}>{getFullName(user)}</h1>
          <p className={styles.role}>
            {user.company.title} · {user.company.name}
          </p>
        </div>
      </header>

      <div className={styles.sections}>
        <InfoSection
          title="Dados pessoais"
          icon={UserRound}
          items={[
            { label: 'Nome', value: user.firstName },
            { label: 'Sobrenome', value: user.lastName },
            { label: 'Maiden name', value: user.maidenName || '-' },
            { label: 'Username', value: user.username },
            { label: 'Data de nascimento', value: formatDate(user.birthDate) },
            { label: 'Idade', value: `${user.age} anos` },
            { label: 'Sexo', value: formatGender(user.gender) },
            { label: 'Tipo sanguíneo', value: user.bloodGroup },
            { label: 'Altura', value: formatMeasure(user.height, 'cm') },
            { label: 'Peso', value: formatMeasure(user.weight, 'kg') },
            { label: 'Cor dos olhos', value: formatEyeColor(user.eyeColor) },
          ]}
        />

        <InfoSection
          title="Contato"
          icon={Contact}
          items={[
            { label: 'Email', value: <a href={`mailto:${user.email}`}>{user.email}</a> },
            { label: 'Telefone', value: <a href={`tel:${user.phone}`}>{user.phone}</a> },
          ]}
        />

        <InfoSection
          title="Endereço"
          icon={MapPin}
          items={[
            { label: 'Rua', value: user.address.address },
            { label: 'Cidade', value: user.address.city },
            { label: 'Estado', value: user.address.state },
            { label: 'CEP', value: user.address.postalCode },
            { label: 'País', value: user.address.country },
          ]}
        />

        <InfoSection
          title="Empresa"
          icon={Building2}
          items={[
            { label: 'Nome', value: user.company.name },
            { label: 'Departamento', value: user.company.department },
            { label: 'Cargo', value: user.company.title },
            { label: 'Endereço da empresa', value: formatAddress(user.company.address) },
          ]}
        />

        <InfoSection
          title="Dados bancários"
          icon={CreditCard}
          items={[
            { label: 'Banco', value: user.bank.cardType },
            { label: 'Cartão', value: maskCardNumber(user.bank.cardNumber) },
            { label: 'Validade', value: user.bank.cardExpire },
          ]}
        />
      </div>
    </main>
  )
}