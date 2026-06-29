import type { ReactNode } from 'react'
import { Box } from '@ag.ds-next/react/box'
import { Content } from '@ag.ds-next/react/content'

export type PublicPage = 'garden-services' | 'providers' | 'login'

type PublicMenuProps = {
  activePage: PublicPage
  children: ReactNode
}

function getPublicMenuLinkClass(page: PublicPage, activePage: PublicPage) {
  return page === activePage ? 'publicMenuLink active' : 'publicMenuLink'
}

export function PublicMenu({ activePage, children }: PublicMenuProps) {
  return (
    <Content>
      <Box paddingY={3}>
        <div className="publicLayout">
          <nav aria-label="Public" className="publicMenu">
            <a
              className={getPublicMenuLinkClass('garden-services', activePage)}
              href="#garden-services"
            >
              Garden services
            </a>
            <a
              className={getPublicMenuLinkClass('providers', activePage)}
              href="#providers"
            >
              Providers
            </a>
            <a
              className={getPublicMenuLinkClass('login', activePage)}
              href="#login"
            >
              Sign in
            </a>
          </nav>
          <div className="publicContent">{children}</div>
        </div>
      </Box>
    </Content>
  )
}
