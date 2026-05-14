import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Sidebar from './components/Sidebar'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header titulo="Header APP v2" />
      <main className="flex-1 container mx-auto p-10">
        <div className="bg-white p-8 shadow-lg">
          <p className="text-gray-600">Mostrar espacio</p>
        </div>
        <Sidebar />
      </main>
      <Footer />
    </div>
  )
}

export default App