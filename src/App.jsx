import './assets/css/Main.css'
import { FaHeart, FaUsers,FaFacebook, FaTwitter,FaInstagram,FaMapPin   } from "react-icons/fa";
import img1 from './assets/images/coffee2.jpg'
import img2 from './assets/images/coffee3.jpg'
import img3 from './assets/images/coffee4.jpeg'
import img4 from './assets/images/coffee.avif'
import img5 from './assets/images/portfolio-1.webp'
import img6 from './assets/images/portfolio-2.webp'
import img7 from './assets/images/portfolio-3.webp'
import img8 from './assets/images/portfolio-4.webp'
import img9 from './assets/images/portfolio-5.webp'
import img10 from './assets/images/portfolio-6.webp'
import img11 from './assets/images/portfolio-7.webp'
import img12 from './assets/images/portfolio-8.webp'




function App() {

   return (
    <>
    <div>
         <section className='pinkbox'>
          <FaHeart className='icons' />
          <p>Nano Folio</p>
        </section>

        <section className='bluebox'>

          <div className='div1'>
            <FaUsers className='icons' style={{}}/>
            <p>Nano Folio</p>
          </div>

          <div className='div2'>
            <p className='para'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; including versions of Lorem Ipsum. <br /><br />
              The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.
            </p>
          </div>

        </section>

        <section>
          <div className='menus'>
            <ul >
              <li>City</li>
              <li>Nature</li>
              <li>Potraits</li>
              <li style={{ color: 'pink' }}>Show All</li>
            </ul>
          </div>

          <div className='topimg'>
            <div className='img-card'>
              <img src={img1} alt='error' className='images'></img>
            </div>
            <div className='img-card'>
              <img src={img2} alt='error' className='images'></img>
            </div>
            <div className='img-card'>
              <img src={img3} alt='error' className='images'></img>
            </div>
            <div className='img-card'>
              <img src={img4} alt='error' className='images'></img>
            </div>
          </div>

           <div className='topimg'>
            <div className='img-card'>
              <img src={img7} alt='error' className='images'></img>
            </div>
            <div className='img-card'>
              <img src={img8} alt='error' className='images'></img>
            </div>
            <div className='img-card'>
              <img src={img5} alt='error' className='images'></img>
            </div>
            <div className='img-card'>
              <img src={img6} alt='error' className='images'></img>
            </div>
          </div>

           <div className='topimg'>
            <div className='img-card'>
              <img src={img10} alt='error' className='images'></img>
            </div>
            <div className='img-card'>
              <img src={img11} alt='error' className='images'></img>
            </div>
            <div className='img-card'>
              <img src={img12} alt='error' className='images'></img>
            </div>
            <div className='img-card'>
              <img src={img9} alt='error' className='images'></img>
            </div>
          </div>
        </section>
        <section className='foot'>
          <div className='foot-menu'>
            <form>
              <input type='text' placeholder='Name'></input><br/>
               <input type='email' placeholder='Email'></input><br/>
               <textarea type='text' placeholder='Message' cols={30} rows={5}></textarea><br/>
               <button className='butn'>Send</button>
            </form>

          </div>
          <div className='foot-content'>
            <p>
 The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested.
            </p><br/>
            <p>
              Tell : 030 9399
            </p>
            <ul>
              <FaFacebook className='icons'/>
              <FaTwitter className='icons'/>
              <FaInstagram className='icons'/>
            </ul>

          </div>
          <div className='foot-side'>
            <FaMapPin  className='icons'/>
            <h4 className='text-white'>Contact</h4>
          </div>
        </section>
        <footer>
          <p style={{color:'gray', textAlign:'center', padding:'10px'}}>Copyright 2020 Nano Folio - Design : Tooplate</p>
        </footer> 

      </div>

    </>
  )
}

export default App
