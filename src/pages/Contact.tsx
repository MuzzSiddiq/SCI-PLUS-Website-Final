import { Clock, Mail, MapPin, Phone } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "lasalle@sciplus.ca",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (438) 230-9661",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Canada",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon - Fri 9:00 AM - 7:00 PM",
  },
];

export default function Contact() {
  return (
    <main className="bg-[#0B0B0B] text-white">
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16">

          {/* Left Side */}
          <div>
            <p className="text-emerald-400 font-semibold uppercase tracking-widest">
              Contact
            </p>

            <h1 className="text-5xl font-bold mt-4 mb-6">
              We'd love to hear from you.
            </h1>

            <p className="text-lg text-slate-300 leading-8 mb-10">
              Have questions about SCI+ or want to learn more about our
              services? Fill out the form and we'll get back to you as soon
              as possible.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="bg-[#1A1A1F] border border-zinc-700 rounded-2xl p-6"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/15 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-emerald-400" />
                  </div>

                  <h3 className="font-semibold text-white mb-1">
                    {label}
                  </h3>

                  <p className="text-slate-400">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side */}
          <form
            action="https://formsubmit.co/lasalle@sciplus.ca"
            method="POST"
            className="bg-[#1A1A1F] border border-zinc-700 rounded-3xl p-8 space-y-6"
          >

            {/* FormSubmit Settings */}

            <input type="hidden" name="_captcha" value="false" />

            <input
              type="hidden"
              name="_subject"
              value="New SCI+ Website Contact"
            />

            <input
              type="hidden"
              name="_template"
              value="table"
            />

            <input
              type="hidden"
              name="_autoresponse"
              value="Thank you for contacting SCI+! We've received your message and will respond as soon as possible."
            />

            <input
              type="hidden"
              name="_next"
              value="https://sci-plus-website.vercel.app/" //TODO: Change to Domain Homepage
            />

            {/* Name */}

            <div>
              <label className="block mb-2 font-medium">
                Name
              </label>

              <input
                type="text"
                name="name"
                required
                placeholder="Your Name"
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Email */}

            <div>
              <label className="block mb-2 font-medium">
                Email
              </label>

              <input
                type="email"
                name="email"
                required
                placeholder="your@email.com"
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Subject */}

            <div>
              <label className="block mb-2 font-medium">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                required
                placeholder="What can we help you with?"
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Message */}

            <div>
              <label className="block mb-2 font-medium">
                Message
              </label>

              <textarea
                name="message"
                required
                rows={6}
                placeholder="Tell us how we can help..."
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 transition text-white font-semibold py-4 rounded-xl"
            >
              Send Message
            </button>

          </form>
        </div>
      </section>
    </main>
  );
}