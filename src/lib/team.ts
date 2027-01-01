import { backendFetch } from "@/lib/server/backend-client";
import bundledTeam from "@/data/team.json";

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  photo: string;
  linkedin: string;
  twitter: string;
  instagram: string;
  github: string;
  portfolio: string;
}

interface BackendTeamMember {
  name: string;
  role: string;
  bio: string | null;
  avatar_url: string | null;
  linkedin_url: string | null;
  twitter_url: string | null;
}

function fromBackend(row: BackendTeamMember): TeamMember {
  return {
    name: row.name,
    role: row.role,
    bio: row.bio ?? "",
    photo: row.avatar_url ?? "",
    linkedin: row.linkedin_url ?? "",
    twitter: row.twitter_url ?? "",
    instagram: "",
    github: "",
    portfolio: "",
  };
}

const leadership = bundledTeam as TeamMember[];

/**
 * Leadership is bundled so the public team section never disappears when the
 * content backend is unavailable. Backend rows overlay non-empty fields
 * (for example a photo added later) and any extra backend members follow.
 */
export async function getTeamMembers(): Promise<TeamMember[]> {
  try {
    const { members } = await backendFetch<{ members: BackendTeamMember[] }>("/team");
    const remote = members.map(fromBackend);
    const remoteByName = new Map(remote.map((m) => [m.name.toLowerCase(), m]));
    const merged = leadership.map((member) => {
      const overlay = remoteByName.get(member.name.toLowerCase());
      if (!overlay) return member;
      return {
        ...member,
        role: overlay.role || member.role,
        bio: overlay.bio || member.bio,
        photo: overlay.photo || member.photo,
        linkedin: overlay.linkedin || member.linkedin,
        twitter: overlay.twitter || member.twitter,
      };
    });
    const known = new Set(leadership.map((m) => m.name.toLowerCase()));
    return [...merged, ...remote.filter((m) => !known.has(m.name.toLowerCase()))];
  } catch {
    return leadership;
  }
}

export function teamInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
