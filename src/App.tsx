import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import SectionOne from './pages/SectionOne';
import ItemDetail from './pages/ItemDetail';
import SectionTwo from './pages/SectionTwo';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="explore" element={<SectionOne />} />
          <Route path="project/:id" element={<ItemDetail />} />
          <Route path="gallery" element={<SectionTwo />} />
        </Route>
      </Routes>
    </Router>
  );
}
