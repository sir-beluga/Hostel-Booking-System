import Container from "../layout/Container";
import Button from "../ui/Button";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section id="top" className="bg-linear-to-b from-brand-50 to-white">
      <Container className="py-16 text-center sm:py-24">
        <p className="inline-block rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-700">
          Nyano Hostel Booking System
        </p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Find the right hostel, nearer to your college
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          A smart and reliable platform for students and hostel owners to
          search, compare, and book verified hostels with transparent pricing
          and reviews.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button as={Link} to="/register" className="sm:min-w-44">
            Get started
          </Button>
          <Button as="a" href="#features" variant="outline">
            See features
          </Button>
        </div>
      </Container>
    </section>
  );
}
