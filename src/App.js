import React from "react";
import "./App.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";


const heroImage =
  "/images/hero.jpg";

const packages = [
  {
    title: "Basic Cut",
    price: "$15",
    desc: "Clean, sharp haircut for everyday style.",
    img: "/images/pkg1.jpg"
  },
  {
    title: "Premium Groom",
    price: "$30",
    desc: "Haircut, beard trim & premium styling.",
    img: "/images/pkg2.jpg"
  },
  {
    title: "Royal Treatment",
    price: "$50",
    desc: "Full grooming, facial & head massage.",
    img: "/images/pkg3.jpg"
  }
];

const reviews = [
  {
    text: "Best haircut I’ve ever had! Precision and style — these guys know their craft.",
    name: "John D.",
    avatar:
      "https://images.unsplash.com/photo-1544006659-f0b21884ce1d?auto=format&fit=crop&w=200&q=60"
  },
  {
    text: "Amazing atmosphere and professional barbers. Highly recommended.",
    name: "Alex P.",
    avatar:
      "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=200&q=60"
  },
  {
    text: "The Royal Treatment is worth every penny — relaxing and perfect finish.",
    name: "Sam W.",
    avatar:
      "https://images.unsplash.com/photo-1545996124-1b9d3f1885f1?auto=format&fit=crop&w=200&q=60"
  },
  {
    text: "I always leave feeling confident and sharp. Fantastic service!",
    name: "Mike L.",
    avatar:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=200&q=60"
  },
  {
    text: "Their styling advice is spot-on. My go-to salon from now on.",
    name: "Chris T.",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=60"
  },
  {
    text: "Friendly staff and superb attention to detail every time.",
    name: "David R.",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=60"
  }
];

function App() {
  // Group reviews into slides of 3
  // Inside App() before return:
const reviewSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 3,
  responsive: [
    {
      breakpoint: 900,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
  ]
};

  return (
    <div className="app">
      {/* Hero Banner */}
      <section
        className="hero"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="overlay" />
        <div className="hero-content">
          <h1>Sharp & Stylish</h1>
          <p>Where Modern Style Meets Classic Grooming</p>
          <a href="#packages" className="btn">
            Explore Packages
          </a>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <h2>About Us</h2>
        <p>
          At Sharp & Stylish, our master barbers combine decades of experience
          with the latest grooming techniques. Whether you want a classic cut
          or a bold new style, we make sure you leave looking and feeling your
          absolute best.
        </p>
      </section>

      {/* Packages Section */}
      <section id="packages" className="packages">
        <h2>Our Packages</h2>
        <div className="package-cards">
          {packages.map((pkg, i) => (
            <div
              className={`card fade-in ${i === 1 ? "delay-1" : ""} ${
                i === 2 ? "delay-2" : ""
              }`}
              key={i}
            >
              <img src={pkg.img} alt={pkg.title} />
              <h3>{pkg.title}</h3>
              <p>{pkg.desc}</p>
              <span>{pkg.price}</span>
            </div>
          ))}
        </div>
      </section>

      
<section className="reviews">
  <h2>What Our Clients Say</h2>
  <Slider {...reviewSettings}>
    {reviews.map((r, i) => (
      <div key={i}>
        <div className="review-card glass">
          <div className="review-top">
            <img className="avatar" src={r.avatar} alt={r.name} />
            <div className="review-meta">
              <strong>{r.name}</strong>
              <div className="rating">★★★★★</div>
            </div>
          </div>
          <p className="review-text">“{r.text}”</p>
        </div>
      </div>
    ))}
  </Slider>
</section>
      {/* Contact Section */}
      <section className="contact">
        <h2>Contact Us</h2>
        <p>Email: contact@sharpstylish.com</p>
        <p>Phone: +123 456 789</p>
        <p>Address: 123 Barber Street, New York</p>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2025 Sharp & Stylish. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
