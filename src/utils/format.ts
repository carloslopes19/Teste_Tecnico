import type { Address, Gender, User } from '@/types/user'

export function getFullName(user: User): string {
  return `${user.firstName} ${user.lastName}`
}

const genderLabels: Record<Gender, string> = {
  male: 'Masculino',
  female: 'Feminino',
}

export function formatGender(gender: Gender): string {
  return genderLabels[gender]
}

// A API manda "1996-5-30" (sem zero à esquerda). new Date() com esse formato
// não é confiável em todos os navegadores, então montamos a data manualmente.
export function formatDate(date: string): string {
  const [year, month, day] = date.split('-')
  return `${day.padStart(2, '0')}/${month.padStart(2, '0')}/${year}`
}

// Mostra só os 4 últimos dígitos: "•••• •••• •••• 5044"
export function maskCardNumber(cardNumber: string): string {
  return `•••• •••• •••• ${cardNumber.slice(-4)}`
}

export function formatAddress(address: Address): string {
  return `${address.address}, ${address.city} - ${address.stateCode}, ${address.postalCode}`
}

// 193.24 -> "193,2 cm"
export function formatMeasure(value: number, unit: string): string {
  return `${value.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} ${unit}`
}

const eyeColorLabels: Record<string, string> = {
  Amber: 'Âmbar',
  Blue: 'Azul',
  Brown: 'Castanho',
  Gray: 'Cinza',
  Green: 'Verde',
  Hazel: 'Avelã',
  Red: 'Vermelho',
  Violet: 'Violeta',
}

export function formatEyeColor(color: string): string {
  return eyeColorLabels[color] ?? color
}