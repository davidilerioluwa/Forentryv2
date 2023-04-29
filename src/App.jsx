import './App.css';
import Footer from './components/Footer';
import Main from './pages/Main';
import Navbar from './components/Navbar';
import { Route, Routes } from 'react-router-dom';
import PostJob from './pages/PostJob';
import Jobs from './pages/Jobs';
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='' element={<Main />} />
        <Route path='post-job' element={<PostJob />} />
        <Route path='jobs' element={<Jobs />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
