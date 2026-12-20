import Container from "../layout/Container";
import Button from "../ui/Button";
import { Link } from "react-router-dom";
import { useState } from "react";

const heroImages = [
  {
    src: "/dorm-ideas.jpg",
    alt: "A welcoming student dorm room with beds, desks, and shared storage",
  },
  {
    src: "/hostel-upgrade.jpg",
    alt: "A renovated hostel room with bunk beds and warm decor",
  },
  {
    src: "/tiny-college-room.jpg",
    alt: "A compact college dorm room with two beds and study desks",
  },
  {
    src: "/rustic-hostel-room.jpg",
    alt: "A rustic hostel room with metal bunk beds",
  },
];

export default function Hero() {
  const [activeImage, setActiveImage] = useState(0);
  const [touchStart, setTouchStart] = useState(null);

  const showPrevious = () => {
    setActiveImage((current) => (current - 1 + heroImages.length) % heroImages.length);
  };

  const showNext = () => {
    setActiveImage((current) => (current + 1) % heroImages.length);
  };

  const handleTouchEnd = (event) => {
    if (touchStart === null) return;

    const distance = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(distance) < 50) return;

    if (distance > 0) {
      showPrevious();
    } else {
      showNext();
    }
    setTouchStart(null);
  };

  return (
    <section id="top" className="bg-linear-to-b from-brand-50 to-white">
      <Container className="grid items-center gap-10 py-12 md:grid-cols-[1fr_0.9fr] sm:py-16 lg:py-20">
        <div className="text-center md:text-left">
          <p className="inline-block rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-700">
            Nyano Hostel Booking System
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Find the right hostel, nearer to your college
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 md:mx-0">
            A smart and reliable platform for students and hostel owners to
            search, compare, and book verified hostels with transparent pricing
            and reviews.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <Button as={Link} to="/register" className="sm:min-w-44">
              Get started
            </Button>
            <Button as="a" href="#features" variant="outline">
              See features
            </Button>
          </div>
        </div>

        <div
          className="relative mx-auto w-full max-w-xl touch-pan-y"
          onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
          onTouchEnd={handleTouchEnd}
        >
          <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-brand-100/70 blur-sm" />
          <img
            key={heroImages[activeImage].src}
            src={heroImages[activeImage].src}
            alt={heroImages[activeImage].alt}
            className="hero-image-transition aspect-[4/3] w-full select-none rounded-3xl border border-white/80 object-cover shadow-2xl"
            draggable="false"
          />
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Show previous hostel image"
            className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl font-bold text-slate-800 shadow-lg transition hover:bg-white"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label="Show next hostel image"
            className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl font-bold text-slate-800 shadow-lg transition hover:bg-white"
          >
            ›
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-slate-900/30 px-3 py-2">
            {heroImages.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveImage(index)}
                aria-label={`Show hostel image ${index + 1}`}
                aria-current={activeImage === index ? "true" : undefined}
                className={`size-2.5 rounded-full transition ${
                  activeImage === index ? "bg-white" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
