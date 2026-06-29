import { type ReactNode, useId, useState } from 'react'
import { Box } from '@ag.ds-next/react/box'
import { Button } from '@ag.ds-next/react/button'
import { Columns } from '@ag.ds-next/react/columns'
import { Divider } from '@ag.ds-next/react/divider'
import { Flex } from '@ag.ds-next/react/flex'
import { CloseIcon, FilterIcon } from '@ag.ds-next/react/icon'
import { SearchInput } from '@ag.ds-next/react/search-input'
import { Tags } from '@ag.ds-next/react/tags'
import { Text } from '@ag.ds-next/react/text'

type TopSearchFilterProps = {
  activeFilterCount: number
  activeFilters: { label: string; onRemove: () => void }[]
  children: ReactNode
  onClear: () => void
  onSearchChange: (value: string) => void
  searchLabel: string
  searchValue: string
}

export function TopSearchFilter({
  activeFilterCount,
  activeFilters,
  children,
  onClear,
  onSearchChange,
  searchLabel,
  searchValue,
}: TopSearchFilterProps) {
  const filterPanelId = useId()
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false)

  return (
    <Box className="topSearchFilterPanel">
      <Flex
        gap={1}
        justifyContent="space-between"
        flexDirection={{ xs: 'column', md: 'row' }}
      >
        <Flex
          flexDirection={{ xs: 'column', md: 'row' }}
          gap={1}
          alignItems={{ xs: 'stretch', md: 'flex-end' }}
        >
          <Box aria-label={searchLabel} role="search">
            <SearchInput
              block
              hideOptionalLabel
              label="Search"
              onChange={onSearchChange}
              onClear={() => onSearchChange('')}
              value={searchValue}
            />
          </Box>
          <Button
            aria-controls={filterPanelId}
            aria-expanded={isFilterPanelOpen}
            iconAfter={FilterIcon}
            onClick={() =>
              setIsFilterPanelOpen((currentValue) => !currentValue)
            }
            type="button"
            variant="secondary"
          >
            {isFilterPanelOpen ? 'Hide filters' : 'Show filters'}
            {activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </Button>
        </Flex>
      </Flex>

      <Box
        background="bodyAlt"
        border
        id={filterPanelId}
        padding={1.5}
        rounded
        hidden={!isFilterPanelOpen}
      >
        <Columns cols={{ xs: 1, md: 3 }} gap={1.5}>
          {children}
        </Columns>
      </Box>

      {activeFilters.length > 0 ? (
        <Flex flexWrap="wrap" gap={0.75} alignItems="flex-end">
          <Tags
            heading={<Text fontWeight="bold">Active filters</Text>}
            items={activeFilters}
          />
          <Button
            iconAfter={CloseIcon}
            onClick={onClear}
            size="sm"
            type="button"
            variant="text"
          >
            Clear filters
          </Button>
        </Flex>
      ) : null}

      <Divider />
    </Box>
  )
}
