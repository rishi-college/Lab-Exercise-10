// pages/_app.js
import '../styles/globals.css'
import Navbar from '../components/Navbar'

export default function App({ Component, pageProps }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 text-gray-800">
      <Navbar />
      <main className="container mx-auto p-6">
        <Component {...pageProps} />
      </main>
    </div>
  )
}
