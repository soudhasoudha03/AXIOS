import axios from 'axios'

export const Patchpost = () => {
  return (
    <div>Patchpost</div>
  )
}
function PatchPost() {
  const patchPost = () => {
    axios.patch('https://jsonplaceholder.typicode.com/posts/1', {
      title: 'Patched Title',
    })
    .then(response => console.log('Post patched:', response.data))
    .catch(error => console.error('Error patching post:', error));
  };

  return (
    <div>
      <button onClick={patchPost}>Patch Post</button>
    </div>
  );
}

export default PatchPost;