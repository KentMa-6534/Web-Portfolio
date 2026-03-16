import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code, Palette, Zap } from "lucide-react";

const skills = [
  {
    icon: <Code className="w-6 h-6" />,
    title: "Development",
    description:
      "Building robust and scalable applications with modern technologies.",
  },
  {
    icon: <Palette className="w-6 h-6" />,
    title: "Design",
    description:
      "Creating beautiful and intuitive user interfaces that users love.",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Performance",
    description:
      "Optimizing applications for speed and efficiency across all devices.",
  },
];

export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl text-gray-900 mb-6">
                Hi, I&apos;m <span className="text-blue-600">Kent Ma</span>
              </h1>

              <p className="text-xl text-gray-600 mb-8">
                A passionate software engineer and mobile app developer creating
                exceptional digital experiences. I specialize in building mobile
                applications that are both beautiful and functional.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Get in Touch
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>

                <Link
                  href="/cv"
                  className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  View CV
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-600 shadow-2xl overflow-hidden">
                <Image
                  src="/images/kent.png"
                  alt="Kent Ma"
                  width={800}
                  height={800}
                  className="w-full h-full object-cover rounded-2xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl text-gray-900 mb-4">
              What I Do
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Combining technical expertise with creative vision to deliver
              outstanding results.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skill) => (
              <div
                key={skill.title}
                className="p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                  {skill.icon}
                </div>
                <h3 className="text-xl text-gray-900 mb-2">{skill.title}</h3>
                <p className="text-gray-600">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl text-gray-900 mb-4">
            Let&apos;s Work Together
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            I&apos;m always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Start a Conversation
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}