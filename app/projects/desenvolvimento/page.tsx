import { SoftwareCatalogClient } from '@/app/_components/projects/SoftwareCatalogClient';
import { Footer } from '@/app/_components/layout/Footer';
import { fetchAllPortfolioData } from '@/services/portfolioService';

export const metadata = {
    title: 'Projetos & Arquitetura de Software | Gabriel Augusto',
    description:
        'Aplicações web full-stack, APIs REST, aplicativos mobile, automação e integração com Inteligência Artificial.',
};

export default async function DevelopmentProjectsPage() {
    const data = await fetchAllPortfolioData();

    return (
        <>
            <SoftwareCatalogClient
                softwareProjects={data?.softwareProjects || []}
                softwareSkills={data?.softwareSkills || []}
            />
            <Footer />
        </>
    );
}
