function CreatePost() {
  const createNewPost = () => {
    axios.post('https://jsonplaceholder.typicode.com/posts', {
      title: 'New Post',
      body: 'This is the content',
      userId: 1,
    })
    .then(response => console.log('Post created:', response.data))
    .catch(error => console.error('Error creating post:', error));
  };

  return (
    <div>
      <button onClick={createNewPost}>Create Post</button>
    </div>
  );
}

export default CreatePost;