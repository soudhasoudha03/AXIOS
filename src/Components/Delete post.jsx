function DeletePost() {
  const deletePost = () => {
    axios.delete('https://jsonplaceholder.typicode.com/posts/1')
    .then(response => console.log('Post deleted:', response))
    .catch(error => console.error('Error deleting post:', error));
  };

  return (
    <div>
      <button onClick={deletePost}>Delete Post</button>
    </div>
  );
}

export default DeletePost;