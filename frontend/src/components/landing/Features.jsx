import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const features = [
  {
    title: "Search & Filter",
    description:
      "Search hostels by name or area and filter by price range and distance.",
  },
  {
    title: "Verified Reviews",
    description:
      "Read transparent student ratings and report misleading listings to admin.",
  },
  {
    title: "360° Virtual Tour",
    description:
      "Inspect real photos of hostel rooms, bathrooms, and kitchen areas.",
  },
  {
    title: "Compare & Book",
    description:
      "Compare facilities across hostels and track booking status easily.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          Everything you need to find a hostel
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          One trusted portal connecting students and hostel owners across
          Nepal.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              number={index + 1}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
