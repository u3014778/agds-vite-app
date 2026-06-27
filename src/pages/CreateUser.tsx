import { type FormEvent, useState } from 'react'
import { Box } from '@ag.ds-next/react/box'
import { Button } from '@ag.ds-next/react/button'
import { Content } from '@ag.ds-next/react/content'
import { FormStack } from '@ag.ds-next/react/form-stack'
import { H1 } from '@ag.ds-next/react/heading'
import { Prose } from '@ag.ds-next/react/prose'
import { Select } from '@ag.ds-next/react/select'
import { Stack } from '@ag.ds-next/react/stack'
import { Text } from '@ag.ds-next/react/text'
import { TextInput } from '@ag.ds-next/react/text-input'
import { TextLink } from '@ag.ds-next/react/text-link'

export function CreateUser() {
  const [displayName, setDisplayName] = useState('')
  const [role, setRole] = useState('general')
  const [status, setStatus] = useState('Active')
  const [username, setUsername] = useState('')
  const [showConfirmation, setShowConfirmation] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setShowConfirmation(true)
  }

  return (
    <Content>
      <Box paddingY={3}>
        <Stack gap={2}>
          <Prose>
            <H1>Create new user</H1>
            <Text as="p" fontSize="md">
              Enter the dummy user details for the new profile.
            </Text>
          </Prose>

          {showConfirmation ? (
            <Box
              background="shade"
              border
              borderColor="success"
              className="createUserConfirmation"
              padding={1.5}
            >
              <Text as="p">
                User profile ready to create: {displayName || 'Unnamed user'} (
                {username || 'no username'}).
              </Text>
            </Box>
          ) : null}

          <Box
            as="form"
            border
            borderColor="muted"
            className="createUserForm"
            padding={1.5}
            onSubmit={handleSubmit}
          >
            <FormStack>
              <TextInput
                autoFocus
                block
                label="Display name"
                name="displayName"
                onChange={(event) => setDisplayName(event.currentTarget.value)}
                required
                value={displayName}
              />
              <TextInput
                block
                label="Username"
                name="username"
                onChange={(event) => setUsername(event.currentTarget.value)}
                required
                value={username}
              />
              <Select
                block
                label="Role"
                name="role"
                onChange={(event) => setRole(event.currentTarget.value)}
                options={[
                  { label: 'General user', value: 'general' },
                  { label: 'Admin user', value: 'admin' },
                ]}
                value={role}
              />
              <Select
                block
                label="Status"
                name="status"
                onChange={(event) => setStatus(event.currentTarget.value)}
                options={[
                  { label: 'Active', value: 'Active' },
                  { label: 'Inactive', value: 'Inactive' },
                ]}
                value={status}
              />
              <Box display="flex" flexWrap="wrap" gap={1}>
                <Button type="submit">Create user</Button>
                <Button type="button" variant="secondary">
                  <TextLink href="#user-management">Cancel</TextLink>
                </Button>
              </Box>
            </FormStack>
          </Box>
        </Stack>
      </Box>
    </Content>
  )
}
