import { useEffect, useState } from 'react'
import { MainNav, type AuthenticatedPage } from './components/MainNav'
import { PublicMenu } from './components/PublicMenu'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { type UserProfile } from './data/dummyUsers'
import { CreateUser } from './pages/CreateUser'
import { ForgotPassword } from './pages/ForgotPassword'
import { GardenServices } from './pages/GardenServices'
import { Login } from './pages/Login'
import { Providers } from './pages/Providers'
import { PublicGardenServices } from './pages/PublicGardenServices'
import { PublicProviders } from './pages/PublicProviders'
import { Upload } from './pages/Upload'
import { UserManagement } from './pages/UserManagement'
import './App.css'

export type AppPage =
  | 'login'
  | 'forgot-password'
  | 'garden-services'
  | 'providers'
  | 'upload'
  | 'user-management'
  | 'create-user'

function getCurrentPage(): AppPage {
  if (window.location.hash === '#login') return 'login'
  if (window.location.hash === '#forgot-password') return 'forgot-password'
  if (window.location.hash === '#garden-services') return 'garden-services'
  if (window.location.hash === '#providers') return 'providers'
  if (window.location.hash === '#upload') return 'upload'
  if (window.location.hash === '#user-management') return 'user-management'
  if (window.location.hash === '#create-user') return 'create-user'
  return 'garden-services'
}

function App() {
  const [page, setPage] = useState<AppPage>(getCurrentPage)
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null)
  const activePage: AuthenticatedPage =
    page === 'providers' ||
    page === 'upload' ||
    page === 'user-management' ||
    page === 'create-user'
      ? page
      : 'garden-services'

  useEffect(() => {
    const handleHashChange = () => setPage(getCurrentPage())

    window.addEventListener('hashchange', handleHashChange)

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <>
      <SiteHeader />
      {currentUser ? (
        <MainNav
          activePage={activePage}
          user={currentUser}
          onSignOut={() => setCurrentUser(null)}
        />
      ) : null}

      <main className={currentUser ? 'appMain' : 'publicMain'}>
        {currentUser && page === 'create-user' && currentUser.role === 'admin' ? (
          <CreateUser />
        ) : currentUser && page === 'user-management' && currentUser.role === 'admin' ? (
          <UserManagement />
        ) : currentUser && page === 'upload' ? (
          <Upload />
        ) : currentUser && page === 'providers' ? (
          <Providers />
        ) : currentUser ? (
          <GardenServices />
        ) : page === 'garden-services' ? (
          <PublicMenu activePage="garden-services">
            <PublicGardenServices />
          </PublicMenu>
        ) : page === 'providers' ? (
          <PublicMenu activePage="providers">
            <PublicProviders />
          </PublicMenu>
        ) : page === 'forgot-password' ? (
          <ForgotPassword />
        ) : (
          <PublicMenu activePage="login">
            <Login contained={false} onLogin={setCurrentUser} />
          </PublicMenu>
        )}
      </main>

      <SiteFooter />
    </>
  )
}

export default App
