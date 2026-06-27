import { useMemo, useState } from 'react'
import { Box } from '@ag.ds-next/react/box'
import { Content } from '@ag.ds-next/react/content'
import { H1, H2 } from '@ag.ds-next/react/heading'
import { Prose } from '@ag.ds-next/react/prose'
import {
  generatePaginationRangeText,
} from '@ag.ds-next/react/pagination'
import { Select } from '@ag.ds-next/react/select'
import { Stack } from '@ag.ds-next/react/stack'
import { StatusBadge } from '@ag.ds-next/react/status-badge'
import {
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeaderSortable,
  TableRow,
} from '@ag.ds-next/react/table'
import { Text } from '@ag.ds-next/react/text'
import { TextInput } from '@ag.ds-next/react/text-input'
import { PaginatedTable } from '../components/PaginatedTable'
import { SearchFilter } from '../components/SearchFilter'
import {
  type GardenService,
  gardenServices,
  getGardenServiceStatusTone,
} from '../data/gardenServices'

type SortDirection = 'ASC' | 'DESC'
type SortKey =
  | 'id'
  | 'service'
  | 'provider'
  | 'location'
  | 'nextAvailable'
  | 'status'

const statusSortOrder = {
  Available: 1,
  Limited: 2,
  Unavailable: 3,
}

const monthSortOrder: Record<string, number> = {
  January: 0,
  February: 1,
  March: 2,
  April: 3,
  May: 4,
  June: 5,
  July: 6,
  August: 7,
  September: 8,
  October: 9,
  November: 10,
  December: 11,
}

function getDateSortValue(value: string) {
  if (value === 'Not currently available') return Number.MAX_SAFE_INTEGER

  const [day, month, year] = value.split(' ')

  return Date.UTC(
    Number(year),
    monthSortOrder[month] ?? 0,
    Number(day),
  )
}

function compareGardenServices(
  first: GardenService,
  second: GardenService,
  sortKey: SortKey,
) {
  if (sortKey === 'nextAvailable') {
    return (
      getDateSortValue(first.nextAvailable) -
      getDateSortValue(second.nextAvailable)
    )
  }

  if (sortKey === 'status') {
    return statusSortOrder[first.status] - statusSortOrder[second.status]
  }

  return first[sortKey].localeCompare(second[sortKey])
}

