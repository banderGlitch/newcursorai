import { useState, useEffect } from 'react'
import postService from '../services/postService'
import './PostForm.css'

function PostForm({ onPostCreated, onPostUpdated, editingPost, onCancelEdit }) {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (editingPost) {
      setFormData({
        title: editingPost.title,
        content: editingPost.content,
        author: editingPost.author,
      })
    } else {
      setFormData({
        title: '',
        content: '',
        author: '',
      })
    }
    setError('')
  }, [editingPost])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!formData.title.trim() || !formData.content.trim()) {
      setError('Title and content are required')
      setLoading(false)
      return
    }

    try {
      if (editingPost) {
        const updatedPost = await postService.updatePost(editingPost._id, formData)
        onPostUpdated(updatedPost)
      } else {
        const newPost = await postService.createPost({
          ...formData,
          author: formData.author || 'Anonymous',
        })
        onPostCreated(newPost)
      }
      setFormData({ title: '', content: '', author: '' })
    } catch (error) {
      setError(error.message || 'Failed to save post. Please try again.')
      console.error('Error saving post:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="post-form-container">
      <form className="post-form" onSubmit={handleSubmit}>
        <h2>{editingPost ? 'Edit Post' : 'Create New Post'}</h2>
        
        {error && <div className="error-message">{error}</div>}

        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter post title"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Content *</label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Write your post content here..."
            rows="5"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">Author</label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Your name (optional)"
          />
        </div>

        <div className="form-actions">
          {editingPost && (
            <button
              type="button"
              className="btn btn-cancel"
              onClick={onCancelEdit}
              disabled={loading}
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="btn btn-submit"
            disabled={loading}
          >
            {loading ? 'Saving...' : editingPost ? 'Update Post' : 'Create Post'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default PostForm

