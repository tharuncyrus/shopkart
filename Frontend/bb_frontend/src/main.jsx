import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import Landingpage from './components/Landingpage.jsx'
import { Provider } from 'react-redux'
import {store} from './Rdx/store.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Provider store = {store}>
      <Landingpage />
    </Provider>
    </BrowserRouter>
  </StrictMode>,
)
