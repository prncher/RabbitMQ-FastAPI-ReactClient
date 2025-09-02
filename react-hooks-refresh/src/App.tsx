
import './App.css'
import { MemoComp } from './MemoComp'

function App() {
  return <>
    <div className='menuBar'>
      <div>File
        <ul className='menu'>
          <li><a href="/">Home</a></li>
          <li><a href="/Reducer">Reducer</a></li>
          <li><a href="/UseMemo">UseMemo</a></li>
        </ul>
      </div>
      <div>Edit
        <ul className='menu'>
          <li><a href="/Rabbit">Send Message</a></li>
        </ul>
      </div>
      <div>View</div>
      <div>Help</div>
    </div>
    <MemoComp />
  </>
}

export default App
