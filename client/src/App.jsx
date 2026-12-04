import { ReadingListProvider } from './context/ReadingListContext'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import BookDetail from './pages/BookDetail'
import Navbar from './components/Navbar'
import { useReadingList } from '../context/ReadingListContext'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ProtectedRoute from './components/ProtectedRoute'
import SpaceBookingPage from './pages/SpaceBookingPage'

function AppContent() {
  const { readingList, dispatch } = useReadingList()

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books/:id" element={<BookDetail />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/spaces/booking" element={<SpaceBookingPage />} />
        <Route
  path="/booking"
  element={
    <ProtectedRoute>
      <SpaceBookingPage />
    </ProtectedRoute>
  }
/>
      </Routes>
    </>
  )
}

function App() {
  return (
    <ReadingListProvider>
      <AppContent />
    </ReadingListProvider>
  )
}

export default App
