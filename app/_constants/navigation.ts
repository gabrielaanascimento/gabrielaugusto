export interface NavSubItem {
    title: string;
    description: string;
    href: string;
}

export interface NavLinkConfig {
    label: string;
    href: string;
    items?: NavSubItem[];
}

export const PROJECT_DROPDOWN_ITEMS: NavSubItem[] = [
    {
        title: 'Desenvolvimento de Software',
        description: 'Aplicações web full-stack, APIs, mobile, automação e repositórios.',
        href: '/projects/desenvolvimento',
    },
    {
        title: 'Engenharia Mecânica',
        description: 'Modelagem CAD 3D, simulações FEA/CFD, Projeto Itaquaero e P&D.',
        href: '/projects/engenharia',
    },
];

export const NAV_LINKS: NavLinkConfig[] = [
    { label: 'Início', href: '/' },
    { label: 'Sobre', href: '/about' },
    {
        label: 'Projetos',
        href: '/projects/desenvolvimento',
        items: PROJECT_DROPDOWN_ITEMS,
    },
];
