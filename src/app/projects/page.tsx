import { Rocket } from "lucide-react";

export default function Projects() {
  return (
    <div className="py-12 bg-gray-50 min-h-[calc(100vh-theme(spacing.16)-theme(spacing.24))]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl text-gray-900 mb-4">
            Projects
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Showcasing my work and creative endeavors
          </p>
        </div>

        {/* Coming Soon Card */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Rocket className="w-10 h-10 text-blue-600" />
            </div>
            <h2 className="text-2xl text-gray-900 mb-4">
              Coming Soon
            </h2>
            <p className="text-gray-600 text-lg mb-2">
              I&apos;m currently working on showcasing my projects here.
            </p>
            <p className="text-gray-500">
              Check back soon to see what I&apos;ve been building!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
