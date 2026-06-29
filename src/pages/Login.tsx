import { type FormEvent, useState } from 'react'
import { Box } from '@ag.ds-next/react/box'
import { Button } from '@ag.ds-next/react/button'
import { Content } from '@ag.ds-next/react/content'
import { FormStack } from '@ag.ds-next/react/form-stack'
import { H1, H2 } from '@ag.ds-next/react/heading'
import { PasswordInput } from '@ag.ds-next/react/password-input'
import { Prose } from '@ag.ds-next/react/prose'
import { Stack } from '@ag.ds-next/react/stack'
import { Text } from '@ag.ds-next/react/text'
import { TextInput } from '@ag.ds-next/react/text-input'
import { TextLink } from '@ag.ds-next/react/text-link'
import {
  authenticateDummyUser,
  type UserProfile,
} from '../data/dummyUsers'

type LoginProps = {
  contained?: boolean
  onLogin: (user: UserProfile) => void
}

export function Login({ contained = true, onLogin }: LoginProps) {
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [loginError, setLoginError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const matchedUser = authenticateDummyUser(username, password)

    if (!matchedUser) {
      setLoginError('Enter a valid dummy username and password.')
      return
    }

    setLoginError('')
    onLogin(matchedUser)
  }

  const pageContent = (
    <Box paddingY={contained ? 3 : 0}>
        <div className="loginLayout">
          <section className="loginIntro" aria-labelledby="login-heading">
            <Stack gap={2}>
              <Prose>
                <H1 id="login-heading">Sign in</H1>
                <Text as="p" fontSize="md">
                  Access is limited to authorised users with a username and
                  password.
                </Text>
              </Prose>

              <div
                className="accessNotice"
                aria-labelledby="access-notice-heading"
              >
                <Stack gap={1}>
                  <H2 id="access-notice-heading">
                    Authorised use and privacy notice
                  </H2>
                  <Text as="p">
                    This system is for authorised users only. Unauthorised use
                    may result in access being suspended or removed.
                  </Text>
                  <Text as="p">
                    By signing in, you acknowledge the department's Privacy
                    Statement and understand that personal information may be
                    collected, used, disclosed, and published where authorised by
                    law.
                  </Text>
                  <Text as="p">
                    User activity may be monitored for security, audit, and
                    service improvement purposes. Keep your sign-in details
                    secure and do not share access with another person.
                  </Text>
                  <Text as="p">
                    If you believe your account has been accessed without
                    permission, contact support before continuing to use this
                    service.
                  </Text>
                  <div className="noticeLinks">
                    <TextLink href="#privacy">Privacy Statement</TextLink>
                    <TextLink href="#collection-notice">
                      Collection notice
                    </TextLink>
                  </div>
                </Stack>
              </div>
            </Stack>
          </section>

          <section className="loginPanel" aria-label="Login form">
            <Box as="form" onSubmit={handleSubmit} noValidate>
              <FormStack>
                {loginError ? (
                  <Text as="p" className="formError">
                    {loginError}
                  </Text>
                ) : null}
                <TextInput
                  autoComplete="username"
                  autoFocus
                  block
                  label="Username"
                  name="username"
                  onChange={(event) => setUsername(event.currentTarget.value)}
                  required
                  value={username}
                />
                <PasswordInput
                  autoComplete="current-password"
                  block
                  label="Password"
                  name="password"
                  onChange={(event) => setPassword(event.currentTarget.value)}
                  required
                  value={password}
                />
                <Button type="submit">Sign in</Button>
                <Text as="p" fontSize="sm">
                  <TextLink href="#forgot-password">
                    Forgot your password?
                  </TextLink>
                </Text>
                <div className="demoUsers">
                  <Text as="p" fontSize="sm" fontWeight="bold">
                    Dummy user profiles
                  </Text>
                  <Text as="p" fontSize="sm">
                    General: general.user / password
                  </Text>
                  <Text as="p" fontSize="sm">
                    Admin: admin.user / password
                  </Text>
                </div>
              </FormStack>
            </Box>
          </section>
        </div>
    </Box>
  )

  return contained ? <Content>{pageContent}</Content> : pageContent
}
