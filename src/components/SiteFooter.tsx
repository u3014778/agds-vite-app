import { Box } from '@ag.ds-next/react/box'
import { Content } from '@ag.ds-next/react/content'
import { Footer } from '@ag.ds-next/react/footer'
import { Stack } from '@ag.ds-next/react/stack'
import { Text } from '@ag.ds-next/react/text'
import { TextLink } from '@ag.ds-next/react/text-link'

export function SiteFooter() {
  return (
    <div className="siteFooter">
      <Footer>
        <Content>
          <Box paddingY={2}>
            <Stack gap={1.5}>
              <Text as="p" className="footerLinks" fontSize="sm">
                <TextLink href="#disclaimer">Disclaimer</TextLink>
                <TextLink href="#copyright">Copyright</TextLink>
                <TextLink href="#privacy">Privacy</TextLink>
              </Text>
              <div className="footerDivider" aria-hidden="true" />
              <Text as="p" className="footerAcknowledgement" fontSize="sm">
                We acknowledge Aboriginal and Torres Strait Islander peoples as
                Custodians of Australia and pay our respects to Elders, past and
                present. We acknowledge their ongoing connection to land, sea and
                communities throughout Australia, and the contributions to the
                lives of all Australians.
              </Text>
            </Stack>
          </Box>
        </Content>
      </Footer>
    </div>
  )
}
