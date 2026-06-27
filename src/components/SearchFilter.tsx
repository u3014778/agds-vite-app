import { type FormEvent, type ReactNode } from 'react'
import { Box } from '@ag.ds-next/react/box'
import { Button } from '@ag.ds-next/react/button'
import { FormStack } from '@ag.ds-next/react/form-stack'
import { Text } from '@ag.ds-next/react/text'

type SearchFilterProps = {
  children: ReactNode
  onClear: () => void
  title?: string
}

export function SearchFilter({
  children,
  onClear,
  title = 'Search filters',
}: SearchFilterProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
  }

  return (
    <Box
      as="form"
      background="shade"
      border
      borderColor="muted"
      className="searchFilterPanel"
      padding={1.5}
      onSubmit={handleSubmit}
    >
      <FormStack>
        <Text as="p" fontSize="md" fontWeight="bold">
          {title}
        </Text>
        {children}
        <Box display="flex" flexWrap="wrap" gap={1}>
          <Button type="submit">Search</Button>
          <Button type="button" variant="secondary" onClick={onClear}>
            Clear filters
          </Button>
        </Box>
      </FormStack>
    </Box>
  )
}
