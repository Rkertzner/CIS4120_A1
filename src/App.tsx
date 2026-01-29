import { RouterProvider } from 'react-router';
import { router } from './routes';
import { CourseProvider } from './components/CourseContext';

function App() {
  return (
    <CourseProvider>
      <RouterProvider router={router} />
    </CourseProvider>
  );
}

export default App;
