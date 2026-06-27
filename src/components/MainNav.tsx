import { Avatar } from '@ag.ds-next/react/avatar'
import { Content } from '@ag.ds-next/react/content'
import {
  DropdownMenu,
  DropdownMenuButton,
  DropdownMenuDivider,
  DropdownMenuItem,
  DropdownMenuPanel,
} from '@ag.ds-next/react/dropdown-menu'
import { Text } from '@ag.ds-next/react/text'
import { getRoleLabel, type UserProfile } from '../data/dummyUsers'

export type AuthenticatedPage =
  | 'garden-services'
  | 'providers'
  | 'upload'
  | 'user-management'
  | 'create-user'

type MainNavProps = {
  activePage: AuthenticatedPage
  onSignOut: () => void
  user: UserProfile
}

function getNavLinkClass(page: AuthenticatedPage, activePage: AuthenticatedPage) {
  const normalizedActivePage =
    activePage === 'create-user' ? 'user-management' : activePage

  return page === normalizedActivePage ? 'mainNavLink active' : 'mainNavLink'
}

export function MainNav({ activePage, onSignOut, user }: MainNavProps) {
  return (
    <div className="mainNavShell">
      <Content>
        <div className="mainNavBar">
          <nav aria-label="Main" className="mainNavLinks">
            <a
              className={getNavLinkClass('garden-services', activePage)}
              href="#garden-services"
            >
              Garden services
            </a>
            <a
              className={getNavLinkClass('providers', activePage)}
              href="#providers"
            >
              Providers
            </a>
            <a className={getNavLinkClass('upload', activePage)} href="#upload">
              Upload
            </a>
            {user.role === 'admin' ? (
              <a
                className={getNavLinkClass('user-management', activePage)}
                href="#user-management"
              >
                User management
              </a>
            ) : null}
          </nav>
          <div className="userMenu">
            <DropdownMenu popoverPlacement="bottom-end">
              <DropdownMenuButton className="profileMenuButton" variant="text">
                <span className="profileButtonContent">
                  <Avatar name={user.displayName} size="md" tone="action" />
                  <span className="profileButtonText">{user.displayName}</span>
                </span>
              </DropdownMenuButton>
              <DropdownMenuPanel>
                <div className="profileMenuHeader">
                  <Text as="p" fontSize="sm" fontWeight="bold">
                    {user.displayName}
                  </Text>
                  <Text as="p" fontSize="sm">
                    Role: {getRoleLabel(user.role)}
                  </Text>
                </div>
                <DropdownMenuDivider />
                <DropdownMenuItem
                  className="signOutMenuItem"
                  onClick={onSignOut}
                >
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuPanel>
            </DropdownMenu>
          </div>
        </div>
      </Content>
    </div>
  )
}
