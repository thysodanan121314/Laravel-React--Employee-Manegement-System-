import ImageOne from "../assets/image/banner-1.jpg";
import ImageTwo from "../assets/image/banner-2.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
const Hero = () => {
  return (
    <div>
       <section className="section-1">
        <Swiper
          spaceBetween={0}
          slidesPerView={1}
          style={{ height: '100%' }} // Add inline height for testing
        >
          <SwiperSlide>
            <div
              className="content"
              style={{ 
                backgroundImage: `url(${ImageOne})`,
                height: '700px',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            ></div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="content"
              style={{ 
                backgroundImage: `url(${ImageTwo})`,
                height: '700px',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            ></div>
          </SwiperSlide>
        </Swiper>
      </section>
    </div>
  )
}

export default Hero
