import Dashboard from './components/Dashboard'
import { ErrorBoundary, type FallbackProps } from 'react-error-boundary'
import { Layout } from './components/Layout'
import { TEXT } from './constants/text.constants'

function App() {
  function FallbackComponent({ error, resetErrorBoundary }: FallbackProps) {
    return (
      <div role="alert" className="p-8 bg-red-50 border border-red-200 rounded-[24px] max-w-lg mx-auto mt-20 text-center">
        <h2 className="text-red-800 font-bold text-xl mb-2">{TEXT.ERROR_GENERIC}</h2>
        <pre className="text-sm text-red-600 bg-red-100/50 p-4 rounded-xl mb-6 overflow-auto">
          {error instanceof Error ? error.message : String(error)}
        </pre>
        <button
          className="px-6 py-2 bg-red-600 text-white rounded-full font-bold hover:bg-red-700 transition-colors shadow-lg"
          onClick={resetErrorBoundary}
        >
          {TEXT.RELOAD_PAGE}
        </button>
      </div>
    )
  }

  return (
    <ErrorBoundary FallbackComponent={FallbackComponent}>
      <Layout>
        <Dashboard />
      </Layout>
    </ErrorBoundary>
  )
}

export default App

