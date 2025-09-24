import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

import HomePage from './pages/HomePage.tsx'
import MysteryPage from './pages/MysteryPage.tsx'
import SponsorsPage from './pages/SponsorsPage.tsx'
import AboutPage from './pages/AboutPage.tsx'
import SpeakersPage from './pages/SpeakersPage.tsx'
import TeamPage from './pages/TeamPage.tsx'
import EventDetailsPage from './pages/EventDetailsPage.tsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'speakers', element: <SpeakersPage /> },
      { path: 'schedule', element: <EventDetailsPage /> },
      { path: 'tickets', element: <EventDetailsPage /> },
      { path: 'venue', element: <EventDetailsPage /> },
      { path: 'team', element: <TeamPage /> },
      { path: 'mystery', element: <MysteryPage /> },
      { path: 'sponsors', element: <SponsorsPage /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
