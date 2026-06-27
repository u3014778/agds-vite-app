import { type ReactNode } from 'react'
import { Box } from '@ag.ds-next/react/box'
import { PaginationButtons } from '@ag.ds-next/react/pagination'
import { Text } from '@ag.ds-next/react/text'

type PaginatedCardsProps = {
  children: ReactNode
  currentPage: number
  emptyMessage: string
  hasResults: boolean
  itemRangeText: string
  itemsPerPage: number
  itemsPerPageOptions: number[]
  listClassName: string
  onItemsPerPageChange: (itemsPerPage: number) => void
  onPageChange: (pageNumber: number) => void
  totalPages: number
}

export function PaginatedCards({
  children,
  currentPage,
  emptyMessage,
  hasResults,
  itemRangeText,
  itemsPerPage,
  itemsPerPageOptions,
  listClassName,
  onItemsPerPageChange,
  onPageChange,
  totalPages,
}: PaginatedCardsProps) {
  return (
    <>
      {hasResults ? (
        <ul className={listClassName}>{children}</ul>
      ) : (
        <Box border borderColor="muted" padding={1.5}>
          <Text as="p">{emptyMessage}</Text>
        </Box>
      )}
      <PaginationButtons
        currentPage={currentPage}
        itemRangeText={itemRangeText}
        itemsPerPage={itemsPerPage}
        itemsPerPageOptions={itemsPerPageOptions}
        totalPages={totalPages}
        onChange={onPageChange}
        onItemsPerPageChange={onItemsPerPageChange}
      />
    </>
  )
}
