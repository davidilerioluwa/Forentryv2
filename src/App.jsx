import './App.css';
import Footer from './components/Footer';
import Main from './pages/Main';
import Navbar from './components/Navbar';
import { Route, Routes } from 'react-router-dom';
import PostJob from './pages/PostJob';
import Jobs from './pages/Jobs';
import SingleJob from './pages/SingleJob';
import Dashboard from './pages/Dashboard';
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='' element={<Main />} />
        <Route path='post-job' element={<PostJob />} />
        <Route path='jobs' element={<Jobs />} />
        <Route path='jobs/single-job' element={<SingleJob />} />
        <Route path='dashboard' element={<Dashboard/>}/>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
