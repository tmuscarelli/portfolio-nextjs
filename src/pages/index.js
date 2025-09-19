import Acomplishments from '../components/Acomplishments/Acomplishments';
import BgAnimation from '../components/BackgrooundAnimation/BackgroundAnimation';
import Hero from '../components/Hero/Hero';
import Projects from '../components/Projects/Projects';
import Technologies from '../components/Technologies/Technologies';
import Timeline from '../components/TimeLine/TimeLine';
import { Layout } from '../layout/Layout';
import { Section } from '../styles/GlobalComponents';
import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Welcome to My Portfolio</h1>
      <ul>
        <li>
          <Link href="/art">Art Projects</Link>
        </li>
        <li>
          <Link href="/photos">Photography</Link>
        </li>
        <li>
          <Link href="/code">Code Projects</Link>
        </li>
      </ul>
    </div>
  );
}
