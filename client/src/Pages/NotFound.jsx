import { Link } from "react-router-dom";
import notFoundImg from "../assets/notfound.png";

const links = [
  {
    label: "Home",
    to: "/",
    icon: <path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10" />,
  },
];

export default function NotFound() {
  return (
    <main className="grid min-h-dvh grid-cols-1 bg-[#040710] text-white md:h-dvh md:grid-cols-2 md:overflow-hidden">
      <section className="flex flex-col items-center bg-gradient-to-br from-[#0c1428] via-[#090f1f] to-[#060a15] px-5 py-10 sm:px-10 md:min-h-0 md:overflow-y-auto md:overscroll-contain md:border-r md:border-slate-800/80 lg:px-14 lg:py-16">
        <div className="my-auto w-full max-w-lg">
          <h1 className="text-[clamp(1.875rem,1.25rem+2.5vw,2.75rem)] font-bold tracking-tight text-white">
            404 Roadblock Ahead
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:mt-5 sm:text-base">
            We searched everywhere, but this page disappeared. Maybe try
            refreshing or go back to the homepage.
          </p>

          <nav aria-label="Helpful links" className="mt-8 space-y-4 sm:mt-10">
            {links.map(({ label, to, icon }) => (
              <Link
                key={label}
                to={to}
                className="group flex flex-col items-center gap-3.5 rounded-xl border border-slate-800/90 bg-slate-900/45 px-4 py-5 transition duration-200 hover:border-blue-500/60 hover:bg-slate-800/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:gap-4 sm:py-6"
              >
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-[#11224d] text-blue-400 transition group-hover:bg-[#17306b] group-hover:text-blue-300">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 sm:h-6 sm:w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {icon}
                  </svg>
                </span>
                <span className="text-sm font-medium text-slate-300 transition group-hover:text-white">
                  {label}
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="flex items-center justify-center bg-[#040710] px-6 py-10 md:min-h-0 md:p-10">
        <img
          src={notFoundImg}
          alt="Illustration of a person holding a large question mark"
          width={576}
          height={628}
          className="block aspect-[576/628] h-auto max-h-[45dvh] w-full max-w-xs object-contain sm:max-w-sm md:max-h-[78dvh] md:max-w-md lg:max-w-lg"
        />
      </section>
    </main>
  );
}
