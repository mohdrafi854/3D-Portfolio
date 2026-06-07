import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-slate-50"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            Contact
          </span>

          <h2 className="text-5xl font-bold text-slate-800 mt-3">
            Let's Work Together
          </h2>

          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Looking for a React.js, Frontend or MERN Stack
            Developer? Feel free to reach out.
          </p>
        </div>

        {/* Contact Card */}
        <div
          className="
          bg-white
          rounded-3xl
          shadow-xl
          border
          border-slate-200
          p-10
          grid
          md:grid-cols-2
          gap-10
        "
        >
          {/* Left */}
          <div>
            <h3 className="text-3xl font-semibold text-slate-800 mb-6">
              Contact Information
            </h3>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-4 rounded-xl">
                  <FaEnvelope className="text-blue-600 text-xl" />
                </div>

                <div>
                  <p className="text-slate-400 text-sm">
                    Email
                  </p>
                  <p className="text-slate-700 font-medium">
                    mohd.rafi854@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-4 rounded-xl">
                  <FaMapMarkerAlt className="text-blue-600 text-xl" />
                </div>

                <div>
                  <p className="text-slate-400 text-sm">
                    Location
                  </p>
                  <p className="text-slate-700 font-medium">
                    New Delhi, India
                  </p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-4 mt-10">
              <a
                href="#"
                className="
                w-12 h-12
                rounded-xl
                bg-slate-100
                flex items-center justify-center
                hover:bg-blue-600
                hover:text-white
                transition
              "
              >
                <FaLinkedin />
              </a>

              <a
                href="#"
                className="
                w-12 h-12
                rounded-xl
                bg-slate-100
                flex items-center justify-center
                hover:bg-blue-600
                hover:text-white
                transition
              "
              >
                <FaGithub />
              </a>
            </div>
          </div>

          {/* Right */}
          <div className="bg-slate-50 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold mb-6">
              Quick Info
            </h3>

            <div className="space-y-4">
              <div className="flex justify-between border-b pb-3">
                <span className="text-slate-500">
                  Name
                </span>
                <span className="font-medium">
                  Mohd Rafi
                </span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="text-slate-500">
                  Role
                </span>
                <span className="font-medium">
                  Senior Frontend Developer
                </span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="text-slate-500">
                  Experience
                </span>
                <span className="font-medium">
                  12+ Years
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">
                  Availability
                </span>
                <span className="text-green-600 font-semibold">
                  Immediate Joiner
                </span>
              </div>
            </div>

            <button
              className="
              mt-8
              w-full
              bg-blue-600
              hover:bg-blue-700
              text-white
              py-4
              rounded-xl
              font-semibold
              transition
            "
            >
              Download Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}