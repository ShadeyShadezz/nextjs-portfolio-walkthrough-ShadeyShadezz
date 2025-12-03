export default function ContactPage() {
  return (
    <section className="bg-p3r-secondary min-h-screen flex flex-col justify-center items-center text-center px-6 sm:px-12 lg:px-24">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-p3r-primary mb-6">
        Contact Me
      </h1>
      <p className="text-base sm:text-lg lg:text-xl text-p3r-text max-w-2xl mb-6">
        Reach out via email or connect on social media:
      </p>

      {/* Social Links */}
      <div className="flex space-x-8 mt-4">
        <a
          href="https://www.linkedin.com/in/william-andrews-030316319/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-lg sm:text-xl text-p3r-accent hover:text-p3r-primary transition-colors"
        >
          LinkedIn
        </a>

        <a
          href="https://github.com/ShadeyShadezz"
          target="_blank"
          rel="noopener noreferrer"
          className="text-lg sm:text-xl text-p3r-accent hover:text-p3r-primary transition-colors"
        >
          GitHub
        </a>
      </div>

      {/* Email */}
      <p className="text-base sm:text-lg lg:text-xl text-p3r-accent mt-6">
        wandr0057@launchpadphilly.org
      </p>
    </section>
  );
}
