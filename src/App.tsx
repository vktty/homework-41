import './App.scss'
import { Suspense } from 'react'
import { ErrorBoundary } from 'react-error-boundary';

import { MessageComponent } from './components/MessageComponent'
import { fetchPost } from './services/fetch'

function App() {
  const promise = fetchPost()

  return (
    <>
      <ErrorBoundary fallback={<p>Something went wrong</p>}>
        <Suspense fallback={<p>Loading...</p>}>
          <MessageComponent promise={promise} />
        </Suspense>
      </ErrorBoundary>
    </>
  )
}

export default App
