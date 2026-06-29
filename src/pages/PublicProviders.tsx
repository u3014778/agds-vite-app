import { useMemo, useState } from 'react'
import { Box } from '@ag.ds-next/react/box'
import { Card, CardInner } from '@ag.ds-next/react/card'
import { H1, H2, H3 } from '@ag.ds-next/react/heading'
import {
  generatePaginationRangeText,
} from '@ag.ds-next/react/pagination'
import { Prose } from '@ag.ds-next/react/prose'
import { Select } from '@ag.ds-next/react/select'
import { Stack } from '@ag.ds-next/react/stack'
import { StatusBadge } from '@ag.ds-next/react/status-badge'
import { Text } from '@ag.ds-next/react/text'
import { TextLink } from '@ag.ds-next/react/text-link'
import { PaginatedCards } from '../components/PaginatedCards'
import { TopSearchFilter } from '../components/TopSearchFilter'
import {
  getProviderStatusTone,
  providers,
  type Provider,
} from '../data/providers'

function providerMatchesKeyword(provider: Provider, keyword: string) {
  const searchText = [
    provider.id,
    provider.name,
    provider.primaryContact,
    provider.email,
    provider.phone,
    provider.regions.join(' '),
    provider.services.join(' '),
  ]
    .join(' ')
    .toLowerCase()

  return searchText.includes(keyword.trim().toLowerCase())
}

export function PublicProviders() {
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(5)
  const [keyword, setKeyword] = useState('')
  const [region, setRegion] = useState('')
  const [service, setService] = useState('')
  const [status, setStatus] = useState('')

  const regionOptions = useMemo(
    () => [
      { label: 'All regions', value: '' },
      ...Array.from(new Set(providers.flatMap((provider) => provider.regions)))
        .sort()
        .map((regionName) => ({
          label: regionName,
          value: regionName,
        })),
    ],
    [],
  )

  const serviceOptions = useMemo(
    () => [
      { label: 'All services', value: '' },
      ...Array.from(new Set(providers.flatMap((provider) => provider.services)))
        .sort()
        .map((serviceName) => ({
          label: serviceName,
          value: serviceName,
        })),
    ],
    [],
  )

  const filteredProviders = providers.filter((provider) => {
    const matchesKeyword = providerMatchesKeyword(provider, keyword)
    const matchesRegion = region ? provider.regions.includes(region) : true
    const matchesService = service ? provider.services.includes(service) : true
    const matchesStatus = status ? provider.status === status : true

    return matchesKeyword && matchesRegion && matchesService && matchesStatus
  })

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProviders.length / itemsPerPage),
  )
  const pageStartIndex = (currentPage - 1) * itemsPerPage
  const paginatedProviders = filteredProviders.slice(
    pageStartIndex,
    pageStartIndex + itemsPerPage,
  )
  const itemRangeText = generatePaginationRangeText({
    currentPage,
    itemsPerPage,
    pluralNoun: 'providers',
    singularNoun: 'provider',
    totalItems: filteredProviders.length,
  })
  const activeFilters = [
    keyword
      ? {
          label: `Search: ${keyword}`,
          onRemove: () => handleFilterChange(setKeyword, ''),
        }
      : undefined,
    service
      ? {
          label: `Service: ${service}`,
          onRemove: () => handleFilterChange(setService, ''),
        }
      : undefined,
    region
      ? {
          label: `Region: ${region}`,
          onRemove: () => handleFilterChange(setRegion, ''),
        }
      : undefined,
    status
      ? {
          label: `Status: ${status}`,
          onRemove: () => handleFilterChange(setStatus, ''),
        }
      : undefined,
  ].filter((filter): filter is { label: string; onRemove: () => void } =>
    Boolean(filter),
  )

  function clearFilters() {
    setKeyword('')
    setRegion('')
    setService('')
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

  return (
    <Box paddingY={0}>
      <Stack gap={2}>
        <Prose>
          <H1>Providers</H1>
          <Text as="p" fontSize="md">
            Search provider records and review service coverage.
          </Text>
        </Prose>

        <div className="publicSearchLayout">
          <TopSearchFilter
            activeFilterCount={activeFilters.length}
            activeFilters={activeFilters}
            searchLabel="Providers"
            searchValue={keyword}
            onClear={clearFilters}
            onSearchChange={(value) => handleFilterChange(setKeyword, value)}
          >
            <Select
              block
              label="Service"
              name="service"
              onChange={(event) =>
                handleFilterChange(setService, event.currentTarget.value)
              }
              options={serviceOptions}
              value={service}
            />
            <Select
              block
              label="Region"
              name="region"
              onChange={(event) =>
                handleFilterChange(setRegion, event.currentTarget.value)
              }
              options={regionOptions}
              value={region}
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
                { label: 'Active', value: 'Active' },
                {
                  label: 'Limited capacity',
                  value: 'Limited capacity',
                },
                { label: 'Inactive', value: 'Inactive' },
              ]}
              value={status}
            />
          </TopSearchFilter>

          <Stack gap={1.5}>
            <div className="providerResultsHeader">
              <H2>Search results</H2>
              <Text as="p">Showing {filteredProviders.length} providers.</Text>
            </div>

            <PaginatedCards
              currentPage={currentPage}
              emptyMessage="No providers match the selected filters."
              hasResults={filteredProviders.length > 0}
              itemRangeText={itemRangeText}
              itemsPerPage={itemsPerPage}
              itemsPerPageOptions={[5, 10, 25]}
              listClassName="providerCards"
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              onItemsPerPageChange={handleItemsPerPageChange}
            >
              {paginatedProviders.map((provider) => (
                <Card as="li" key={provider.id}>
                  <CardInner>
                    <Stack gap={1}>
                      <div className="providerCardHeader">
                        <Stack gap={0.5}>
                          <H3>{provider.name}</H3>
                          <Text as="p" fontSize="sm">
                            {provider.id}
                          </Text>
                        </Stack>
                        <StatusBadge
                          label={provider.status}
                          tone={getProviderStatusTone(provider.status)}
                        />
                      </div>
                      <div className="providerCardMeta">
                        <Text as="p">
                          <b>Primary contact:</b> {provider.primaryContact},{' '}
                          <b>Phone:</b> {provider.phone}, <b>Email:</b>{' '}
                          <TextLink href={`mailto:${provider.email}`}>
                            {provider.email}
                          </TextLink>
                        </Text>
                      </div>
                      <div className="providerCardMeta">
                        <Text as="p" fontSize="sm">
                          Services: {provider.services.join(', ')}
                        </Text>
                        <Text as="p" fontSize="sm">
                          Regions: {provider.regions.join(', ')}
                        </Text>
                      </div>
                    </Stack>
                  </CardInner>
                </Card>
              ))}
            </PaginatedCards>
          </Stack>
        </div>
      </Stack>
    </Box>
  )
}
