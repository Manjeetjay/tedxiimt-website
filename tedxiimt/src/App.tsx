import { Outlet } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-black gradient-x">
      <Header />

      <Outlet />

      <Footer />
    </div>
  )
}
