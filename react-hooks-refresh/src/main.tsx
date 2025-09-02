import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { UseMemoComp } from './UseMemoComp.tsx'
import { UseReducerComp } from './UseReducerComp.tsx'
import { Layout } from './Layout.tsx'
import { AppContextProvider } from './AppContext.tsx'
import { RabbitSender } from './RabbitSender.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppContextProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}> {/* Parent layout route */}
            <Route path="/Reducer" element={<UseReducerComp />} /> {/* Renders About at "/about" */}
            <Route path="/UseMemo" element={<UseMemoComp />} /> {/* Renders Contact at "/contact" */}
            <Route path="/Home" element={<Layout />} /> {/* Renders Contact at "/contact" */}
            <Route path="/Rabbit" element={<RabbitSender />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppContextProvider>
  </StrictMode>
)
