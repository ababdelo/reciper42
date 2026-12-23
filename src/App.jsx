import Header from "./components/layout/Header"
import Footer from "./components/layout/Footer"

import { BrowserRouter as Router} from "react-router-dom"
import Main from "./components/layout/Main"

export default function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
        <Header />
        <Main />
        <Footer />
    </Router>
  )
}
