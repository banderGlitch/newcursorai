import axios from 'axios';

const API_URL = 'http://localhost:5000/api/posts';

const postService = {
  // Get all posts
  getAllPosts: async () => {
    try {
      const response = await axios.get(API_URL);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get single post
  getPost: async (id) => {
    try {
      const response = await axios.get(`${API_URL}/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Create post
  createPost: async (postData) => {
    try {
      const response = await axios.post(API_URL, postData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update post
  updatePost: async (id, postData) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, postData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Delete post
  deletePost: async (id) => {
    try {
      const response = await axios.delete(`${API_URL}/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default postService;

