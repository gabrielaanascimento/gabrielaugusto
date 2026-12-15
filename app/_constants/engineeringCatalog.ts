export type MediaType = 'video' | 'cad' | 'fea' | 'cfd' | '3d' | 'sim' | 'app' | 'iot';

export interface EngineeringModuleProject {
    code: string;
    name: string;
    desc: string;
    mediaType: MediaType;
    status: 'Planejado' | 'Em Desenvolvimento' | 'Concluído';
    imageUrl?: string;
    videoUrl?: string;
}

export interface EngineeringCategory {
    id: number;
    title: string;
    shortTitle: string;
    icon: string;
    tools: string;
    projects: EngineeringModuleProject[];
}

export interface ItaquaeroPillarDetail {
    id: 'cad' | 'cfd' | 'manufatura' | 'eletronica';
    cat: string;
    title: string;
    shortDesc: string;
    fullDesc: string;
    tools: string;
}

export const ITAQUAERO_PILLAR_DETAILS: ItaquaeroPillarDetail[] = [
    {
        id: 'cad',
        cat: 'PROJETO ITAQUAERO • SAE BRASIL AERODESIGN',
        title: 'Modelagem CAD & Análise Estrutural',
        shortDesc: 'Modelagem 3D detalhada no Autodesk Inventor e análises por Elementos Finitos (FEA) para validação estrutural da aeronave.',
        fullDesc: 'Desenvolvimento completo da geometria tridimensional da aeronave no Autodesk Inventor, incluindo fuselagem, empenagem, trem de pouso e estrutura da asa. Validação de tensões e deslocamentos via Análise por Elementos Finitos (FEA) sob fatores de carga críticos de decolagem e pouso.',
        tools: 'Autodesk Inventor, FEA, Análise de Tensões',
    },
    {
        id: 'cfd',
        cat: 'PROJETO ITAQUAERO • SAE BRASIL AERODESIGN',
        title: 'Aerodinâmica & CFD',
        shortDesc: 'Estudo de perfis aerodinâmicos com simulações fluidodinâmicas em Ansys e SimScale para otimização de sustentação e arrasto.',
        fullDesc: 'Seleção e otimização de perfis aerodinâmicos de alta sustentação, análise de distribuição de pressão, geração de polares de arrasto e simulações fluidodinâmicas computacionais (CFD) em Ansys e SimScale.',
        tools: 'Ansys Fluent, SimScale, XFLR5',
    },
    {
        id: 'manufatura',
        cat: 'PROJETO ITAQUAERO • SAE BRASIL AERODESIGN',
        title: 'Manufatura & Materiais',
        shortDesc: 'Fabricação com compósitos e estruturas leves, operando máquina de corte a laser para cortes de precisão em nervuras e longarinas.',
        fullDesc: 'Fabricação de componentes estruturais leves combinando madeira balsa, compensado aeronáutico, fibra de carbono e fibra de vidro. Preparação de arquivos DXF e operação de máquina de corte a laser para alta precisão dimensional.',
        tools: 'Corte a Laser CNC, Compósitos, Metrologia',
    },
    {
        id: 'eletronica',
        cat: 'PROJETO ITAQUAERO • SAE BRASIL AERODESIGN',
        title: 'Eletrônica & Instrumentação',
        shortDesc: 'Instrumentação embarcada, sensores de telemetria e integração com ESP32 / Raspberry Pi para coleta de dados em voo.',
        fullDesc: 'Desenvolvimento de sistemas de aquisição de dados de voo (velocidade aerodinâmica, altitude, aceleração e consumo) integrando sensores embarcados a microcontroladores ESP32 e Raspberry Pi.',
        tools: 'ESP32, Raspberry Pi, Telemetria & Sensores',
    },
];

