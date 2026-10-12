import Navbar from "./components/Navbar";
import { Button } from "./components/Button";

function App() {
  return (
    <>
      <Navbar />
      <section className="px-10">
        <div className="max-w-7xl m-auto py-28">
          <div className="grid gird-flow-col grid-cols-2 gap-16">
            <div className="text-white">
              <div className="mb-12">
                <p className="text-sm">About Me</p>
              </div>
              <h1 className="mb-4">{"Hello, I'm Michael!"}</h1>
              <h2 className="mt-6 text-green-500">Software Developer</h2>
              <div className="flex gap-1 text-xs items-center mb-6">
                <div>
                  <LocationPin />
                </div>
                <p>Texas</p>
              </div>
              <p>
                {
                  "I'm a software engineer with experience building modern web applications using React, JavaScript/TypeScript, frontend technologies, and backend/database technologies."
                }
              </p>
              <Button>Contact</Button>
            </div>
            <div>Insert image here</div>
          </div>
        </div>
      </section>

      <div className="ticks"></div>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

function LocationPin() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      className="lucide lucide-map-pin preview-icon"
    >
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export default App;
