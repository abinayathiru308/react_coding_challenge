import { Route, Routes } from "react-router"
import Home from "./components/Home"
import UserList from "./components/UserList"
import PageNotFound from "./components/PageNotFound"

function App() {
  return (
       <Routes>
          <Route path="" element={<Home />}>
            <Route path="" element={<UserList />} />
            <Route path="users" element={<UserList />} />
          </Route>
          <Route path="*" element={<PageNotFound />} />
       </Routes>
  )
}

export default App