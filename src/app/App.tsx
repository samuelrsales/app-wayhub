import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import { AppStateProvider } from './providers/AppStateProvider';

function App() {
  return (
    <AppStateProvider>
      <RouterProvider router={router} />
    </AppStateProvider>
  );
}

export default App;
