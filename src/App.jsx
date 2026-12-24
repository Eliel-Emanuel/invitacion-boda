/**
 * App
 * Recorrido de la invitacion, en el orden de las mesas del PSD y luego
 * las secciones nuevas creadas con el mismo estilo:
 * Hero -> Seccion 2 -> Queremos que seas parte -> Fecha y hora -> Lugar ->
 * Itinerario -> Dress code -> Confirmar asistencia -> Regalos -> Cierre.
 */
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Welcome from "./components/Welcome";
import EventDate from "./components/EventDate";
import Venue from "./components/Venue";
import Itinerary from "./components/Itinerary";
import DressCode from "./components/DressCode";
import Rsvp from "./components/Rsvp";
import Gift from "./components/Gift";
import Closing from "./components/Closing";
import { useReveal } from "./hooks/useReveal";

export default function App() {
  useReveal();
  return (
    <>
      <Nav />
      <Hero />
      <main>
        <Story />
        <Welcome />
        <EventDate />
        <Venue />
        <Itinerary />
        <DressCode />
        <Rsvp />
        <Gift />
      </main>
      <Closing />
    </>
  );
}
