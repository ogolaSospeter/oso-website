import { PrismaClient, Team } from '@prisma/client';
const prisma = new PrismaClient();

export async function getAllTeamMembers(): Promise<Team[]> {
  return prisma.team.findMany();
}

export function getTeamMemberById(id: string) {
  const row = prisma.team.findUnique({ where: { id } });
  return row ? deserializeTeamMember(row) : null;
}

export function getTeamsByDepartment(department: string) {
  return prisma.team.findMany({ where: { department } });
}

export function getFeaturedTeamMembers() {
  return prisma.team.findMany({ where: { featured: true } });
}

export function addTeamMember(member: any) {
  prisma.team.create({
    data: {
      id: member.id,
      name: member.name,
      role: member.role,
      image: member.image,
      bio: member.bio,
      shortBio: member.shortBio,
      department: member.department,
      socialLinks: member.socialLinks ? JSON.stringify(member.socialLinks) : undefined,
      featured: member.featured ? true : undefined,
    },
  });
}

export function updateTeamMember(id: string, member: any) {
  prisma.team.update({
    where: { id },
    data: {
      name: member.name,
      role: member.role,
      image: member.image,
      bio: member.bio,
      shortBio: member.shortBio,
      department: member.department,
      socialLinks: member.socialLinks ? JSON.stringify(member.socialLinks) : undefined,
      featured: member.featured ? true : undefined,
    },
  });
}

export function deleteTeamMember(id: string) {
  prisma.team.delete({ where: { id } });
}

function deserializeTeamMember(row: any) {
  return {
    ...row,
    socialLinks: row.socialLinks ? JSON.parse(row.socialLinks) : {},
    featured: !!row.featured,
  };
} 