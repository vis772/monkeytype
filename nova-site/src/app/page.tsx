import { Container } from "@/components/Container";
import { Section } from "@/components/Section";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Section className="py-20">
        <Container>
          <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
            <h1 className="mb-6 text-5xl font-bold md:text-7xl">
              Welcome to{" "}
              <span className="gradient-text">Monkeytype Nova</span>
            </h1>
            <p className="mb-8 max-w-2xl text-lg text-gray-600 md:text-xl">
              Experience the next generation of typing practice. Fast,
              accurate, and beautifully designed.
            </p>
          </div>
        </Container>
      </Section>
    </div>
  );
}
