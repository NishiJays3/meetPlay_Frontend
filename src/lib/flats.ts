import { apiFetch } from './api'

export type Relationship = 'owner' | 'tenant' | 'family'

export interface Flat {
  id: string
  slug: string
  name: string
  number: string
  block: string | null
  floor: number | null
  bhk: number | null
  areaSqft: number | null
  ownerName: string | null
  isOccupied: boolean
  notes: string | null
  createdAt: string
  updatedAt: string
  residentCount?: number
}

export interface FlatResidentRow {
  membershipId: string
  relationship: Relationship
  isPrimary: boolean
  id: string
  fullName: string
  email: string
  phone: string | null
}

export interface FlatDetail extends Flat {
  residents: FlatResidentRow[]
}

export interface CreateFlatInput {
  name: string
  number: string
  block?: string
  floor?: number | string
  bhk?: number | string
  areaSqft?: number | string
  ownerName?: string
  notes?: string
}

export function listFlats() {
  return apiFetch<{ flats: Flat[] }>('/flats').then((d) => d.flats)
}

export function getFlat(slug: string) {
  return apiFetch<{ flat: FlatDetail }>(`/flats/${slug}`).then((d) => d.flat)
}

export function createFlat(input: CreateFlatInput) {
  return apiFetch<{ flat: Flat }>('/flats', {
    method: 'POST',
    body: JSON.stringify(input),
  }).then((d) => d.flat)
}

export function assignResident(
  flatId: string,
  input: { residentId: string; relationship: Relationship; isPrimary: boolean }
) {
  return apiFetch(`/flats/${flatId}/residents`, {
    method: 'POST',
    body: JSON.stringify(input),
  })
}

export function removeResident(flatId: string, residentId: string) {
  return apiFetch(`/flats/${flatId}/residents/${residentId}`, {
    method: 'DELETE',
  })
}

export interface FlatMate {
  id: string
  fullName: string
  email: string
  phone: string | null
  relationship: Relationship
  isPrimary: boolean
  isYou: boolean
}

export type MyFlat = Flat & {
  relationship: Relationship
  isPrimary: boolean
  residents: FlatMate[]
}

// Resident self-service.
export function listMyFlats() {
  return apiFetch<{ flats: MyFlat[] }>('/my/flats').then((d) => d.flats)
}
