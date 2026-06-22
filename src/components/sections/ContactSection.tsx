"use client";

import { useState, useRef, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [typing, setTyping] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative min-h-screen py-32"
    >
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          typing ? "opacity-100" : "opacity-50"
        }`}
        style={{
          background:
            "radial-gradient(ellipse at 50% 80%, rgba(62,180,109,0.1) 0%, rgba(45,143,84,0.05) 40%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-xl px-6">
        <p className="section-label mb-4 text-center">
          Communication console
        </p>
        <h2 className="display-massive mb-12 text-center text-4xl md:text-5xl">
          Launch your gravity.
        </h2>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              className="hud-panel relative space-y-6 p-8 md:p-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
            >
              {["name", "email", "project"].map((field, i) => (
                <motion.div
                  key={field}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.15 }}
                  viewport={{ once: true }}
                >
                  <label
                    htmlFor={field}
                    className="mb-2 block font-mono text-[9px] uppercase tracking-[0.35em] text-[#3eb46d]/70"
                  >
                    {field === "project" ? "Project vision" : field}
                  </label>
                  {field === "project" ? (
                    <textarea
                      id={field}
                      name={field}
                      rows={4}
                      required
                      className="w-full resize-none border border-white/8 bg-black/60 px-4 py-3 text-white outline-none transition-all focus:border-[#3eb46d]/50 focus:shadow-[0_0_40px_rgba(62,180,109,0.12)]"
                      placeholder="Describe the unforgettable..."
                      onFocus={() => setTyping(true)}
                      onBlur={() => setTyping(false)}
                    />
                  ) : (
                    <input
                      id={field}
                      name={field}
                      type={field === "email" ? "email" : "text"}
                      required
                      className="w-full border border-white/8 bg-black/60 px-4 py-3 text-white outline-none transition-all focus:border-[#3eb46d]/50 focus:shadow-[0_0_40px_rgba(62,180,109,0.12)]"
                      placeholder={
                        field === "name" ? "Your name" : "you@brand.com"
                      }
                      onFocus={() => setTyping(true)}
                      onBlur={() => setTyping(false)}
                    />
                  )}
                </motion.div>
              ))}

              <div className="flex justify-center pt-4">
                <MagneticButton type="submit">Launch Project</MagneticButton>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              className="flex flex-col items-center py-20 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="relative mb-8 h-24 w-24">
                <div className="absolute inset-0 animate-pulse rounded-full bg-[#3eb46d]/30 blur-xl" />
                <div className="absolute inset-2 rounded-full border border-[#3eb46d]/50" />
                <div className="absolute inset-6 rounded-full border border-[#5fd68c]/30" />
              </div>
              <p className="display-massive text-2xl text-gradient">
                Message absorbed.
              </p>
              <p className="mt-4 text-white/45">
                The gravity sphere has your signal. We&apos;ll engineer back soon.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
