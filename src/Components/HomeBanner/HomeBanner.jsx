import "./HomeBanner.css";
import Slider from "react-slick";

const HomeBanner = () => {

 const settings = {
  dots:true,
  infinite:true,
  speed:600,

  slidesToShow:3.1,
  slidesToScroll:1,

  autoplay:true,
  autoplaySpeed:2800,
  arrows:false,

  
 responsive:[
  
  // ✅ LAPTOP
  {
    breakpoint:1200,
    settings:{
      slidesToShow:2,
      centerMode:false
    }
  },

  // ✅ TABLET (MOST IMPORTANT)
  {
    breakpoint:1024,
    settings:{
      slidesToShow:1,
      centerMode:true,
      centerPadding:"0px"
    }
  },

  // ✅ MOBILE
  {
    breakpoint:600,
    settings:{
      slidesToShow:1,
      centerMode:true,
      centerPadding:"0px"
    }
  }

]

};


  const banners = [
    "https://asset22.ckassets.com/resources/image/staticpage_images/Deskto%20Banner-1770313844.png",
    "https://asset22.ckassets.com/resources/image/staticpage_images/1769944202160_flipkartbbddesktop-1769945920.png",
    "https://asset22.ckassets.com/resources/image/staticpage_images/Desktop%20Banner-1769105131.png",
     "https://asset22.ckassets.com/resources/image/staticpage_images/Deskto%20Banner-1770313844.png",
    "https://asset22.ckassets.com/resources/image/staticpage_images/1769944202160_flipkartbbddesktop-1769945920.png",
    "https://asset22.ckassets.com/resources/image/staticpage_images/Desktop%20Banner-1769105131.png",
  ];

  return (
    <section className="homeBanner">
      <Slider {...settings}>
        {banners.map((img, index) => (
          <div key={index} className="banner-slide">
            <img src={img} alt="banner" />
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default HomeBanner;
