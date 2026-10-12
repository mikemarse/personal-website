export default function Navbar() {
  return (
    <nav className="bg-green-600 px-10 sticky">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <ul className="flex gap-2 -translate-x-4">
          <li className="flex">
            <a className="text-white cursor-pointer px-3 py-5 hover:text-green-700 text-center">
              About
            </a>
          </li>
          <li className="flex">
            <a className="text-white cursor-pointer px-3 py-5 hover:text-green-700 text-center">
              Skills
            </a>
          </li>
          <li className="flex">
            <a className="text-white cursor-pointer px-3 py-5 hover:text-green-700 text-center">
              Experience
            </a>
          </li>
          <li className="flex">
            <a className="text-white cursor-pointer px-3 py-5 hover:text-green-700 text-center">
              Projects
            </a>
          </li>
          <li className="flex">
            <a className="text-white cursor-pointer px-3 py-5 hover:text-green-700 text-center">
              Contact
            </a>
          </li>
        </ul>
        <div>
          <button>Get In Contact</button>
        </div>
      </div>
    </nav>
  );
}
