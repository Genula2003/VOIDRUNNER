export interface Contract {
  id: string
  title: string
  description: string
  reward: number
  timeLimit: number
  pickupPos: [number, number, number]
  deliveryPos: [number, number, number]
}

export const CONTRACTS: Contract[] = [
  {
    id: '1',
    title: 'Neon Slums Express',
    description: 'Deliver a package to the lower sectors.',
    reward: 500,
    timeLimit: 60,
    pickupPos: [5, 1, 5],
    deliveryPos: [30, 10, -30]
  },
  {
    id: '2',
    title: 'Data Core Transfer',
    description: 'Transport sensitive data to the corporate hub.',
    reward: 1200,
    timeLimit: 90,
    pickupPos: [-5, 1, -5],
    deliveryPos: [-40, 15, 40]
  }
]
