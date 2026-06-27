export type GardenServiceStatus = 'Available' | 'Limited' | 'Unavailable'

export type GardenService = {
  id: string
  service: string
  provider: string
  location: string
  nextAvailable: string
  status: GardenServiceStatus
}

const services = [
  'Lawn mowing',
  'Hedge trimming',
  'Tree pruning',
  'Weed control',
  'Garden waste removal',
  'Mulching',
  'Irrigation maintenance',
  'Seasonal planting',
  'Soil improvement',
  'Garden bed restoration',
]

const providers = [
  'GreenCare Services',
  'Urban Garden Co',
  'Southern Grounds',
  'Canopy & Co',
  'Lawn Logic',
  'Native Bloom Services',
  'Evergreen Maintenance',
  'Capital Garden Works',
]

const locations = [
  'Canberra ACT',
  'Queanbeyan NSW',
  'Woden ACT',
  'Tuggeranong ACT',
  'Belconnen ACT',
  'Gungahlin ACT',
  'Fyshwick ACT',
  'Kingston ACT',
  'Molonglo ACT',
  'Weston Creek ACT',
]

const statuses: GardenServiceStatus[] = ['Available', 'Limited', 'Unavailable']

function getNextAvailable(index: number, status: GardenServiceStatus) {
  if (status === 'Unavailable') return 'Not currently available'

  const baseDate = new Date(Date.UTC(2026, 6, 1))
  baseDate.setUTCDate(baseDate.getUTCDate() + (index % 90))

  return new Intl.DateTimeFormat('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(baseDate)
}

export const gardenServices: GardenService[] = Array.from(
  { length: 300 },
  (_, index) => {
    const status = statuses[index % statuses.length]

    return {
      id: `GS-${String(1001 + index).padStart(4, '0')}`,
      service: services[index % services.length],
      provider: providers[(index + Math.floor(index / services.length)) % providers.length],
      location: locations[(index * 3) % locations.length],
      nextAvailable: getNextAvailable(index, status),
      status,
    }
  },
)

export function getGardenServiceStatusTone(status: GardenServiceStatus) {
  if (status === 'Available') return 'successMedium'
  if (status === 'Limited') return 'warningMedium'
  return 'errorMedium'
}
