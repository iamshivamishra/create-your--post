import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Feed = () => {

  const navigate = useNavigate()

  const [posts, setPosts] = useState([
    {
      _id: 1,
      image: 'https://picsum.photos/300',
      caption: 'This is a sample post'
    }
  ])

  useEffect(() => {
    axios.get('http://localhost:3000/posts')
      .then((res) => {
        setPosts(res.data.posts)
      })
  }, [])

  return (
    <section className='feed-section'>


      {
        posts.map(post => (
          <div key={post._id} className='post'>
            <img src={post.image} alt='Post' />
            <p>{post.caption}</p>
          </div>
        ))
      }
      
      <div>
        {/* 🔙 Back Button */}
      <button className='back-btn' onClick={() => navigate('/')}>
        ← Back to Home
      </button>
      </div>
    </section>

  
  )
}

export default Feed