export interface StudyModule {
  id: string;
  title: string;
  description: string;
  firstPage: number;
  lastPage: number;
}

export const studyModules: StudyModule[] = [
  {
    id: "portuguese",
    title: "Língua Portuguesa",
    description: "Interpretação, gramática, sintaxe e redação oficial.",
    firstPage: 1,
    lastPage: 4,
  },
  {
    id: "logical",
    title: "Raciocínio Lógico",
    description: "Conjuntos, proposições, sequências, combinatória e probabilidade.",
    firstPage: 5,
    lastPage: 6,
  },
  {
    id: "municipal",
    title: "Conhecimentos Gerais de Contagem",
    description: "História, geografia, cidadania, cultura e atualidades municipais.",
    firstPage: 7,
    lastPage: 7,
  },
  {
    id: "audit",
    title: "Auditoria e Controle Interno",
    description: "Auditoria governamental, COSO, amostragem e métodos de avaliação.",
    firstPage: 8,
    lastPage: 9,
  },
  {
    id: "public-administration",
    title: "Administração Pública",
    description: "Estado, políticas públicas, governança e participação social.",
    firstPage: 10,
    lastPage: 10,
  },
  {
    id: "it-governance",
    title: "Governança de Tecnologia da Informação",
    description: "Governança de TI, COBIT, ITIL, indicadores e contratos.",
    firstPage: 10,
    lastPage: 11,
  },
  {
    id: "it-audit",
    title: "Auditoria de Tecnologia da Informação",
    description: "Riscos, evidências, testes, CAATs e relatórios de auditoria.",
    firstPage: 12,
    lastPage: 12,
  },
  {
    id: "risk",
    title: "Gestão de Riscos",
    description: "COSO ERM, ISO 31000, controles e continuidade.",
    firstPage: 13,
    lastPage: 13,
  },
  {
    id: "security",
    title: "Segurança da Informação",
    description: "Controles, identidade, redes, criptografia e resposta a incidentes.",
    firstPage: 14,
    lastPage: 15,
  },
  {
    id: "privacy",
    title: "Privacidade e Proteção de Dados",
    description: "LGPD, bases legais, direitos dos titulares e governança.",
    firstPage: 16,
    lastPage: 16,
  },
  {
    id: "software",
    title: "Desenvolvimento de Sistemas",
    description: "Engenharia de software, arquitetura, APIs, DevSecOps e testes.",
    firstPage: 17,
    lastPage: 17,
  },
  {
    id: "database",
    title: "Banco de Dados",
    description: "Modelagem relacional e NoSQL, SQL, integridade e auditoria.",
    firstPage: 17,
    lastPage: 17,
  },
  {
    id: "infrastructure",
    title: "Infraestrutura e Redes",
    description: "Sistemas operacionais, redes, nuvem, virtualização e serviços.",
    firstPage: 18,
    lastPage: 18,
  },
  {
    id: "data",
    title: "Ciência e Análise de Dados",
    description: "BI, ETL, data warehouse, mineração e análise aplicada à auditoria.",
    firstPage: 19,
    lastPage: 19,
  },
  {
    id: "legislation",
    title: "Contratações, Legislação e Normas",
    description: "Contratações públicas de TI, legislação digital e normas técnicas.",
    firstPage: 20,
    lastPage: 22,
  },
];

export const sourceDocuments = [
  {
    title: "Conteúdo programático oficial",
    description: "Programa de nível superior e especialização, com o conteúdo do cargo 508.",
    href: "/materials/official-syllabus.pdf",
    label: "Abrir programa oficial",
  },
  {
    title: "Plano de estudos",
    description: "Cronograma de nove semanas e orientações de revisão.",
    href: "/materials/study-plan.pdf",
    label: "Abrir plano",
  },
  {
    title: "Anexo III - Quadro de Provas (Retificação nº 03)",
    description: "Distribuição oficial de questões, pesos e pontuação por cargo.",
    href: "/materials/annex-iii.pdf",
    label: "Abrir Anexo III",
  },
  {
    title: "Edital consolidado",
    description: "Texto principal do Edital 01/2026, consolidado até a Retificação nº 03; Anexo III fornecido separadamente.",
    href: "/materials/notice.pdf",
    label: "Abrir edital",
  },
  {
    title: "Apostila dos simulados",
    description: "Documento original com questões, gabaritos e espelhos discursivos.",
    href: "/materials/mock-exams-source.pdf",
    label: "Abrir apostila",
  },
];
