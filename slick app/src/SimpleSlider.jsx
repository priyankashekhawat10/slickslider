import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function SimpleSlider() {

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div style={{ width: "70%", margin: "50px auto" }}>

      <Slider {...settings}>

        <div>
          <h2>Slide 1</h2>
        </div>

        <div>
          <h2>Slide 2</h2>
        </div>

        <div>
          <h2>Slide 3</h2>
        </div>

      </Slider>

    </div>
  );
}

export default SimpleSlider;