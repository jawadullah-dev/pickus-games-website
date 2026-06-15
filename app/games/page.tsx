"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import {
  fadeUpItem,
  MotionSection,
  staggerContainer,
} from "@/components/site/motion-section";

const games = [
  {
    title: "DIY Mobile Phone Case Maker",
    genre: "Creative",
    platform: "App Store",
    href: "https://apps.apple.com/us/app/diy-mobile-phone-case-maker/id6748703209",
    mark: "DIY",
    gradient: "from-cyan-400 to-brand-600",
  },
  {
    title: "Duty To The Royal Lady",
    genre: "Roleplay",
    platform: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.PickusGames.DutyToTheRoyalLady",
    mark: "RL",
    gradient: "from-purple-500 to-brand-950",
  },
  {
    title: "Animal Out",
    genre: "Puzzle",
    platform: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.animalout.game",
    mark: "AO",
    gradient: "from-teal-400 to-brand-600",
  },
  {
    title: "Toy Loot",
    genre: "Arcade",
    platform: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.PickusGames.ToyLoot",
    mark: "TL",
    gradient: "from-yellow-300 to-orange-500",
  },
  {
    title: "Style Walk Beauty Apparel",
    genre: "Fashion",
    platform: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.PickusGames.StyleWalkBeautyApparel",
    mark: "SW",
    gradient: "from-pink-400 to-purple-600",
  },
  {
    title: "Missile Havoc",
    genre: "Action",
    platform: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.PickusGames.MissileHavoc",
    mark: "MH",
    gradient: "from-rose-500 to-slate-950",
  },
  {
    title: "Rhino Chaos",
    genre: "Action",
    platform: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.PickusGames.RhinoChaos",
    mark: "RC",
    gradient: "from-orange-400 to-rose-600",
  },
  {
    title: "Hang and Fall Challenge",
    genre: "Casual",
    platform: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.pickus.hang.and.fall.challenge",
    mark: "HF",
    gradient: "from-brand-500 to-indigo-700",
  },
  {
    title: "Find The Hero",
    genre: "Adventure",
    platform: "App Store",
    href: "https://apps.apple.com/us/app/find-the-hero/id6746456829",
    mark: "FH",
    gradient: "from-teal-400 to-green-500",
  },
  {
    title: "Monster Chase Maze Runner 3D",
    genre: "Runner",
    platform: "App Store",
    href: "https://apps.apple.com/us/app/monster-chase-maze-runner-3d/id6744654876",
    mark: "MC",
    gradient: "from-orange-400 to-pink-500",
  },
  {
    title: "Night Car Drive Puzzle",
    genre: "Puzzle",
    platform: "App Store",
    href: "https://apps.apple.com/us/app/night-car-drive-puzzle/id6751121133",
    mark: "NC",
    gradient: "from-brand-900 to-brand-950",
  },
];

const container = "mx-auto w-[min(1180px,calc(100%-32px))]";

export default function GamesPage() {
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
            Games
          </motion.p>
          <motion.h1
            className="mt-5 text-balance text-5xl font-black leading-[0.95] tracking-[-0.07em] sm:text-6xl lg:text-7xl"
            variants={fadeUpItem}
          >
            Play With <span className="text-brand-400">Pickus.</span>
          </motion.h1>
          <motion.p
            className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg"
            variants={fadeUpItem}
          >
            Explore our mobile games across App Store and Google Play. From
            action and puzzles to creative casual experiences, Pickus Games is
            building for players around the world.
          </motion.p>
        </motion.div>
      </section>

      <MotionSection className="bg-[#F0F4FF] py-20 lg:py-28">
        <motion.div
          className={`${container} grid gap-6 md:grid-cols-2 lg:grid-cols-3`}
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {games.map((game) => (
            <motion.div
              variants={fadeUpItem}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
              key={game.href}
            >
              <Card className="group h-full overflow-hidden p-4">
                <div
                  className={`relative grid min-h-60 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br ${game.gradient} text-6xl font-black tracking-[-0.08em] text-white`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_22%,rgba(255,255,255,0.52),transparent_22%)]" />
                  <span className="relative z-10 drop-shadow-xl">{game.mark}</span>
                </div>
                <div className="p-4">
                  <h2 className="text-xl font-black tracking-[-0.03em] text-brand-950">
                    {game.title}
                  </h2>
                  <p className="mt-2 text-sm font-medium text-slate-500">
                    {game.genre} · {game.platform}
                  </p>
                  <a
                    className="mt-5 inline-flex text-sm font-black text-brand-600 transition-colors hover:text-brand-800"
                    href={game.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on {game.platform}
                  </a>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </MotionSection>
    </>
  );
}
