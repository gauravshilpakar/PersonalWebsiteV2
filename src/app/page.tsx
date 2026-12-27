import Nav from '@/components/Nav';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Works from '@/components/Works';
import Beyond from '@/components/Beyond';
import Contact from '@/components/Contact';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <About />
        <Experience />
        <Works />
        <Beyond />
        <Contact />
      </main>
    </>
  );
}
