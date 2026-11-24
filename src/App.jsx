/**
 * App
 * Arma la pagina completa. El orden de las secciones sigue el recorrido
 * del invitado: entender de que se trata -> cuando -> donde -> como ir
 * vestido -> confirmar -> regalo (opcional) -> despedida.
 */
import Header from "./components/Header";
import Hero from "./components/Hero";
import Welcome from "./components/Welcome";
import EventDate from "./components/EventDate";
import Venue from "./components/Venue";
import DressCode from "./components/DressCode";
import Rsvp from "./components/Rsvp";
import Gift from "./components/Gift";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Welcome />
        <EventDate />
        <Venue />
        <DressCode />
        <Rsvp />
        <Gift />
      </main>
      <Footer />
    </>
  );
}
