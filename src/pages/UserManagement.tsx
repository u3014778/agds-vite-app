import { useMemo, useState } from 'react'
import { Box } from '@ag.ds-next/react/box'
import { Button } from '@ag.ds-next/react/button'
import { Content } from '@ag.ds-next/react/content'
import { H1 } from '@ag.ds-next/react/heading'
import {
  generatePaginationRangeText,
} from '@ag.ds-next/react/pagination'
import { Prose } from '@ag.ds-next/react/prose'
import { Select } from '@ag.ds-next/react/select'
import { Stack } from '@ag.ds-next/react/stack'
import { StatusBadge } from '@ag.ds-next/react/status-badge'
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableHeaderSortable,
  TableRow,
} from '@ag.ds-next/react/table'
import { Text } from '@ag.ds-next/react/text'
import { TextInput } from '@ag.ds-next/react/text-input'
import { ConfirmActionModal } from '../components/ConfirmActionModal'
import { LeftSearchFilter } from '../components/LeftSearchFilter'
import { PaginatedTable } from '../components/PaginatedTable'
import {
  dummyUsers,
  getRoleLabel,
  getUserStatusTone,
  type UserProfile,
} from '../data/dummyUsers'

type SortDirection = 'ASC' | 'DESC'
type SortKey = 'displayName' | 'username' | 'role' | 'status'
type PendingAction =
  | {
      type: 'status'
      user: UserProfile
    }
  | {
      type: 'role'
      user: UserProfile
    }

function userMatchesKeyword(user: UserProfile, keyword: string) {
  const searchText = [
    user.displayName,
    user.username,
    getRoleLabel(user.role),
    user.status,
  ]
    .join(' ')
    .toLowerCase()

  return searchText.includes(keyword.trim().toLowerCase())
}

function compareUsers(first: UserProfile, second: UserProfile, sortKey: SortKey) {
  if (sortKey === 'role') {
    return getRoleLabel(first.role).localeCompare(getRoleLabel(second.role))
  }

  return first[sortKey].localeCompare(second[sortKey])
}

