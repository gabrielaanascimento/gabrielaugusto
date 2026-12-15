import { prisma } from '@/lib/prisma';

export async function fetchAllPortfolioData() {
    try {
        const [
            navLinks,
            about,
            expertises,
            areas,
            engineeringProjects,
            scientificInitiations,
            softwareProjects,
            iotData,
            softwareSkillGroups,
        ] = await Promise.all([
            prisma.navLink.findMany({ orderBy: { order: 'asc' } }),
            prisma.aboutInfo.findFirst(),
            prisma.expertise.findMany({ orderBy: { order: 'asc' } }),
            prisma.area.findMany({ include: { projects: true } }),
            prisma.engineeringProject.findMany({
                orderBy: [{ featured: 'desc' }, { order: 'asc' }, { createdAt: 'desc' }],
            }),
            prisma.scientificInitiation.findMany({
                orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
            }),
            prisma.softwareProject.findMany(),
            prisma.ioTSection.findFirst(),
            prisma.softwareSkillGroup.findMany({
                orderBy: { order: 'asc' },
                include: { skills: true },
            }),
        ]);

        return {
            navigation: navLinks,
            about,
            expertises,
            areas,
            engineeringProjects,
            scientificInitiations,
            softwareProjects,
            iot: iotData,
            softwareSkills: softwareSkillGroups,
        };
    } catch (error) {
        console.error('Erro no portfolioService ao consultar o Prisma:', error);
        return null;
    }
}
