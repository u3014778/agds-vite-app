import { type ReactNode } from 'react'
import { PaginationButtons } from '@ag.ds-next/react/pagination'
import {
  Table,
  TableWrapper,
  type TableProps,
} from '@ag.ds-next/react/table'

type PaginatedTableProps = {
  children: ReactNode
  currentPage: number
  itemRangeText: string
  itemsPerPage: number
  itemsPerPageOptions: number[]
  onItemsPerPageChange: (itemsPerPage: number) => void
  onPageChange: (pageNumber: number) => void
  tableLayout?: TableProps['tableLayout']
  totalPages: number
}

export function PaginatedTable({
  children,
  currentPage,
  itemRangeText,
  itemsPerPage,
  itemsPerPageOptions,
  onItemsPerPageChange,
  onPageChange,
  tableLayout = 'fixed',
  totalPages,
}: PaginatedTableProps) {
  return (
    <>
      <TableWrapper>
        <Table striped tableLayout={tableLayout}>
          {children}
        </Table>
      </TableWrapper>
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
