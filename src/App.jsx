import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom'
import GetUsers from './pages/GetUsers'
import Error from './pages/Error'
// import './index.css'
import  {AddUsers} from './pages/AddUsers'
import UpdateUsers from './pages/UpdateUsers'
import Pixabay from './Pixabay'
import Pagination from './Pagination'
import SearchWeather from './SearchWeather'
let App=()=>{
  return(
 <div>
  {/* <BrowserRouter>
    <Routes>
      <Route path="/" element={<GetUsers/>}/>
      <Route path="/add" element={<AddUsers/>}/>
      <Route path="/edit/:id" element={<UpdateUsers/>}/>
      <Route path="*" element={<Navigate to="/pagenotfound"/>}/>
      <Route path="pagenotfound" element={<Error/>}/>
      
    </Routes>
  </BrowserRouter> */}
  {/* <Pixabay/> */}
  {/* <Pagination/> */}
  <SearchWeather/>
 </div>
  )
}
export default App