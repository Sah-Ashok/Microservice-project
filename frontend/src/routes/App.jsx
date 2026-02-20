
import '../App.css'
import { Outlet } from 'react-router-dom'
function App() {
  return (
      <center>
      <table border="1" width="95%" cellPadding="10">
        <tbody>
          <Outlet />
        </tbody>
      </table>
    </center>
  )
}

export default App
