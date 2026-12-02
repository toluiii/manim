import { CinemaPlayer } from "@/components/cinema/player";
import { exercises } from "@/content/exam";

export default function Home() {
  return <CinemaPlayer exercises={exercises} />;
}