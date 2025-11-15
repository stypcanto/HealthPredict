import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Datasets from './pages/Datasets'
import Sandbox from './pages/Sandbox'
import Library from './pages/Library'
import Advances from './pages/Advances'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/datasets" element={<Datasets />} />
          <Route path="/sandbox" element={<Sandbox />} />
          <Route path="/library" element={<Library />} />
          <Route path="/advances" element={<Advances />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App

