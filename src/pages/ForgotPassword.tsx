import { Box } from '@ag.ds-next/react/box'
import { Button } from '@ag.ds-next/react/button'
import { Content } from '@ag.ds-next/react/content'
import { FormStack } from '@ag.ds-next/react/form-stack'
import { H1, H2 } from '@ag.ds-next/react/heading'
import { Prose } from '@ag.ds-next/react/prose'
import { Stack } from '@ag.ds-next/react/stack'
import { Text } from '@ag.ds-next/react/text'
import { TextInput } from '@ag.ds-next/react/text-input'
import { TextLink } from '@ag.ds-next/react/text-link'

export function ForgotPassword() {
  return (
    <Content>
      <Box paddingY={3}>
        <div className="resetLayout">
          <section className="resetIntro" aria-labelledby="reset-heading">
            <Stack gap={1.5}>
              <Prose>
                <H1 id="reset-heading">Forgot password</H1>
                <Text as="p" fontSize="md">
                  Enter your username or email address and we will send
                  instructions to reset your password.
                </Text>
              </Prose>
              <div className="accessNotice">
                <Stack gap={1}>
                  <H2>Before you continue</H2>
                  <Text as="p">
                    Reset instructions can only be sent to an email address
                    already linked to an authorised account.
                  </Text>
                  <Text as="p">
                    If you no longer have access to that email address, contact
                    support to verify your identity and recover access.
                  </Text>
                </Stack>
              </div>
            </Stack>
          </section>

          <section className="loginPanel" aria-label="Forgot password form">
            <Box
              as="form"
              onSubmit={(event) => event.preventDefault()}
              noValidate
            >
              <FormStack>
                <TextInput
                  autoComplete="username"
                  autoFocus
                  block
                  hint="Use the username or email address associated with your account."
                  label="Username or email"
                  name="accountIdentifier"
                  required
                />
                <Button type="submit">Send reset instructions</Button>
                <Text as="p" fontSize="sm">
                  <TextLink href="#login">Back to sign in</TextLink>
                </Text>
              </FormStack>
            </Box>
          </section>
        </div>
      </Box>
    </Content>
  )
}
