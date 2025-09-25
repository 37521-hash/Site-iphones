import { useState } from 'react'
import './App.css'
import iphone16 from './assets/16.png'
import iphone17 from './assets/17.png'
import iphone15 from './assets/15.png'
import iPhone16 from './assets/iPhone16.jpg'
import iPhone17 from './assets/iPhone17.jpg'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <header>
          <Swiper
            modules={[Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="mySwiper"
          >
            <SwiperSlide>
              <img src={iPhone16} alt="Slide 1" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={iPhone17} alt="Slide 2" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={iPhone16} alt="Slide 3" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={iPhone17} alt="Slide 3" />
            </SwiperSlide>
          </Swiper>
        </header>
        <section className="produtos">

          {/* Produto 1 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={iphone17} alt="" className="img-card" />
              <h2 className="titulo-card">iPhone 17 pro max</h2>
              <p className="desc">Modelo mais recente, com design refinado, desempenho aprimorado e foco em inteligência artificial e fotografia avançada.</p>
              <p className="preco">R$ 15.499,00</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (2.765)</div>
              <div className="off">- 10%</div>
            </div>
          </a>

          {/* Produto 2 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={iphone16} alt="" className="img-card" />
              <h2 className="titulo-card">iphone 16 pro max</h2>
              <p className="desc">Intermediário entre gerações, combina alto desempenho com recursos visuais e fotográficos de ponta, mantendo a experiência premium.</p>
              <p className="preco">R$ 7.820,00</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (967)</div>
              <div className="off">- 5%</div>
            </div>
          </a>

          {/* Produto 3 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={iphone15} alt="" className="img-card" />
              <h2 className="titulo-card">iphone 15 promax</h2>
              <p className="desc">Primeiro a adotar o design em titânio, trouxe mudanças importantes na câmera e conectividade, sendo ainda muito potente e atual.</p>
              <p className="preco">R$ 5.831,88</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (302)</div>
              <div className="off">- 10%</div>
            </div>
          </a>

        </section>
        <section className="destaque">

          <iframe src="https://www.youtube.com/embed/h6CwwHyQxKI?autoplay=1&mute=1&controls=0&loop=1&playlist=h6CwwHyQxKI&modestbranding=1&showinfo=0" frameborder="0" allow="autoplay; fullscreen"></iframe>

        </section>
        
        <footer>

          <img src="" alt="" className="logo-footer" />

          <div className="social-icons">
            <div className="icon">
              <img src="" alt="" id="instagram" />
            </div>
            <div className="icon">
              <img src="" alt="" id="discord" />
            </div>
            <div className="icon">
              <img src="" alt="" id="x" />
            </div>
            <div className="icon">
              <img src="" alt="" id="youtube" />
            </div>
          </div>

        </footer>
      </main>
    </>
  )
}

export default App
