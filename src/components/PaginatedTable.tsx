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
  minWidth?: string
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
  minWidth = '72rem',
  onItemsPerPageChange,
  onPageChange,
  tableLayout = 'fixed',
  totalPages,
}: PaginatedTableProps) {
  return (
    <>
      <div
        aria-label="Scrollable table"
        className="paginatedTableWrap"
        tabIndex={0}
      >
        <div
          className="paginatedTableInner"
          style={minWidth ? { minWidth } : undefined}
        >
          <TableWrapper>
            <Table striped tableLayout={tableLayout}>
              {children}
            </Table>
          </TableWrapper>
        </div>
      </div>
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
