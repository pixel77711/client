import { ReadingListProvider } from './context/ReadingListContext'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import BookDetail from './pages/BookDetail'
import Navbar from './components/Navbar'
import { useReadingList } from '../context/ReadingListContext'

function AppContent() {
  const { readingList, dispatch } = useReadingList()

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books/:id" element={<BookDetail />} />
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