export function GardenServices() {
  const [keyword, setKeyword] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [provider, setProvider] = useState('')
  const [sortDirection, setSortDirection] = useState<SortDirection>('ASC')
  const [sortKey, setSortKey] = useState<SortKey>('id')
  const [status, setStatus] = useState('')

  const providerOptions = useMemo(
    () => [
      { label: 'All providers', value: '' },
      ...Array.from(new Set(gardenServices.map((service) => service.provider)))
        .sort()
        .map((providerName) => ({
          label: providerName,
          value: providerName,
        })),
    ],
    [],
  )

  const filteredServices = useMemo(
    () =>
      gardenServices.filter((service) => {
        const searchText = [
          service.id,
          service.service,
          service.provider,
          service.location,
        ]
          .join(' ')
          .toLowerCase()
        const matchesKeyword = searchText.includes(keyword.trim().toLowerCase())
        const matchesProvider = provider ? service.provider === provider : true
        const matchesStatus = status ? service.status === status : true

        return matchesKeyword && matchesProvider && matchesStatus
      }),
    [keyword, provider, status],
  )

  const sortedServices = useMemo(() => {
    const directionMultiplier = sortDirection === 'ASC' ? 1 : -1

    return [...filteredServices].sort(
      (first, second) =>
        compareGardenServices(first, second, sortKey) * directionMultiplier,
    )
  }, [filteredServices, sortDirection, sortKey])

  const totalPages = Math.max(1, Math.ceil(sortedServices.length / itemsPerPage))
  const pageStartIndex = (currentPage - 1) * itemsPerPage
  const paginatedServices = sortedServices.slice(
    pageStartIndex,
    pageStartIndex + itemsPerPage,
  )
  const itemRangeText = generatePaginationRangeText({
    currentPage,
    itemsPerPage,
    pluralNoun: 'services',
    singularNoun: 'service',
    totalItems: sortedServices.length,
  })

  function clearFilters() {
    setKeyword('')
    setProvider('')
    setStatus('')
    setCurrentPage(1)
  }

  function handleFilterChange(setValue: (value: string) => void, value: string) {
    setValue(value)
    setCurrentPage(1)
  }

  function handleItemsPerPageChange(nextItemsPerPage: number) {
    setItemsPerPage(nextItemsPerPage)
    setCurrentPage(1)
  }

  function handleSort(nextSortKey: SortKey) {
    setCurrentPage(1)

    if (sortKey === nextSortKey) {
      setSortDirection((currentDirection) =>
        currentDirection === 'ASC' ? 'DESC' : 'ASC',
      )
      return
    }

    setSortKey(nextSortKey)
    setSortDirection('ASC')
  }

  function getSortDirection(nextSortKey: SortKey) {
    return sortKey === nextSortKey ? sortDirection : undefined
  }

  return (
    <Content>
      <Box paddingY={3}>
        <Stack gap={2}>
          <Prose>
            <H1>Garden services</H1>
            <Text as="p" fontSize="md">
              Search available garden services and review provider details.
            </Text>
          </Prose>

          <div className="gardenServicesLayout">
            <SearchFilter onClear={clearFilters}>
              <TextInput
                block
                label="Search"
                name="gardenServiceSearch"
                onChange={(event) =>
                  handleFilterChange(setKeyword, event.currentTarget.value)
                }
                placeholder="Service, provider, location, or ID"
                value={keyword}
              />
              <Select
                block
                label="Provider"
                name="provider"
                onChange={(event) =>
                  handleFilterChange(setProvider, event.currentTarget.value)
                }
                options={providerOptions}
                value={provider}
              />
              <Select
                block
                label="Status"
                name="status"
                onChange={(event) =>
                  handleFilterChange(setStatus, event.currentTarget.value)
                }
                options={[
                  { label: 'All statuses', value: '' },
                  { label: 'Available', value: 'Available' },
                  { label: 'Limited', value: 'Limited' },
                  { label: 'Unavailable', value: 'Unavailable' },
                ]}
                value={status}
              />
            </SearchFilter>

            <Stack gap={1}>
              <H2>Search results</H2>
              <Text as="p">
                Showing {sortedServices.length} services.
              </Text>
              <PaginatedTable
                currentPage={currentPage}
                itemRangeText={itemRangeText}
                itemsPerPage={itemsPerPage}
                itemsPerPageOptions={[5, 10, 25, 50]}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                onItemsPerPageChange={handleItemsPerPageChange}
              >
                <TableCaption>Garden service search results</TableCaption>
                <TableHead>
                  <TableRow>
                    <TableHeaderSortable
                      sort={getSortDirection('id')}
                      width="8rem"
                      onClick={() => handleSort('id')}
                    >
                      ID
                    </TableHeaderSortable>
                    <TableHeaderSortable
                      sort={getSortDirection('service')}
                      onClick={() => handleSort('service')}
                    >
                      Service
                    </TableHeaderSortable>
                    <TableHeaderSortable
                      sort={getSortDirection('provider')}
                      onClick={() => handleSort('provider')}
                    >
                      Provider
                    </TableHeaderSortable>
                    <TableHeaderSortable
                      sort={getSortDirection('location')}
                      onClick={() => handleSort('location')}
                    >
                      Location
                    </TableHeaderSortable>
                    <TableHeaderSortable
                      sort={getSortDirection('nextAvailable')}
                      width="11rem"
                      onClick={() => handleSort('nextAvailable')}
                    >
                      Next available
                    </TableHeaderSortable>
                    <TableHeaderSortable
                      sort={getSortDirection('status')}
                      width="10rem"
                      onClick={() => handleSort('status')}
                    >
                      Status
                    </TableHeaderSortable>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedServices.length > 0 ? (
                    paginatedServices.map((service) => (
                      <TableRow key={service.id}>
                        <TableCell as="th" scope="row">
                          {service.id}
                        </TableCell>
                        <TableCell>{service.service}</TableCell>
                        <TableCell>{service.provider}</TableCell>
                        <TableCell>{service.location}</TableCell>
                        <TableCell>{service.nextAvailable}</TableCell>
                        <TableCell>
                          <StatusBadge
                            label={service.status}
                            tone={getGardenServiceStatusTone(service.status)}
                          />
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6}>
                        No garden services match the selected filters.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </PaginatedTable>
            </Stack>
          </div>
        </Stack>
      </Box>
    </Content>
  )
}
