import { EngineeringCatalogClient } from '@/app/_components/projects/EngineeringCatalogClient';
import { Footer } from '@/app/_components/layout/Footer';
import { fetchAllPortfolioData } from '@/services/portfolioService';

export const metadata = {
    title: 'Projetos & Competências em Engenharia Mecânica | Gabriel Augusto',
    description:
        'Modelagem CAD 3D, simulações FEA e CFD, Projeto Itaquaero (SAE Brasil AeroDesign), iniciações científicas, manufatura e automação.',
};

export default async function EngineeringProjectsPage() {
    const data = await fetchAllPortfolioData();

    return (
        <>
            <EngineeringCatalogClient
                dbProjects={data?.engineeringProjects || []}
                dbScientificInitiations={data?.scientificInitiations || []}
            />
            <Footer />
        </>
    );
}
