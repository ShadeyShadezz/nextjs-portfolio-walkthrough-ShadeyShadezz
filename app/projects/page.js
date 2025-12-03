import Image from "next/image";
import Link from "next/link";

export default function ProjectsPage() {
  return (
    <section className="bg-p3r-secondary min-h-screen flex flex-col justify-center items-center text-center px-6 sm:px-12 lg:px-24">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-p3r-primary mb-6">
        Projects
      </h1>
      <p className="text-base sm:text-lg lg:text-xl text-p3r-text max-w-2xl mb-8">
        Here are some of my projects. Click on the images to visit their pages.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* Najah Project */}
        <Link href="https://404-sleep-not-found2.vercel.app/" target="_blank" className="bg-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform">
          <Image
            src="/Najah.png"
            alt="Najah Project"
            width={50}
            height={50}
            className="w-full h-auto"
          />
          <div className="p-4">
            <h2 className="text-xl font-semibold text-p3r-primary mb-2">Najah</h2>
            <p className="text-p3r-text text-base">
              Study Buddy app project, built with React.
            </p>
          </div>
        </Link>

        {/* MovieMasses Project */}
        <Link href="https://rob-movie-masses.vercel.app/?q=anastasia" target="_blank" className="bg-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform">
          <Image
            src="/MovieMasses.png"
            alt="MovieMasses Project"
            width={50}
            height={50}
            className="w-full h-auto"
          />
          <div className="p-4">
            <h2 className="text-xl font-semibold text-p3r-primary mb-2">MovieMasses</h2>
            <p className="text-p3r-text text-base">
              Movie Search API with React.
            </p>
          </div>
        </Link>

        {/* Add more projects here */}
      </div>
    </section>
  );
}
