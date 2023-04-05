import './App.css';
import Footer from './components/Footer';
import Main from './pages/Main';
import Navbar from './components/Navbar';
import { Route, Routes } from 'react-router-dom';
import PostJob from './pages/PostJob';
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='' element={<Main />} />
        <Route path='post-job' element={<PostJob />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
