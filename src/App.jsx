import { useState } from 'react'
import { ServiceList } from './components/ServiceCard/ServiceList/ServiceList'

function App() {
  const [count, setCount] = useState(0)
  return (

    <ServiceList />
  )
}


export default App
