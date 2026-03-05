import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppConfigProvider } from './provider/AppProvider';
import appConfig from './config/AppConfigContext';
import Layout from './layout';

function AppRoutes() {
  return (
    <>
      <Routes>
        {appConfig.pages.map((page) => (
          <Route key={page.id} path={page.path} element={<page.element />} />
        ))}
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <AppConfigProvider>
      <BrowserRouter>
        <Layout>
          <AppRoutes />
        </Layout>
      </BrowserRouter>
    </AppConfigProvider>
  );
}
