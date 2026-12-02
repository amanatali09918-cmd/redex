import { createBrowserRouter, RouterProvider, Outlet, Link } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Paste from './components/Paste'
import ViewPaste from './components/ViewPaste'

function Layout() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-3xl px-4 pb-20 pt-8">
        <Outlet />
      </main>
    </>
  )
}

function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-muted">That address doesn't exist.</p>
      <Link to="/" className="btn btn-primary mt-6">Go to editor</Link>
    </div>
  )
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/pastes', element: <Paste /> },
      { path: '/pastes/:id', element: <ViewPaste /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
