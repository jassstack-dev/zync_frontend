import { createRoot } from 'react-dom/client'
import './index.css'
import AppRoutes from './router/AppRoutes.jsx'

import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
  import { store } from './app/store'
import { Provider } from 'react-redux'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
<Provider store={store}>
 <QueryClientProvider client={queryClient}>
      <AppRoutes/>
    </QueryClientProvider>
    </Provider>
)
