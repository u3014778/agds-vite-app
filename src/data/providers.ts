export type ProviderStatus = 'Active' | 'Limited capacity' | 'Inactive'

export type Provider = {
  id: string
  name: string
  primaryContact: string
  email: string
  phone: string
  regions: string[]
  services: string[]
  status: ProviderStatus
}

export const providers: Provider[] = [
  {
    id: 'PR-2001',
    name: 'GreenCare Services',
    primaryContact: 'Amelia Hart',
    email: 'contact@greencare.example',
    phone: '02 6200 1001',
    regions: ['Canberra ACT', 'Woden ACT', 'Belconnen ACT'],
    services: ['Lawn mowing', 'Tree pruning', 'Mulching'],
    status: 'Active',
  },
  {
    id: 'PR-2002',
    name: 'Urban Garden Co',
    primaryContact: 'Noah Singh',
    email: 'hello@urbangarden.example',
    phone: '02 6200 1002',
    regions: ['Queanbeyan NSW', 'Kingston ACT'],
    services: ['Hedge trimming', 'Garden waste removal', 'Seasonal planting'],
    status: 'Active',
  },
  {
    id: 'PR-2003',
    name: 'Southern Grounds',
    primaryContact: 'Mia Williams',
    email: 'support@southerngrounds.example',
    phone: '02 6200 1003',
    regions: ['Tuggeranong ACT', 'Weston Creek ACT'],
    services: ['Weed control', 'Soil improvement', 'Garden bed restoration'],
    status: 'Limited capacity',
  },
  {
    id: 'PR-2004',
    name: 'Canopy & Co',
    primaryContact: 'Lucas Chen',
    email: 'team@canopy.example',
    phone: '02 6200 1004',
    regions: ['Canberra ACT', 'Gungahlin ACT', 'Molonglo ACT'],
    services: ['Tree pruning', 'Irrigation maintenance'],
    status: 'Active',
  },
  {
    id: 'PR-2005',
    name: 'Lawn Logic',
    primaryContact: 'Isla Brown',
    email: 'bookings@lawnlogic.example',
    phone: '02 6200 1005',
    regions: ['Belconnen ACT', 'Gungahlin ACT'],
    services: ['Lawn mowing', 'Weed control'],
    status: 'Limited capacity',
  },
  {
    id: 'PR-2006',
    name: 'Native Bloom Services',
    primaryContact: 'Ethan Taylor',
    email: 'care@nativebloom.example',
    phone: '02 6200 1006',
    regions: ['Kingston ACT', 'Woden ACT', 'Fyshwick ACT'],
    services: ['Seasonal planting', 'Soil improvement', 'Mulching'],
    status: 'Active',
  },
  {
    id: 'PR-2007',
    name: 'Evergreen Maintenance',
    primaryContact: 'Ava Nguyen',
    email: 'service@evergreen.example',
    phone: '02 6200 1007',
    regions: ['Canberra ACT', 'Tuggeranong ACT'],
    services: ['Garden waste removal', 'Hedge trimming', 'Lawn mowing'],
    status: 'Inactive',
  },
  {
    id: 'PR-2008',
    name: 'Capital Garden Works',
    primaryContact: 'Oliver Martin',
    email: 'info@capitalgardenworks.example',
    phone: '02 6200 1008',
    regions: ['Molonglo ACT', 'Weston Creek ACT', 'Woden ACT'],
    services: ['Garden bed restoration', 'Irrigation maintenance'],
    status: 'Active',
  },
  {
    id: 'PR-2009',
    name: 'Courtyard Care',
    primaryContact: 'Grace Wilson',
    email: 'admin@courtyardcare.example',
    phone: '02 6200 1009',
    regions: ['Fyshwick ACT', 'Kingston ACT'],
    services: ['Weed control', 'Garden waste removal', 'Seasonal planting'],
    status: 'Active',
  },
  {
    id: 'PR-2010',
    name: 'Metro Mulch Group',
    primaryContact: 'Henry Davis',
    email: 'office@metromulch.example',
    phone: '02 6200 1010',
    regions: ['Gungahlin ACT', 'Belconnen ACT', 'Canberra ACT'],
    services: ['Mulching', 'Soil improvement'],
    status: 'Limited capacity',
  },
  {
    id: 'PR-2011',
    name: 'Pristine Pruning',
    primaryContact: 'Sophie Lee',
    email: 'contact@pristinepruning.example',
    phone: '02 6200 1011',
    regions: ['Queanbeyan NSW', 'Tuggeranong ACT'],
    services: ['Tree pruning', 'Hedge trimming'],
    status: 'Active',
  },
  {
    id: 'PR-2012',
    name: 'Grounded Gardens',
    primaryContact: 'Jack Miller',
    email: 'hello@groundedgardens.example',
    phone: '02 6200 1012',
    regions: ['Weston Creek ACT', 'Molonglo ACT'],
    services: ['Lawn mowing', 'Garden bed restoration', 'Weed control'],
    status: 'Active',
  },
]

export function getProviderStatusTone(status: ProviderStatus) {
  if (status === 'Active') return 'successMedium'
  if (status === 'Limited capacity') return 'warningMedium'
  return 'errorMedium'
}
