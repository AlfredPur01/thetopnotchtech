"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Globe, Instagram, Linkedin } from "lucide-react";
import { fadeUp, staggerContainer } from "@/styles/animations";
import { teamInitials, type TeamMember } from "@/lib/team";

interface TeamPreviewProps {
  members: TeamMember[];
}

export function TeamPreview({ members }: TeamPreviewProps) {
  if (members.length === 0) return null;
  return (
    <section id="team-preview" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center font-display text-3xl font-semibold text-brand-blue sm:text-4xl"
        >
          The People Behind Your Next Digital Advantage.
        </motion.h2>

        <p className="mx-auto mt-4 max-w-3xl text-center text-sm text-brand-muted">Meet the leadership team bringing together business strategy, technology, operational excellence and creative direction to build meaningful digital solutions.</p>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4"
        >
          {members.map((member) => (
            <motion.div key={member.name} variants={fadeUp} className="text-center">
              {member.photo ? (
                <Image
                  src={member.photo}
                  alt={`Photo of ${member.name}`}
                  width={120}
                  height={120}
                  unoptimized
                  className="mx-auto h-28 w-28 rounded-full object-cover"
                />
              ) : (
                <span aria-hidden="true" className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-brand-blue font-display text-3xl font-semibold text-white">
                  {teamInitials(member.name)}
                </span>
              )}
              <h3 className="mt-4 font-display text-base font-semibold text-brand-blue">
                {member.name}
              </h3>
              <p className="text-sm text-brand-muted">{member.role === "CTO" ? "Chief Technology Officer" : member.role === "CCO" ? "Chief Creative Officer" : member.role}</p>
              <div className="mt-3 flex items-center justify-center gap-2">
                {member.linkedin && (<Link href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn`} className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue transition-colors duration-200 hover:bg-brand-blue hover:text-white"><Linkedin size={16} /></Link>)}
                {member.instagram && (<Link href={member.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on Instagram`} className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue transition-colors duration-200 hover:bg-brand-blue hover:text-white"><Instagram size={16} /></Link>)}
                {member.portfolio && (<Link href={member.portfolio} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} portfolio`} className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue transition-colors duration-200 hover:bg-brand-blue hover:text-white"><Globe size={16} /></Link>)}
              </div>
            </motion.div>
          ))}
        </motion.div>
        <p className="mt-12 text-center"><Link href="/about" className="rounded-md border border-brand-blue px-6 py-3 font-medium text-brand-blue transition-colors hover:bg-brand-blue hover:text-white">Meet Our Leadership Team</Link></p>
      </div>
    </section>
  );
}
