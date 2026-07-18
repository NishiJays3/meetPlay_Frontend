import { apiFetch } from './api'
import type { Relationship } from './flats'

export interface ResidentFlatRef {
  id: string
  name: string
  number: string
  slug: string
  relationship: Relationship
  isPrimary: boolean
}

export interface Resident {
  id: string
  email: string
  fullName: string
  phone: string | null
  role: 'resident'
  isActive: boolean
  createdAt: string
  updatedAt: string
  flats: ResidentFlatRef[]
}

export interface CreateResidentInput {
  fullName: string
  email: string
  password: string
  phone?: string
  flatId?: string
  relationship?: Relationship
  isPrimary?: boolean
}

export function listResidents() {
  return apiFetch<{ residents: Resident[] }>('/residents').then(
    (d) => d.residents
  )
}

export function createResident(input: CreateResidentInput) {
  return apiFetch<{ resident: Resident }>('/residents', {
    method: 'POST',
    body: JSON.stringify(input),
  }).then((d) => d.resident)
}
