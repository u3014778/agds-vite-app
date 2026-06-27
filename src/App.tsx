import { useEffect, useState } from 'react'
import { MainNav, type AuthenticatedPage } from './components/MainNav'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { type UserProfile } from './data/dummyUsers'
import { CreateUser } from './pages/CreateUser'
import { ForgotPassword } from './pages/ForgotPassword'
import { GardenServices } from './pages/GardenServices'
import { Login } from './pages/Login'
import { Providers } from './pages/Providers'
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
  if (window.location.hash === '#forgot-password') return 'forgot-password'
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

      <main className={currentUser ? 'appMain' : 'loginMain'}>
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
        ) : page === 'forgot-password' ? (
          <ForgotPassword />
        ) : (
          <Login onLogin={setCurrentUser} />
        )}
      </main>

      <SiteFooter />
    </>
  )
}

export default App
