import React from "react";

const About = () => {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold mb-6">
          About Our Platform
        </h1>

        <p className="text-gray-300 text-lg leading-8 mb-5">
          Our platform helps creators connect with their supporters
          and receive financial support for the work they love.
        </p>

        <p className="text-gray-400 leading-7">
          Whether you're a developer, artist, writer, musician, or
          content creator, you can share your work and build a community
          around it. Supporters can contribute and help creators keep
          doing what they do best.
        </p>

        <p className="text-gray-400 leading-7 mt-5">
          We're building a simple space where creativity can grow
          through the support of a community.
        </p>
      </div>
    </main>
  )
}

export default About