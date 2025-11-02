import { useState, useEffect, useRef } from 'react'
import PostList from './components/PostList'
import PostForm from './components/PostForm'
import './App.css'

function App() {
  const [posts, setPosts] = useState([])
  const [editingPost, setEditingPost] = useState(null)
  const formRef = useRef(null)

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/posts')
      const data = await response.json()
      setPosts(data)
    } catch (error) {
      console.error('Error fetching posts:', error)
    }
  }

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts])
  }

  const handlePostUpdated = (updatedPost) => {
    setPosts(posts.map(post => 
      post._id === updatedPost._id ? updatedPost : post
    ))
    setEditingPost(null)
  }

  const handlePostDeleted = (postId) => {
    setPosts(posts.filter(post => post._id !== postId))
  }

  const handleEdit = (post) => {
    setEditingPost(post)
    // Scroll to form with smooth behavior
    setTimeout(() => {
      if (formRef.current) {
        formRef.current.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        })
      }
    }, 100)
  }

  const handleCancelEdit = () => {
    setEditingPost(null)
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>MERN Stack Blog</h1>
          <p>Create, Read, Update, and Delete posts</p>
        </header>
        
        <div ref={formRef}>
          <PostForm 
            onPostCreated={handlePostCreated}
            onPostUpdated={handlePostUpdated}
            editingPost={editingPost}
            onCancelEdit={handleCancelEdit}
          />
        </div>
        
        <PostList 
          posts={posts}
          onEdit={handleEdit}
          onDelete={handlePostDeleted}
        />
      </div>
    </div>
  )
}

export default App

