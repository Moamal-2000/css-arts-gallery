import ArtsSection from "@/components/ArtsSection/ArtsSection";
import Header from "@/components/Header/Header";

export default function Home() {
  return (
    <main>
      <hr className="line" data-class="first-line" aria-hidden="true" />
      <div className="container">
        <Header />
      </div>
      <hr className="line" aria-hidden="true" />

      <div className="container">
        <ArtsSection />
      </div>
    </main>
  );
}
