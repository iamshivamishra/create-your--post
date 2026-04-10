import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

  const navigate = useNavigate()

  return (
    <section className="home-section">

      <h1>Welcome 🚀</h1>

      <button onClick={() => navigate('/create-post')}>
        Create Your Post
      </button>

    </section>
  )
}

export default Home