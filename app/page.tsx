"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CountUp } from "@/components/site/count-up";
import {
  fadeUpItem,
  MotionSection,
  staggerContainer,
} from "@/components/site/motion-section";

const container = "mx-auto w-[min(1180px,calc(100%-32px))]";
const eyebrow = "text-xs font-black uppercase tracking-[0.22em] text-brand-500";
const sectionHeading =
  "text-balance text-4xl font-black leading-none tracking-[-0.06em] text-brand-950 sm:text-5xl lg:text-6xl";
const lead = "text-base leading-8 text-slate-600 sm:text-lg";

const supportItems = [
  {
    icon: "01",
    title: "Publishing Support",
    text: "We help developers bring their games to market with clear release planning and store strategy.",
  },
  {
    icon: "02",
    title: "Marketing & UA",
    text: "Our growth approach focuses on user acquisition, creative testing, and audience expansion.",
  },
  {
    icon: "03",
    title: "Monetization",
    text: "We support better long-term results through monetization strategy and performance insights.",
  },
];

const features = [
  {
    icon: "G",
    title: "Great Games Need Reach",
    text: "Strong games can still struggle without marketing, publishing experience, and user acquisition support.",
  },
  {
    icon: "M",
    title: "Growth Takes Systems",
    text: "Pickus Games helps studios think beyond launch with practical growth and monetization strategies.",
  },
  {
    icon: "T",
    title: "Teams Build Better",
    text: "We collaborate with developers, designers, artists, animators, and creative thinkers.",
  },
  {
    icon: "W",
    title: "Worldwide Players",
    text: "Our goal is to create engaging mobile gaming experiences for audiences around the world.",
  },
];

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-[calc(100vh-80px)] overflow-hidden bg-brand-950 text-white">
        <motion.div
          className="absolute inset-0 bg-mesh-blue opacity-80"
          animate={{
            backgroundPosition: ["0% 0%", "100% 80%", "0% 0%"],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(15,23,42,0.98)_0%,rgba(30,58,138,0.9)_48%,rgba(37,99,235,0.88)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.15),transparent_28%)]" />

        <div className={`${container} relative z-10 grid items-center gap-12 py-16 lg:grid-cols-[1fr_0.88fr]`}>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            <motion.p className={eyebrow} variants={fadeUpItem}>
              Pickus Games Publishing
            </motion.p>
            <motion.h1
              className="mt-5 text-balance text-5xl font-black leading-[0.9] tracking-[-0.08em] sm:text-6xl lg:text-7xl xl:text-[88px]"
              variants={fadeUpItem}
            >
              Your Game Deserves a
              <br />
              <span className="text-brand-400">Bigger Audience.</span>
            </motion.h1>
            <motion.p
              className="mt-7 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg"
              variants={fadeUpItem}
            >
              Pickus Games is an emerging mobile game development and publishing
              company focused on creating engaging gaming experiences for players
              worldwide.
            </motion.p>
            <motion.div
              className="mt-9 flex flex-col gap-4 sm:flex-row"
              variants={fadeUpItem}
            >
              <Button asChild>
                <Link href="/contact">Publish With Us</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-white/25 bg-white/10 text-white backdrop-blur-md hover:border-white/50 hover:bg-white/15 hover:text-white"
              >
                <Link href="/games">Explore Games</Link>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative mx-auto h-[480px] w-full max-w-[520px] [perspective:1200px]"
            initial={{ opacity: 0, x: 80, rotateY: -8 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: "easeOut" }}
          >
            {[
              ["Play", "-left-2 top-28 -rotate-12"],
              ["Build", "left-1/2 top-8 z-20 -translate-x-1/2"],
              ["Grow", "right-0 top-32 rotate-12"],
            ].map(([label, position], index) => (
              <motion.div
                className={`absolute ${position} h-80 w-44 rounded-[2rem] border-[10px] border-slate-950 bg-gradient-to-br from-brand-300 via-brand-600 to-brand-950 p-5 shadow-[0_40px_90px_rgba(0,0,0,0.45)] [transform-style:preserve-3d] sm:h-96 sm:w-56`}
                animate={{ y: [0, index % 2 ? -18 : 18, 0] }}
                transition={{
                  duration: 5 + index,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                key={label}
              >
                <span className="block h-3 w-24 rounded-full bg-white/80" />
                <div className="mt-16 rounded-3xl bg-white/15 p-4 backdrop-blur-md">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-brand-100">
                    Pickus
                  </p>
                  <strong className="mt-3 block text-4xl font-black tracking-[-0.06em]">
                    {label}
                  </strong>
                </div>
                <div className="absolute bottom-5 left-5 right-5 grid grid-cols-3 gap-2">
                  <span className="h-10 rounded-xl bg-white/20" />
                  <span className="h-10 rounded-xl bg-white/30" />
                  <span className="h-10 rounded-xl bg-white/20" />
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="rounded-3xl border border-white/15 bg-white/10 p-5 shadow-glow backdrop-blur-md lg:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
          >
            <div className="grid gap-4 divide-white/15 sm:grid-cols-3 sm:divide-x">
              {[
                { value: 20, suffix: "+", label: "Team Members" },
                { value: 11, suffix: "", label: "Featured Games" },
                { value: null, suffix: "", label: "Players", display: "Global" },
              ].map((stat) => (
                <div className="px-4 py-3 text-center" key={stat.label}>
                  <strong className="block text-3xl font-black tracking-[-0.04em]">
                    {stat.value === null ? (
                      stat.display
                    ) : (
                      <CountUp value={stat.value} suffix={stat.suffix} />
                    )}
                  </strong>
                  <span className="mt-1 block text-xs font-black uppercase tracking-[0.14em] text-slate-300">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <MotionSection className="bg-[#F0F4FF] py-20 lg:py-28">
        <div className={container}>
          <p className={eyebrow}>Why Pickus?</p>
          <h2 className={`${sectionHeading} mt-4`}>
            Focused on Mobile <span className="text-brand-600">Games.</span>
          </h2>
          <motion.div
            className="mt-10 grid gap-6 md:grid-cols-2"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            {features.map((feature) => (
              <motion.div variants={fadeUpItem} key={feature.title}>
                <Card className="h-full p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-lg font-black text-brand-600">
                    {feature.icon}
                  </span>
                  <CardTitle className="mt-6 text-xl">{feature.title}</CardTitle>
                  <p className="mt-3 leading-7 text-slate-600">{feature.text}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [20, "+", "Creative Team"],
              [11, "", "Games Listed"],
              [2, "", "Store Platforms"],
              [100, "%", "Mobile Focus"],
            ].map(([value, suffix, label]) => (
              <Card className="p-6 text-center" key={label}>
                <CountUp
                  value={value as number}
                  suffix={suffix as string}
                  className="block text-4xl font-black tracking-[-0.05em] text-brand-600"
                />
                <span className="mt-2 block text-xs font-black uppercase tracking-[0.14em] text-slate-500">
                  {label}
                </span>
              </Card>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="bg-white py-20 lg:py-28">
        <div className={`${container} grid items-center gap-14 lg:grid-cols-[0.9fr_1fr]`}>
          <div className="relative min-h-[420px]">
            <div className="absolute left-8 top-8 h-72 w-[78%] rounded-[2rem] bg-gradient-to-br from-brand-200 to-white shadow-xl" />
            <div className="absolute left-0 top-0 h-72 w-[78%] rounded-[2rem] bg-gradient-to-br from-brand-500 to-brand-900 shadow-glow">
              <div className="absolute left-10 top-12 h-24 w-24 rounded-full bg-white/85" />
              <div className="absolute right-12 top-20 h-20 w-20 rounded-full bg-brand-200/90" />
              <div className="absolute bottom-10 left-10 right-10 h-16 rounded-2xl bg-white/20 backdrop-blur-md" />
            </div>
            <Card className="absolute bottom-4 right-0 max-w-xs p-6">
              <strong className="block text-5xl font-black tracking-[-0.06em] text-brand-600">
                20+
              </strong>
              <span className="mt-2 block font-semibold leading-7 text-slate-600">
                developers, designers, artists, animators, and creators
              </span>
            </Card>
          </div>
          <div>
            <p className={eyebrow}>Publishing</p>
            <h2 className={`${sectionHeading} mt-4`}>
              Publish <span className="text-brand-600">With Us</span>
            </h2>
            <p className={`${lead} mt-6`}>
              We are always looking to collaborate with talented developers and
              studios, providing support in game publishing, marketing, user
              acquisition, monetization, and growth strategies to help their
              games reach a larger audience and achieve long-term success.
            </p>
            <Button asChild className="mt-8">
              <Link href="/contact">Start a Conversation</Link>
            </Button>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="bg-[#F0F4FF] py-20 lg:py-28">
        <div className={container}>
          <p className={eyebrow}>The Pickus Stack</p>
          <h2 className={`${sectionHeading} mt-4`}>
            Built for Game <span className="text-brand-600">Growth.</span>
          </h2>
          <motion.div
            className="mt-10 grid gap-6 lg:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            {supportItems.map((item) => (
              <motion.div variants={fadeUpItem} key={item.title}>
                <Card className="h-full">
                  <CardHeader>
                    <span className="text-5xl font-black tracking-[-0.08em] text-brand-200">
                      {item.icon}
                    </span>
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>{item.text}</CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </MotionSection>

      <MotionSection className="bg-white py-20 lg:py-28">
        <div className={container}>
          <div className="relative overflow-hidden rounded-3xl bg-brand-950 p-8 text-white shadow-glow lg:p-14">
            <motion.div
              className="absolute inset-0 bg-mesh-blue opacity-70"
              animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:42px_42px] opacity-30" />
            <div className="relative z-10">
              <p className={eyebrow}>Careers</p>
              <h2 className="mt-4 text-balance text-4xl font-black leading-none tracking-[-0.06em] text-white sm:text-5xl lg:text-6xl">
                Work <span className="text-brand-400">With Us</span>
              </h2>
              <div className="mt-7 grid gap-5 text-base leading-8 text-slate-300 lg:grid-cols-2">
                <p>
                  Pickus Games is powered by a passionate team of 20+ talented
                  developers, designers, artists, animators, and creative
                  thinkers working together to build fun and engaging mobile
                  gaming experiences. We believe in innovation, teamwork,
                  creativity, and continuous growth.
                </p>
                <p>
                  We are a dedicated, ambitious, and collaborative team that
                  enjoys turning great ideas into successful games for players
                  around the world. If you&apos;re passionate about game
                  development and share our vision for creating high-quality
                  mobile games, we&apos;d love to hear from you.
                </p>
              </div>
              <div className="mt-10 grid gap-6 lg:grid-cols-3">
                {supportItems.map((item) => (
                  <Card
                    className="border-white/10 bg-white/10 text-white shadow-lg backdrop-blur-md hover:bg-white/15"
                    key={`career-${item.title}`}
                  >
                    <CardHeader>
                      <span className="text-5xl font-black tracking-[-0.08em] text-brand-300">
                        {item.icon}
                      </span>
                      <CardTitle className="text-xl text-white">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-slate-300">
                      {item.text}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
    </>
  );
}
