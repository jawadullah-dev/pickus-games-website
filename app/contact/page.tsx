"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  fadeUpItem,
  MotionSection,
  staggerContainer,
} from "@/components/site/motion-section";

const contactCards = [
  {
    icon: "@",
    title: "Email Us",
    lines: [
      {
        label: "azadprogrammerdesigner@gmail.com",
        href: "mailto:azadprogrammerdesigner@gmail.com",
      },
      {
        label: "pickusconnect@gmail.com",
        href: "mailto:pickusconnect@gmail.com",
      },
    ],
  },
  {
    icon: "P",
    title: "Call Us",
    lines: [
      { label: "03489745648", href: "tel:03489745648" },
      { label: "03407445648", href: "tel:03407445648" },
    ],
  },
  {
    icon: "L",
    title: "Visit Us",
    lines: [
      {
        label: "House 472, J2, Johar Town, Lahore, Punjab, Pakistan",
        href: "https://www.google.com/maps/search/?api=1&query=House%20472%20J2%20Johar%20Town%20Lahore%20Punjab%20Pakistan",
      },
    ],
  },
];

const container = "mx-auto w-[min(1180px,calc(100%-32px))]";

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-950 py-20 text-white lg:py-28">
        <motion.div
          className="absolute inset-0 bg-mesh-blue opacity-70"
          animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(15,23,42,0.98)_0%,rgba(30,58,138,0.92)_54%,rgba(37,99,235,0.82)_100%)]" />
        <motion.div
          className={`${container} relative z-10`}
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          <motion.p
            className="text-xs font-black uppercase tracking-[0.22em] text-brand-300"
            variants={fadeUpItem}
          >
            Contact
          </motion.p>
          <motion.h1
            className="mt-5 text-balance text-5xl font-black leading-[0.95] tracking-[-0.07em] sm:text-6xl lg:text-7xl"
            variants={fadeUpItem}
          >
            DM Us Your <span className="text-brand-400">Game.</span>
          </motion.h1>
          <motion.p
            className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg"
            variants={fadeUpItem}
          >
            Want to publish, collaborate, or join Pickus Games? Send us your
            game name, genre, current stage, and store link or APK.
          </motion.p>
        </motion.div>
      </section>

      <MotionSection className="bg-[#F0F4FF] py-20 lg:py-28">
        <div className={`${container} grid items-start gap-12 lg:grid-cols-[1fr_0.86fr]`}>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-brand-600">
              Get in Touch
            </p>
            <h2 className="mt-4 text-balance text-4xl font-black leading-none tracking-[-0.06em] text-brand-950 sm:text-5xl lg:text-6xl">
              Let&apos;s Build the Next{" "}
              <span className="text-brand-600">Hit.</span>
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
              Pickus Games supports mobile game development, publishing,
              marketing, user acquisition, monetization, and growth strategy for
              developers and studios ready to reach more players.
            </p>
            <div className="mt-8 rounded-2xl bg-brand-950 p-7 text-white shadow-glow">
              <h3 className="text-xl font-black">For publishing submissions</h3>
              <p className="mt-3 leading-8 text-slate-300">
                Share the most important details first so we can review fast.
              </p>
              <ul className="mt-6 list-disc space-y-3 pl-5 leading-8 text-slate-300">
                <li>Your game name and genre</li>
                <li>Current stage: prototype, beta, or live</li>
                <li>Store link, APK, gameplay video, or pitch deck</li>
              </ul>
            </div>
          </div>

          <motion.div
            className="grid gap-5"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            {contactCards.map((card) => (
              <motion.div variants={fadeUpItem} key={card.title}>
                <Card>
                  <CardHeader>
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-lg font-black text-brand-600">
                      {card.icon}
                    </span>
                    <CardTitle className="text-xl">{card.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {card.lines.map((line) => (
                      <p key={line.href}>
                        <a
                          className="break-words font-black text-brand-600 transition-colors hover:text-brand-800"
                          href={line.href}
                          target={
                            line.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            line.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                        >
                          {line.label}
                        </a>
                      </p>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </MotionSection>
    </>
  );
}
