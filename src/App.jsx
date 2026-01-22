import react from 'react'
import GetUsers from './Components/GetUsers'
import PatchPost from './Components/Patchpost'
import UpdatePost from './Components/Update'
import DeletePost from './Components/Delete post'
import CreatePost from './Components/Create post'

export const App = () => {
  return (
    <div>
      <GetUsers/>
      <PatchPost/>
      <UpdatePost/>
      <DeletePost/>
      <CreatePost/>
          </div>
  );
}
export default App;