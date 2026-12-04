import { Suspense } from 'react'
import { Outlet } from 'react-router'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { Loading } from './Status.jsx'

export default function Layout() {
  return (
    <>
      <Header />
      <main className="container">
        <Suspense fallback={<Loading />}>
          {/* Outlet is where the current page's content will be injected */}
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}