export const ENGINEERING_RESEARCH_CARDS = [
    {
        badge: 'IC • EM BREVE',
        icon: 'microscope',
        title: 'Otimização Estrutural & Materiais Compósitos',
        description: 'Espaço reservado para pesquisa científica focada em caracterização mecânica, ensaios destrutivos/não-destrutivos e simulação numérica.',
        status: 'Status: Planejamento / Submissão',
    },
    {
        badge: 'IC • EM BREVE',
        icon: 'cpu',
        title: 'Manutenção Preditiva & Gêmeos Digitais',
        description: 'Integração de sensores de vibração, análise espectral e modelos de Inteligência Artificial aplicados a sistemas rotativos.',
        status: 'Status: Linha de Pesquisa',
    },
    {
        badge: 'EXTENSÃO • IFSP',
        icon: 'file-text',
        title: 'Artigos Técnicos & Relatórios de Competição',
        description: 'Repositório para relatórios técnicos SAE Brasil AeroDesign, artigos em congressos de engenharia mecânica e patentes.',
        status: 'Status: Em Documentação',
    },
];

export const ENGINEERING_CATEGORIES: EngineeringCategory[] = [
    {
        id: 1,
        title: 'Máquinas, Mecanismos e Elementos de Máquinas',
        shortTitle: 'Máquinas & Mecanismos',
        icon: 'cog',
        tools: 'Autodesk Inventor, SolidWorks, Dinâmica de Máquinas',
        projects: [
            { code: '1.1', name: 'Caixa de transmissão mecânica', desc: 'Dimensionamento de eixos, engrenagens cilíndricas, chavetas, rolamentos e carcaça para redução de rotação e amplificação de torque.', mediaType: 'cad', status: 'Planejado' },
            { code: '1.2', name: 'Elevador pantográfico', desc: 'Análise cinemática e estrutural de mecanismo tipo tesoura acionado por fuso de potência ou atuador hidráulico.', mediaType: 'sim', status: 'Planejado' },
            { code: '1.3', name: 'Mecanismo de quatro barras', desc: 'Síntese e simulação de trajetória, velocidade e aceleração angular utilizando equações de Grashof e análise vetorial.', mediaType: 'video', status: 'Planejado' },
            { code: '1.4', name: 'Calculadora de sistemas de engrenagens', desc: 'Ferramenta computacional para cálculo de módulo, relação de transmissão, distância entre centros e tensão de flexão (Lewis).', mediaType: 'app', status: 'Planejado' },
            { code: '1.5', name: 'Redutor planetário para impressão 3D', desc: 'Projeto compacto de trem epicicloidal otimizado com folgas funcionais para fabricação aditiva em polímeros de engenharia.', mediaType: '3d', status: 'Planejado' },
            { code: '1.6', name: 'Bomba centrífuga', desc: 'Dimensionamento do rotor, voluta, curvas características (altura manométrica x vazão) e verificação de NPSH.', mediaType: 'cfd', status: 'Planejado' },
            { code: '1.7', name: 'Redutor industrial completo', desc: 'Conjunto mecânico multiestágio com memorial de cálculo completo, seleção de lubrificantes e detalhamento para fabricação.', mediaType: 'cad', status: 'Planejado' },
        ],
    },
    {
        id: 2,
        title: 'Estruturas e Resistência dos Materiais',
        shortTitle: 'Estruturas & ResMat',
        icon: 'layers',
        tools: 'Ansys Mechanical, Inventor FEA, Mecânica dos Sólidos',
        projects: [
            { code: '2.1', name: 'Simulador de esforços mecânicos', desc: 'Cálculo interativo de tração, compressão, cisalhamento, torção e critérios de falha (Von Mises e Tresca).', mediaType: 'sim', status: 'Planejado' },
            { code: '2.2', name: 'Analisador de vigas', desc: 'Geração de diagramas de força cortante (DEC), momento fletor (DMF) e linha elástica para diferentes apoios e carregamentos.', mediaType: 'app', status: 'Planejado' },
            { code: '2.3', name: 'Projeto estrutural de uma asa de aeromodelo', desc: 'Dimensionamento de longarinas, nervuras e revestimento submetidos a cargas aerodinâmicas de voo (interface direta com Itaquaero).', mediaType: 'fea', status: 'Em Desenvolvimento' },
            { code: '2.4', name: 'Chassi tubular de veículo', desc: 'Análise de rigidez torcional, impactos frontais/laterais e distribuição de tensões em treliça espacial.', mediaType: 'fea', status: 'Planejado' },
            { code: '2.5', name: 'Otimização topológica de um suporte mecânico', desc: 'Redução de massa estrutural mantendo o fator de segurança através de algoritmos de distribuição ótima de material.', mediaType: 'fea', status: 'Planejado' },
            { code: '2.6', name: 'Análise de união parafusada', desc: 'Cálculo de pré-carga, rigidez da junta, cisalhamento excêntrico e seleção de classe de resistência de fixadores.', mediaType: 'cad', status: 'Planejado' },
        ],
    },
    {
        id: 3,
        title: 'Mecânica dos Fluidos e Aerodinâmica',
        shortTitle: 'Fluidos & Aerodinâmica',
        icon: 'wind',
        tools: 'Ansys Fluent, SimScale, XFLR5, Equações de Navier-Stokes',
        projects: [
            { code: '3.1', name: 'Simulador de aerodinâmica', desc: 'Avaliação de escoamento bidimensional e tridimensional, camada limite, coeficientes de sustentação (Cl) e arrasto (Cd).', mediaType: 'cfd', status: 'Planejado' },
            { code: '3.2', name: 'Análise aerodinâmica de automóvel', desc: 'Estudo CFD externo para redução de arrasto aerodinâmico, esteira turbulenta e otimização de downforce.', mediaType: 'cfd', status: 'Planejado' },
            { code: '3.3', name: 'Projeto de turbina eólica', desc: 'Dimensionamento aerodinâmico de pás utilizando teoria do elemento de pá (BEM) e análise de potência extraída.', mediaType: 'cad', status: 'Planejado' },
            { code: '3.4', name: 'Calculadora de hélices e aeromodelos', desc: 'Estimativa de empuxo estático/dinâmico, passo geométrico, eficiência propulsiva e seleção de conjunto motopropulsor.', mediaType: 'app', status: 'Em Desenvolvimento' },
        ],
    },
    {
        id: 4,
        title: 'Termodinâmica e Transferência de Calor',
        shortTitle: 'Termodinâmica & Calor',
        icon: 'flame',
        tools: 'Ansys Thermal, EES, Python Científico',
        projects: [
            { code: '4.1', name: 'Simulador de transferência de calor', desc: 'Modelagem numérica de condução, convecção natural/forçada e radiação térmica em regimes permanente e transiente.', mediaType: 'sim', status: 'Planejado' },
            { code: '4.2', name: 'Projeto de trocador de calor', desc: 'Dimensionamento térmico e perda de carga pelo método LMTD e efetividade-NUT (casco e tubos / placas).', mediaType: 'cad', status: 'Planejado' },
            { code: '4.3', name: 'Análise térmica de disco de freio', desc: 'Simulação transiente de geração de calor por atrito durante frenagens severas e dissipação por aletas de ventilação.', mediaType: 'fea', status: 'Planejado' },
            { code: '4.4', name: 'Simulador de motor a combustão', desc: 'Análise termodinâmica dos ciclos Otto e Diesel, eficiência térmica, pressão média efetiva e curvas de potência.', mediaType: 'sim', status: 'Planejado' },
        ],
    },
    {
        id: 5,
        title: 'Fabricação, Manufatura e Desenho Técnico',
        shortTitle: 'Manufatura & Desenho',
        icon: 'ruler',
        tools: 'AutoCAD, Autodesk Inventor, GD&T (ASME Y14.5), CNC / Laser',
        projects: [
            { code: '5.1', name: 'Desenvolvimento de peça usinada', desc: 'Planejamento de processo de torneamento e fresamento, parâmetros de corte, tolerâncias dimensionais e rugosidade.', mediaType: 'cad', status: 'Planejado' },
            { code: '5.2', name: 'Projeto de conjunto mecânico com desenhos técnicos', desc: 'Detalhamento completo em 2D com vistas ortogonais, cortes, lista de materiais (BOM) e tolerâncias geométricas (GD&T).', mediaType: 'cad', status: 'Planejado' },
            { code: '5.3', name: 'Redutor planetário para impressão 3D (DFAM)', desc: 'Adaptação de geometrias de engrenagens e suportes para manufatura aditiva sem necessidade de suportes internos.', mediaType: '3d', status: 'Planejado' },
        ],
    },
    {
        id: 6,
        title: 'Dinâmica Veicular',
        shortTitle: 'Dinâmica Veicular',
        icon: 'gauge',
        tools: 'MATLAB / Simulink, Python, Modelagem Multicorpos',
        projects: [
            { code: '6.1', name: 'Simulador de suspensão automotiva', desc: 'Modelagem de 1/4 de veículo (massa suspensa e não-suspensa) para análise de conforto e aderência em diferentes pisos.', mediaType: 'sim', status: 'Planejado' },
            { code: '6.2', name: 'Análise de geometria de suspensão', desc: 'Estudo cinemático de sistemas Double Wishbone e McPherson (câmber, cáster, convergência e centro de rolagem).', mediaType: 'video', status: 'Planejado' },
            { code: '6.3', name: 'Simulação de estabilidade veicular', desc: 'Análise de comportamento subesterçante e sobresterçante em curvas utilizando o modelo de bicicleta.', mediaType: 'sim', status: 'Planejado' },
            { code: '6.4', name: 'Análise de sistema de direção', desc: 'Dimensionamento da geometria de Ackermann, caixa de direção e esforços no volante.', mediaType: 'cad', status: 'Planejado' },
            { code: '6.5', name: 'Análise de sistema de frenagem', desc: 'Cálculo de transferência dinâmica de peso, distribuição de força de frenagem (bias) e distância de parada.', mediaType: 'app', status: 'Planejado' },
        ],
    },
    {
        id: 7,
        title: 'Robótica e Automação',
        shortTitle: 'Robótica & Automação',
        icon: 'bot',
        tools: 'ROS, Cinemática Direta/Inversa, ESP32, Servomotores',
        projects: [
            { code: '7.1', name: 'Projeto de braço robótico', desc: 'Modelagem mecânica 3D de manipulador articulado de múltiplos graus de liberdade (DOF) e cálculo de torque nas juntas.', mediaType: 'video', status: 'Planejado' },
            { code: '7.2', name: 'Simulação de mecanismos robóticos', desc: 'Implementação da representação de Denavit-Hartenberg (DH) para cinemática direta, inversa e espaço de trabalho.', mediaType: 'sim', status: 'Planejado' },
            { code: '7.3', name: 'Projeto de sistema de movimentação automatizado', desc: 'Dimensionamento de guias lineares, fusos de esferas, correias dentadas e motores de passo para automação industrial.', mediaType: 'cad', status: 'Planejado' },
            { code: '7.4', name: 'Desenvolvimento de atuadores mecânicos', desc: 'Projeto de atuadores lineares eletromecânicos compactos com controle de posição e fim de curso.', mediaType: '3d', status: 'Planejado' },
        ],
    },
    {
        id: 8,
        title: 'Vibrações Mecânicas',
        shortTitle: 'Vibrações Mecânicas',
        icon: 'activity',
        tools: 'Ansys Modal, FFT / Análise Espectral, Python SciPy',
        projects: [
            { code: '8.1', name: 'Análise modal de estruturas', desc: 'Determinação computacional de frequências naturais e modos de vibrar para prevenção de falhas estruturais.', mediaType: 'fea', status: 'Planejado' },
            { code: '8.2', name: 'Análise de vibração de motores', desc: 'Estudo de desbalanceamento rotativo, isolamento de vibrações e dimensionamento de coxins elastoméricos.', mediaType: 'sim', status: 'Planejado' },
            { code: '8.3', name: 'Estudo de frequências naturais e ressonância', desc: 'Modelagem de sistemas com 1 e múltiplos graus de liberdade amortecidos e forçados, gerando curvas de transmissibilidade.', mediaType: 'video', status: 'Planejado' },
            { code: '8.4', name: 'Análise de vibração em eixos e rolamentos', desc: 'Cálculo de velocidade crítica de eixos rotativos (Rayleigh-Ritz) e identificação de frequências de defeito em rolamentos.', mediaType: 'app', status: 'Planejado' },
        ],
    },
    {
        id: 9,
        title: 'Fadiga e Falhas Mecânicas',
        shortTitle: 'Fadiga & Falhas',
        icon: 'shield-alert',
        tools: 'Critérios de Goodman/Gerber, Mecânica da Fratura, FEA',
        projects: [
            { code: '9.1', name: 'Análise de fadiga de eixos', desc: 'Dimensionamento à vida infinita e finita utilizando fatores de Marin e diagramas de Goodman modificado.', mediaType: 'fea', status: 'Planejado' },
            { code: '9.2', name: 'Estudo de vida útil de rolamentos', desc: 'Cálculo de carga dinâmica equivalente e confiabilidade estatística (vida L10 e L10h) conforme norma ISO 281.', mediaType: 'app', status: 'Planejado' },
            { code: '9.3', name: 'Análise de concentração de tensões', desc: 'Avaliação de fatores geométricos (Kt) e de sensibilidade ao entalhe (Kf) em rasgos de chaveta, furos e filetes.', mediaType: 'fea', status: 'Planejado' },
            { code: '9.4', name: 'Simulação de propagação de trincas', desc: 'Aplicação da Mecânica da Fratura Linear Elástica (LEFM) e Lei de Paris para estimativa de ciclos até a fratura.', mediaType: 'sim', status: 'Planejado' },
            { code: '9.5', name: 'Análise de falhas em componentes mecânicos', desc: 'Metodologia estruturada (FMEA e árvore de falhas) para diagnóstico de fratura dúctil, frágil, desgaste e corrosão.', mediaType: 'cad', status: 'Planejado' },
        ],
    },
    {
        id: 10,
        title: 'Manufatura Aditiva',
        shortTitle: 'Manufatura Aditiva',
        icon: 'box',
        tools: 'FDM / SLA, Cura / PrusaSlicer, Materiais Poliméricos',
        projects: [
            { code: '10.1', name: 'Desenvolvimento de peças para impressão 3D', desc: 'Modelagem considerando anisotropia de camadas, contração térmica e tolerâncias de montagem.', mediaType: '3d', status: 'Planejado' },
            { code: '10.2', name: 'Otimização de componentes para manufatura aditiva', desc: 'Ajuste de densidade de preenchimento (infill), orientação de impressão e número de perímetros para máxima resistência.', mediaType: '3d', status: 'Planejado' },
            { code: '10.3', name: 'Projeto de mecanismos impressos em 3D', desc: 'Desenvolvimento de juntas articuladas (print-in-place) e mecanismos flexíveis (compliant mechanisms).', mediaType: 'video', status: 'Planejado' },
            { code: '10.4', name: 'Comparação de resistência entre materiais impressos', desc: 'Estudo comparativo de propriedades mecânicas e térmicas entre PLA, PETG, ABS, ASA e Nylon reforçado.', mediaType: 'fea', status: 'Planejado' },
            { code: '10.5', name: 'Desenvolvimento de estruturas leves', desc: 'Aplicação de estruturas treliçadas internas (lattice) para redução de peso em componentes aeroespaciais e robóticos.', mediaType: '3d', status: 'Planejado' },
        ],
    },
    {
        id: 11,
        title: 'Eficiência Energética',
        shortTitle: 'Eficiência Energética',
        icon: 'zap',
        tools: 'Balanço Energético, ISO 50001, Análise Exergética',
        projects: [
            { code: '11.1', name: 'Analisador de eficiência energética', desc: 'Ferramenta para diagnóstico de perdas mecânicas, térmicas e elétricas em plantas e equipamentos.', mediaType: 'app', status: 'Planejado' },
            { code: '11.2', name: 'Análise de consumo de motores elétricos', desc: 'Avaliação de curvas de rendimento, fator de carga e viabilidade de substituição por motores de alto rendimento (IR3/IR4).', mediaType: 'sim', status: 'Planejado' },
            { code: '11.3', name: 'Estudo de recuperação de energia térmica', desc: 'Aproveitamento de calor residual de gases de exaustão e processos industriais através de regeneradores.', mediaType: 'sim', status: 'Planejado' },
            { code: '11.4', name: 'Otimização de sistemas de transmissão', desc: 'Redução de perdas por atrito em engrenamentos, correias e mancais para aumento do rendimento global.', mediaType: 'cad', status: 'Planejado' },
            { code: '11.5', name: 'Comparação de eficiência entre sistemas mecânicos', desc: 'Estudo comparativo entre acionamentos hidráulicos, pneumáticos e eletromecânicos.', mediaType: 'app', status: 'Planejado' },
        ],
    },
    {
        id: 12,
        title: 'Automação, IoT e Monitoramento',
        shortTitle: 'IoT & Monitoramento',
        icon: 'radio',
        tools: 'ESP32, Raspberry Pi, MQTT, InfluxDB / Grafana',
        projects: [
            { code: '12.1', name: 'Plataforma de monitoramento de máquinas', desc: 'Dashboard em tempo real para acompanhamento de variáveis operacionais de equipamentos industriais.', mediaType: 'app', status: 'Planejado' },
            { code: '12.2', name: 'Sistema de manutenção preditiva', desc: 'Monitoramento contínuo baseado em condição (CBM) com alertas automáticos antes da ocorrência de falhas.', mediaType: 'sim', status: 'Planejado' },
            { code: '12.3', name: 'Gêmeo digital de um motor', desc: 'Integração entre modelo físico simulado e dados reais de sensores para acompanhamento do estado operacional.', mediaType: 'video', status: 'Planejado' },
            { code: '12.4', name: 'Monitoramento de temperatura e vibração', desc: 'Aquisição de dados via acelerômetros MEMS e termopares conectados a microcontroladores ESP32.', mediaType: 'iot', status: 'Planejado' },
            { code: '12.5', name: 'Sistema de telemetria para equipamentos mecânicos', desc: 'Transmissão sem fio de parâmetros críticos em campo (aplicável a veículos e aeronaves RC como no Itaquaero).', mediaType: 'iot', status: 'Em Desenvolvimento' },
        ],
    },
    {
        id: 13,
        title: 'Inteligência Artificial Aplicada à Engenharia',
        shortTitle: 'IA na Engenharia',
        icon: 'sparkles',
        tools: 'Python, Scikit-Learn, PyTorch, Redes Neurais',
        projects: [
            { code: '13.1', name: 'Assistente de engenharia mecânica com IA', desc: 'Sistema inteligente para consulta rápida de normas técnicas, seleção de materiais e auxílio em cálculos preliminares.', mediaType: 'app', status: 'Planejado' },
            { code: '13.2', name: 'Otimizador de estruturas', desc: 'Uso de algoritmos genéticos e aprendizado de máquina para busca de geometrias leves e resistentes.', mediaType: 'fea', status: 'Planejado' },
            { code: '13.3', name: 'Analisador inteligente de eficiência energética', desc: 'Modelos preditivos para identificar anomalias de consumo e sugerir pontos ótimos de operação.', mediaType: 'app', status: 'Planejado' },
            { code: '13.4', name: 'Sistema de diagnóstico de falhas mecânicas', desc: 'Classificação automática de defeitos em rolamentos e engrenagens a partir de assinaturas de vibração.', mediaType: 'sim', status: 'Planejado' },
            { code: '13.5', name: 'Sistema de previsão de vida útil de componentes', desc: 'Estimativa de Vida Útil Remanescente (RUL - Remaining Useful Life) utilizando regressão e séries temporais.', mediaType: 'app', status: 'Planejado' },
        ],
    },
];
