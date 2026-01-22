function UpdatePost() {
  const updatePost = () => {
    axios.put('https://jsonplaceholder.typicode.com/posts/1', {
      id: 1,
      title: 'Updated Title',
      body: 'Updated content',
      userId: 1,
    })
    .then(response => console.log('Post updated:', response.data))
    .catch(error => console.error('Error updating post:', error));
  };

  return (
    <div>
      <button onClick={updatePost}>Update Post</button>
    </div>
  );
}

export default UpdatePost;