import postService from '../services/postService'
import './PostCard.css'

function PostCard({ post, onEdit, onDelete }) {
  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await postService.deletePost(post._id)
        onDelete(post._id)
      } catch (error) {
        console.error('Error deleting post:', error)
        alert('Failed to delete post. Please try again.')
      }
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="post-card">
      <div className="post-header">
        <h3 className="post-title">{post.title}</h3>
        <div className="post-meta">
          <span className="post-author">By {post.author}</span>
          <span className="post-date">{formatDate(post.createdAt)}</span>
        </div>
      </div>
      <div className="post-content">
        <p>{post.content}</p>
      </div>
      <div className="post-actions">
        <button 
          className="btn btn-edit"
          onClick={() => onEdit(post)}
        >
          Edit
        </button>
        <button 
          className="btn btn-delete"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default PostCard

