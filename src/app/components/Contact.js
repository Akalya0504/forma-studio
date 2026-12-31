
"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  CheckCircle2,
  CircleAlert,
  Sparkles,
  Send,
  MessageCircle,
} from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [touched, setTouched] = useState({
    name: false,
    email: false,
    message: false,
  });

  const valid = {
    name: form.name.trim().length >= 2,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email),
    message: form.message.trim().length >= 10,
  };

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((previous) => ({ ...previous, [name]: true }));
  }

  function getFieldClass(name) {
    const base =
      "w-full rounded-xl border bg-[#191919] px-5 py-4 pr-12 text-white outline-none transition-all duration-300 focus:ring-2 focus:ring-lime-400/10 placeholder:text-gray-600";

    if (touched[name] && valid[name]) {
      return `${base} border-lime-400 bg-lime-400/[0.04]`;
    }

    if (touched[name] && !valid[name]) {
      return `${base} border-red-400`;
    }

    return `${base} border-white/10 hover:border-white/30 focus:border-lime-400`;
  }

  function handleSubmit(event) {
    event.preventDefault();

    setTouched({
      name: true,
      email: true,
      message: true,
    });

    if (!valid.name || !valid.email || !valid.message) return;

    setSubmitted(true);
  }

  function FieldIcon({ name }) {
    if (!touched[name]) return null;

    return valid[name] ? (
      <CheckCircle2 size={20} className="text-lime-400" />
    ) : (
      <CircleAlert size={20} className="text-red-400" />
    );
  }

  return (
    <section
      id="contact"
    className="relative w-full overflow-hidden bg-[#111111] px-5 py-20 sm:px-8 sm:py-24 md:px-12 md:py-28 lg:px-20 xl:px-24"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-lime-400/5 blur-[100px]" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-16 sm:gap-20 lg:grid-cols-2 lg:items-center lg:gap-16 xl:gap-24">

        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center">
          <div className="mb-7 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-400/10 text-lime-400">
              <Sparkles size={21} />
            </span>

            <span className="text-sm font-bold uppercase tracking-[0.3em] text-lime-400">
              Let's Connect
            </span>
          </div>

          <h2 className="text-5xl font-black leading-[1.1] tracking-tight text-white md:text-7xl">
            Let's make
            <br />
            something
            <br />
            <span className="text-lime-400">remarkable.</span>
          </h2>

          <p className="mt-8 max-w-lg text-lg leading-8 text-gray-400">
            Every great project starts with a conversation.
            Tell us your idea, and let's turn it into something
            extraordinary.
          </p>

          <div className="mt-12 space-y-5">

            {/* Email card */}
            <div className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-lime-400/40 hover:bg-white/[0.05]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lime-400/10 text-lime-400 transition group-hover:bg-lime-400 group-hover:text-black">
                <Mail size={23} />
              </div>

              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-gray-500">
                  Email us
                </p>
                <p className="text-base font-semibold text-white">
                  hello@formastudio.com
                </p>
              </div>

              <ArrowUpRight className="ml-auto text-gray-500 transition group-hover:text-lime-400" />
            </div>

            {/* Location card */}
            <div className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-lime-400/40 hover:bg-white/[0.05]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lime-400/10 text-lime-400 transition group-hover:bg-lime-400 group-hover:text-black">
                <MapPin size={23} />
              </div>

              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-gray-500">
                  Find us
                </p>
                <p className="text-base font-semibold text-white">
                  Chennai, India
                </p>
              </div>

              <ArrowUpRight className="ml-auto text-gray-500 transition group-hover:text-lime-400" />
            </div>
          </div>

          <div className="mt-10 flex items-center gap-3 text-sm text-gray-500">
            <MessageCircle size={18} className="text-lime-400" />
            Have an idea? We'd love to hear it.
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="relative">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-lime-400/20 to-transparent opacity-50 blur-xl" />

          <div className="relative rounded-3xl border border-white/10 bg-[#1a1a1a] p-7 shadow-2xl md:p-10">

            {submitted ? (
              <div className="flex min-h-[500px] flex-col items-center justify-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-lime-400/10">
                  <CheckCircle2 size={45} className="text-lime-400" />
                </div>

                <h3 className="mt-7 text-3xl font-bold text-white">
                  Thank you!
                </h3>

                <p className="mt-4 max-w-sm leading-7 text-gray-400">
                  Your form passed validation successfully.
                  We're excited about your idea!
                </p>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      message: "",
                    });
                    setTouched({
                      name: false,
                      email: false,
                      message: false,
                    });
                  }}
                  className="mt-8 flex items-center gap-2 rounded-full bg-lime-400 px-6 py-3 font-bold text-black transition hover:bg-white"
                >
                  Send another message
                  <ArrowUpRight size={18} />
                </button>
              </div>
            ) : (
              <>
                <div className="mb-9">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-lime-400">
                    Start a conversation
                  </p>

                  <h3 className="text-3xl font-bold text-white md:text-4xl">
                    Tell us about
                    <br />
                    your project.
                  </h3>

                  <p className="mt-4 text-sm leading-6 text-gray-400">
                    Fill in the details below. Let's create
                    something great together.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-7"
                >
                  {/* NAME */}
                  <div>
                    <label className="mb-3 block text-sm font-semibold text-gray-300">
                      Your Name <span className="text-lime-400">*</span>
                    </label>

                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="What's your name?"
                        className={getFieldClass("name")}
                      />

                      <span className="absolute right-4 top-1/2 -translate-y-1/2">
                        <FieldIcon name="name" />
                      </span>
                    </div>

                    {touched.name && !valid.name && (
                      <p className="mt-2 text-xs text-red-400">
                        Please enter at least 2 characters.
                      </p>
                    )}
                  </div>

                  {/* EMAIL */}
                  <div>
                    <label className="mb-3 block text-sm font-semibold text-gray-300">
                      Email Address <span className="text-lime-400">*</span>
                    </label>

                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="you@example.com"
                        className={getFieldClass("email")}
                      />

                      <span className="absolute right-4 top-1/2 -translate-y-1/2">
                        <FieldIcon name="email" />
                      </span>
                    </div>

                    {touched.email && !valid.email && (
                      <p className="mt-2 text-xs text-red-400">
                        Please enter a valid email address.
                      </p>
                    )}
                  </div>

                  {/* MESSAGE */}
                  <div>
                    <label className="mb-3 block text-sm font-semibold text-gray-300">
                      Your Message <span className="text-lime-400">*</span>
                    </label>

                    <div className="relative">
                      <textarea
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Tell us about your idea..."
                        className={`${getFieldClass("message")} resize-none`}
                      />

                      <span className="absolute right-4 top-4">
                        <FieldIcon name="message" />
                      </span>
                    </div>

                    {touched.message && !valid.message && (
                      <p className="mt-2 text-xs text-red-400">
                        Please enter at least 10 characters.
                      </p>
                    )}
                  </div>

                  {/* SUBMIT */}
                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-lime-400 px-7 py-5 text-base font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:shadow-lime-400/10"
                  >
                    Send Your Message
                    <Send
                      size={19}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </button>

                  <p className="text-center text-xs text-gray-500">
                    Your information is used only for this demo contact form.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Bottom tagline */}
      <div className="relative mx-auto mt-24 max-w-7xl border-t border-white/10 pt-8">
        <p className="text-center text-sm font-medium tracking-widest text-gray-500">
          HAVE AN IDEA?{" "}
          <span className="text-lime-400">
            LET'S BRING IT TO LIFE.
          </span>
        </p>
      </div>
    </section>
  );
}
