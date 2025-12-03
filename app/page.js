import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="bg-p3r-secondary min-h-screen px-6 sm:px-12 lg:px-24">
      
      {/* Hero Section (existing content) */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center mb-16">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-p3r-primary mb-4 sm:mb-6">
          Welcome to My Portfolio
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-p3r-text mb-6 sm:mb-8 max-w-2xl">
          Welcome! I’m showcasing my projects. Feel free to explore my work below.
        </p>
        <Link
          href="/projects"
          className="bg-p3r-accent text-p3r-text px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 rounded-lg hover:bg-p3r-primary transition-colors text-sm sm:text-base lg:text-lg"
        >
          See My Projects
        </Link>
      </section>

      {/* About Me Section */}
      <section className="flex flex-col lg:flex-row items-center justify-center mb-16 gap-8">
        
        {/* Profile Picture */}
        <div className="flex-shrink-0 w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 mx-auto">
          <Image
            src="/profilepicture.jpg" // replace with your image in /public
            alt="Profile Picture"
            width={256}
            height={256}
            className="rounded-full w-full h-full object-cover shadow-lg"
          />
        </div>

        {/* About Me Text */}
        <div className="max-w-2xl text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-p3r-primary mb-4">
            About Me
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-p3r-text mb-4">
            Hello! I’m William, a web developer passionate about building modern, responsive web applications. I love creating projects that are both visually appealing, aswell as functional.
          </p>
          <p className="text-base sm:text-lg lg:text-xl text-p3r-text">
            I specialize in Next.js, Tailwind CSS, and responsive design. Take a look at my projects below to see my work in action.
          </p>
        </div>
      </section>

    </main>
  );
}
