import CardScaleDownEffect from "./components/CardScaleDownEffect";

function App() {
  return (
    <main>
      <section className="min-h-screen flex items-center justify-center">
        <h1 className="text-5xl font-semibold">Card Scroll Scaledown Effect</h1>
      </section>

      <CardScaleDownEffect />

      <section className="min-h-screen flex items-center justify-center">
        <h1 className="text-5xl font-semibold">The end</h1>
      </section>
    </main>
  );
}

export default App;