export function UserManagement() {
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [keyword, setKeyword] = useState('')
  const [role, setRole] = useState('')
  const [sortDirection, setSortDirection] = useState<SortDirection>('ASC')
  const [sortKey, setSortKey] = useState<SortKey>('displayName')
  const [status, setStatus] = useState('')
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null)

  const filteredUsers = useMemo(
    () =>
      dummyUsers.filter((user) => {
        const matchesKeyword = userMatchesKeyword(user, keyword)
        const matchesRole = role ? user.role === role : true
        const matchesStatus = status ? user.status === status : true

        return matchesKeyword && matchesRole && matchesStatus
      }),
    [keyword, role, status],
  )

  const sortedUsers = useMemo(() => {
    const directionMultiplier = sortDirection === 'ASC' ? 1 : -1

    return [...filteredUsers].sort(
      (first, second) => compareUsers(first, second, sortKey) * directionMultiplier,
    )
  }, [filteredUsers, sortDirection, sortKey])

  const totalPages = Math.max(1, Math.ceil(sortedUsers.length / itemsPerPage))
  const pageStartIndex = (currentPage - 1) * itemsPerPage
  const paginatedUsers = sortedUsers.slice(
    pageStartIndex,
    pageStartIndex + itemsPerPage,
  )
  const itemRangeText = generatePaginationRangeText({
    currentPage,
    itemsPerPage,
    pluralNoun: 'users',
    singularNoun: 'user',
    totalItems: sortedUsers.length,
  })

  function handleItemsPerPageChange(nextItemsPerPage: number) {
    setItemsPerPage(nextItemsPerPage)
    setCurrentPage(1)
  }

  function handleFilterChange(setValue: (value: string) => void, value: string) {
    setValue(value)
    setCurrentPage(1)
  }

  function clearFilters() {
    setKeyword('')
    setRole('')
    setStatus('')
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

  function closeConfirmModal() {
    setPendingAction(null)
  }

  function confirmPendingAction() {
    closeConfirmModal()
  }

  const pendingActionLabel =
    pendingAction?.type === 'status'
      ? `make ${pendingAction.user.displayName} ${
          pendingAction.user.status === 'Active' ? 'inactive' : 'active'
        }`
      : pendingAction
        ? `change ${pendingAction.user.displayName} to ${
            pendingAction.user.role === 'admin' ? 'general user' : 'admin user'
          }`
        : ''

  return (
    <Content>
      <Box paddingY={3}>
        <Stack gap={2}>
          <Prose>
            <H1>User management</H1>
          </Prose>
          <Box display="flex" justifyContent="flex-end">
            <Button
              type="button"
              onClick={() => {
                window.location.hash = 'create-user'
              }}
            >
              Create new user
            </Button>
          </Box>

          <div className="userManagementLayout">
            <LeftSearchFilter onClear={clearFilters}>
              <TextInput
                block
                label="Search"
                name="userSearch"
                onChange={(event) =>
                  handleFilterChange(setKeyword, event.currentTarget.value)
                }
                placeholder="Name, username, role, or status"
                value={keyword}
              />
              <Select
                block
                label="Role"
                name="role"
                onChange={(event) =>
                  handleFilterChange(setRole, event.currentTarget.value)
                }
                options={[
                  { label: 'All roles', value: '' },
                  { label: 'General user', value: 'general' },
                  { label: 'Admin user', value: 'admin' },
                ]}
                value={role}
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
                  { label: 'Inactive', value: 'Inactive' },
                ]}
                value={status}
              />
            </LeftSearchFilter>

            <Stack gap={1}>
              <Text as="p">
                Showing {sortedUsers.length} of {dummyUsers.length} user
                profiles.
              </Text>
              <PaginatedTable
                currentPage={currentPage}
                itemRangeText={itemRangeText}
                itemsPerPage={itemsPerPage}
                itemsPerPageOptions={[5, 10, 25]}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                onItemsPerPageChange={handleItemsPerPageChange}
              >
                <TableHead>
                  <TableRow>
                    <TableHeaderSortable
                      sort={getSortDirection('displayName')}
                      onClick={() => handleSort('displayName')}
                    >
                      Display name
                    </TableHeaderSortable>
                    <TableHeaderSortable
                      sort={getSortDirection('username')}
                      onClick={() => handleSort('username')}
                    >
                      Username
                    </TableHeaderSortable>
                    <TableHeaderSortable
                      sort={getSortDirection('role')}
                      width="12rem"
                      onClick={() => handleSort('role')}
                    >
                      Role
                    </TableHeaderSortable>
                    <TableHeaderSortable
                      sort={getSortDirection('status')}
                      width="10rem"
                      onClick={() => handleSort('status')}
                    >
                      Status
                    </TableHeaderSortable>
                    <TableHeader width="18rem">Actions</TableHeader>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedUsers.length > 0 ? (
                    paginatedUsers.map((user) => (
                      <TableRow key={user.username}>
                        <TableCell as="th" scope="row">
                          {user.displayName}
                        </TableCell>
                        <TableCell>{user.username}</TableCell>
                        <TableCell>{getRoleLabel(user.role)}</TableCell>
                        <TableCell>
                          <StatusBadge
                            label={user.status}
                            tone={getUserStatusTone(user.status)}
                          />
                        </TableCell>
                        <TableCell>
                          <Box display="flex" flexWrap="wrap" gap={0.5}>
                            <Button
                              type="button"
                              size="sm"
                              variant="secondary"
                              onClick={() =>
                                setPendingAction({ type: 'status', user })
                              }
                            >
                              Make{' '}
                              {user.status === 'Active'
                                ? 'inactive'
                                : 'active'}
                            </Button>
                            <Button
                              type="button"
                              size="sm"
                              variant="secondary"
                              onClick={() =>
                                setPendingAction({ type: 'role', user })
                              }
                            >
                              Change to{' '}
                              {user.role === 'admin' ? 'general' : 'admin'}
                            </Button>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5}>
                        No users match the selected filters.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </PaginatedTable>
            </Stack>
          </div>
        </Stack>
      </Box>
      <ConfirmActionModal
        isOpen={Boolean(pendingAction)}
        title="Confirm user change"
        onCancel={closeConfirmModal}
        onConfirm={confirmPendingAction}
      >
        Are you sure you want to {pendingActionLabel}?
      </ConfirmActionModal>
    </Content>
  )
}
