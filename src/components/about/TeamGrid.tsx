"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Github, Globe, Instagram, Linkedin, Twitter } from "lucide-react";
import { BLUR_DATA_URL } from "@/lib/utils";
import { fadeUp, staggerContainer } from "@/styles/animations";
import { teamInitials, type TeamMember } from "@/lib/team";

interface TeamGridProps {
  members: TeamMember[];
}

export function TeamGrid({ members }: TeamGridProps) {
  return (
    <section id="team" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center font-display text-3xl font-semibold text-brand-blue sm:text-4xl"
        >
          The Team Behind Topnotch Tech Innovations Ltd
        </motion.h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-brand-muted">
          The leadership team setting direction, building the technology, running delivery
          and shaping the creative work behind Topnotch Tech.
        </p>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {members.map((member) => (
            <motion.div
              key={member.name}
              variants={fadeUp}
              className="overflow-hidden rounded-2xl border-t-4 border-brand-orange bg-brand-light p-6"
            >
              <div className="flex items-start gap-4">
                {member.photo ? (
                  <Image
                    src={member.photo}
                    alt={`Photo of ${member.name}`}
                    width={64}
                    height={64}
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-blue font-display text-lg font-semibold text-white"
                  >
                    {teamInitials(member.name)}
                  </span>
                )}
                <div>
                  <h3 className="font-display text-base font-semibold text-brand-blue">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-brand-orange">{member.role}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-brand-muted">{member.bio}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {member.linkedin && (
                  <Link href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn`} className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-blue text-white transition-colors duration-200 hover:bg-brand-orange"><Linkedin size={14} /></Link>
                )}
                {member.instagram && (
                  <Link href={member.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on Instagram`} className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-navy text-white transition-colors duration-200 hover:bg-brand-orange"><Instagram size={14} /></Link>
                )}
                {member.github && (
                  <Link href={member.github} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on GitHub`} className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-navy text-white transition-colors duration-200 hover:bg-brand-orange"><Github size={14} /></Link>
                )}
                {member.portfolio && (
                  <Link href={member.portfolio} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} portfolio`} className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-navy text-white transition-colors duration-200 hover:bg-brand-orange"><Globe size={14} /></Link>
                )}
                {member.twitter && (
                  <Link href={member.twitter} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on Twitter`} className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-navy text-white transition-colors duration-200 hover:bg-brand-orange"><Twitter size={14} /></Link>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
