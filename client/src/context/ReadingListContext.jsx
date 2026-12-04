
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react'

// 1. Create the context
const ReadingListContext = createContext(null)

// 2. Define the reducer
function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      // Prevent duplicate books
      if (state.some((book) => book.id === action.payload.id)) {
        return state
      }

      return [...state, action.payload]

    case 'REMOVE_BOOK':
      return state.filter((book) => book.id !== action.payload)

    case 'CLEAR_LIST':
      return []

    default:
      return state
  }
}

// 3. Restore saved books from localStorage
function getInitialReadingList() {
  try {
    const savedList = localStorage.getItem('readingList')
    return savedList ? JSON.parse(savedList) : []
  } catch {
    return []
  }
}

// 4. Create the Provider
export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    undefined,
    getInitialReadingList
  )

  // 5. Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('readingList', JSON.stringify(readingList))
  }, [readingList])

  const value = useMemo(
    () => ({ readingList, dispatch }),
    [readingList]
  )

  return (
    <ReadingListContext.Provider value={value}>
      {children}
    </ReadingListContext.Provider>
  )
}

// 6. Custom hook for accessing the context
export function useReadingList() {
  const context = useContext(ReadingListContext)

  if (!context) {
    throw new Error(
      'useReadingList must be used inside ReadingListProvider'
    )
  }

  return context
}
