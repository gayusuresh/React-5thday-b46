import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Navbar from './Navbar'
import Products from './Products'
import Footer from './Footer'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  let p1 = {
    pname: "shirt",
    size: "L",
    price: "2000",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcArLgDbOfqbmuSy04Jk0gimEPHyOhqYH5X_0OJ8OgREpsqIzy8VxeeCZK&s=10",
  };
   let p2 = {
     pname: "kurti",
     size: "L",
     price: "4000",
     img: "https://m.media-amazon.com/images/I/810RQ1MxFiL._AC_UY1100_.jpg",
   };
   let p3 = {
     pname: "kids frock",
     size: "17",
     price: "3000",
     img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrfirg4Tn8qERc-7iCJCJoIQ0IqH6k34AZEcRnGI_ldTygEUG9GMMrI7g&s=10",
   };
  return (
    <>
      <Navbar />
      <div className="grid grid-cols-3 gap-2">
        <Products product={p1} />
        <Products product={p2} />
        <Products product={p3} />
        <Products product={p1} />
        <Products product={p2} />
        <Products product={p3} />
        <Products product={p1} />
        <Products product={p2} />
        <Products product={p2} />
      </div>
      <Footer />
    </>
  );
}

export default App
