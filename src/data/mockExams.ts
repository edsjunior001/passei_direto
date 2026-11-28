import type { MockExam } from "./types";

export const mockExams = [
  {
    "id": "sim-01",
    "title": "AUDITORIA GOVERNAMENTAL, COSO I E SEGURANÇA",
    "questions": [
      {
        "id": "sim-01-q01",
        "number": 1,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "No período \"Embora os sistemas municipais tenham sido modernizados, persistem vulnerabilidades nos controles de acesso\", a oração subordinada introduzida por Embora exprime circunstância de",
        "options": {
          "A": "Causa.",
          "B": "Concessão.",
          "C": "Consequência.",
          "D": "Conformidade."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q02",
        "number": 2,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a concordância verbal está em conformidade com a norma-padrão",
        "options": {
          "A": "Haviam diversas inconsistências nos registros contábeis auditados.",
          "B": "Fazem seis meses que o plano diretor de TI foi aprovado.",
          "C": "Analisaram-se detalhadamente todos os contratos vigentes.",
          "D": "Precisam- se de especialistas em segurança cibernética na controladoria."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-01-q03",
        "number": 3,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"O relatório técnico a que nos referimos comprova a conformidade do processo\", o emprego da preposição antes do pronome relativo justifica-se pela regência do verbo",
        "options": {
          "A": "Comprovar.",
          "B": "Referir-se.",
          "C": "Ser.",
          "D": "Relatar."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q04",
        "number": 4,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a frase em que o sinal indicativo da crase está empregado INCORRETAMENTE",
        "options": {
          "A": "O parecer foi encaminhado à Controladoria-Geral do Município.",
          "B": "À medida que os testes avançavam, surgiam novas evidências.",
          "C": "Os auditores submeteram o plano à apreciação da diretoria.",
          "D": "O acesso ao sistema ficará restrito à partir da próxima segunda-feira. --- PAGE 2 ---"
        },
        "correctAnswer": "D"
      },
      {
        "id": "sim-01-q05",
        "number": 5,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Na palavra \"interoperabilidade\", identificam-se os processos de formação por",
        "options": {
          "A": "Derivação prefixal e sufixal.",
          "B": "Derivação parassintética.",
          "C": "Composição por aglutinação.",
          "D": "Derivação regressiva."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-01-q06",
        "number": 6,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Transpondo para a voz passiva analítica a oração \"A equipe de auditoria identificará as falhas críticas\", obtém-se",
        "options": {
          "A": "As falhas críticas foram identificadas pela equipe de auditoria.",
          "B": "As falhas críticas serão identificadas pela equipe de auditoria.",
          "C": "Identificar-se-ão as falhas críticas pela equipe de auditoria.",
          "D": "As falhas críticas seriam identificadas pela equipe de auditoria."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q07",
        "number": 7,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que todas as palavras são acentuadas pela mesma regra gramatical",
        "options": {
          "A": "Auditoria, relatório, técnico, público.",
          "B": "Código, íntegro, análise, lógico.",
          "C": "Órgão, vírus, caráter, também.",
          "D": "Saúde, país, juiz, saída."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q08",
        "number": 8,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"Não se deve omitir informações relevantes durante a inspeção\", a colocação do pronome oblíquo antes do verbo (próclise) ocorre devido à presença de",
        "options": {
          "A": "Advérbio de modo.",
          "B": "Palavra de sentido negativo.",
          "C": "Conjunção subordinativa.",
          "D": "Pronome indefinido."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q09",
        "number": 9,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a pontuação está plenamente correta",
        "options": {
          "A": "Os servidores da controladoria, elaboraram o relatório final ontem.",
          "B": "Durante a auditoria operacional, a equipe avaliou a eficiência dos serviços.",
          "C": "O sistema financeiro, que é integrado ao banco de dados falhou pela manhã.",
          "D": "A transparência, e o controle social fortalecem a gestão pública."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q10",
        "number": 10,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "No trecho \"O gestor afirmou que entregaria os logs no dia seguinte\", verifica-se o emprego do discurso",
        "options": {
          "A": "Direto.",
          "B": "Indireto.",
          "C": "Indireto livre.",
          "D": "Metalinguístico. Bloco II — Raciocínio Lógico (Questões 11 a 15)"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q11",
        "number": 11,
        "subject": "logical",
        "weight": 2,
        "prompt": "Três rotinas automáticas de monitoramento rodam em intervalos fixos de 12, 18 e 30 minutos. Se todas iniciaram juntas às 08h00, voltarão a iniciar simultaneamente às",
        "options": {
          "A": "09h30.",
          "B": "10h00.",
          "C": "11h00.",
          "D": "14h00."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-01-q12",
        "number": 12,
        "subject": "logical",
        "weight": 2,
        "prompt": "A negação lógica da proposição \"Todo auditor interno conhece auditoria de sistemas e domina a LGPD\" é",
        "options": {
          "A": "Nenhum auditor interno conhece auditoria de sistemas ou domina a LGPD.",
          "B": "Algum auditor interno não conhece auditoria de sistemas ou não domina a LGPD.",
          "C": "Todo auditor interno não conhece auditoria de sistemas e não domina a LGPD.",
          "D": "Algum auditor interno não conhece auditoria de sistemas e não domina a LGPD."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q13",
        "number": 13,
        "subject": "logical",
        "weight": 2,
        "prompt": "Em uma seleção com 60 candidatos, 35 possuem pós-graduação, 28 possuem certificação em TI e 10 não possuem nenhum dos dois títulos. Quantos candidatos possuem ambos os títulos",
        "options": {
          "A": "7.",
          "B": "13.",
          "C": "15.",
          "D": "23."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q14",
        "number": 14,
        "subject": "logical",
        "weight": 2,
        "prompt": "De quantas maneiras distintas pode-se formar uma comissão de 3 auditores escolhendo-se dentre 8 profissionais disponíveis",
        "options": {
          "A": "24.",
          "B": "56.",
          "C": "336.",
          "D": "512."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q15",
        "number": 15,
        "subject": "logical",
        "weight": 2,
        "prompt": "Uma tarefa de análise de vulnerabilidades é realizada por 5 analistas em 12 dias, trabalhando 6 horas por dia. Quantos dias serão necessários para que 6 analistas concluam a mesma tarefa trabalhando 8 horas por dia",
        "options": {
          "A": "6,5 dias.",
          "B": "7,5 dias.",
          "C": "8,0 dias.",
          "D": "9,0 dias. --- PAGE 3 --- Bloco III — Conhecimentos Gerais do Município (Questões 16 a 25)"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q16",
        "number": 16,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A origem histórica do núcleo urbano de Contagem está diretamente ligada no século XVIII à instalação de",
        "options": {
          "A": "Um posto de registro e fiscalização da Coroa Portuguesa para cobrança de impostos sobre mercadorias e gado.",
          "B": "Uma missão jesuítica voltada à catequese indígena nas margens do Rio das Velhas.",
          "C": "Uma ferrovia construída por engenheiros ingleses para escoamento de minério de ferro.",
          "D": "Uma colônia agrícola imperial destinada ao cultivo exclusivo de café."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-01-q17",
        "number": 17,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A emancipação político-administrativa definitiva do Município de Contagem ocorreu no ano de",
        "options": {
          "A": "1911.",
          "B": "1938.",
          "C": "1948.",
          "D": "1953."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-01-q18",
        "number": 18,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Sobre o perfil econômico e territorial de Contagem/MG, assinale a alternativa correta",
        "options": {
          "A": "Situa-se no Vale do Aço e depende exclusivamente da siderurgia pesada.",
          "B": "Integra a Região Metropolitana de Belo Horizonte e destaca-se como importante polo industrial, logístico e comercial do Estado.",
          "C": "Não possui limites territoriais com Belo Horizonte, fazendo divisa apenas com Betim e Nova Lima.",
          "D": "É o município menos populoso da Região Metropolitana de Belo Horizonte."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q19",
        "number": 19,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Importante reserva hídrica localizada na divisa entre Contagem e Betim, relevante para o abastecimento metropolitano e sujeita a proteção ambiental, é a Lagoa",
        "options": {
          "A": "Pampulha.",
          "B": "Vargem das Flores.",
          "C": "Santa.",
          "D": "Ingleses."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q20",
        "number": 20,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O marco histórico da industrialização planejada de Contagem na década de 1940 foi a criação da",
        "options": {
          "A": "Cidade Industrial Juventino Dias.",
          "B": "Zona Franca Metropolitana.",
          "C": "Refinaria Gabriel Passos.",
          "D": "Cidade Administrativa Presidente Tancredo Neves."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-01-q21",
        "number": 21,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Sobre a organização político-administrativa do Município, o Poder Legislativo local é exercido pela",
        "options": {
          "A": "Assembleia Legislativa.",
          "B": "Câmara Municipal, composta por Vereadores eleitos pelo sistema proporcional.",
          "C": "Prefeitura Municipal.",
          "D": "Controladoria-Geral do Município."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q22",
        "number": 22,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Constituem símbolos oficiais do Município de Contagem, expressões de sua identidade cívica e histórica",
        "options": {
          "A": "Apenas a bandeira e o selo fiscal.",
          "B": "A Bandeira, o Brasão de Armas e o Hino Municipal.",
          "C": "O hino estadual e o brasão da República.",
          "D": "Apenas o monumento histórico da Igreja Matriz de São Gonçalo."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q23",
        "number": 23,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O patrimônio histórico-cultural de Contagem preserva bens tombados representativos de sua formação colonial e operária, destacando-se",
        "options": {
          "A": "A Casa da Cultura Nair Mendes Moreira (Museu Histórico) e a Comunidade dos Arturos.",
          "B": "O Conjunto Arquitetônico da Pampulha e o Museu de Artes e Ofícios.",
          "C": "O Palácio da Liberdade e o Museu Inimá de Paula.",
          "D": "A Casa de Guimarães Rosa e o Museu Regional de São João del-Rei."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-01-q24",
        "number": 24,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No âmbito da gestão urbana, sustentabilidade e cidadania municipal, o instrumento básico da política de desenvolvimento e expansão urbana aprovado por lei municipal é o",
        "options": {
          "A": "Código Tributário Nacional.",
          "B": "Plano Diretor Municipal.",
          "C": "Regimento Interno do Tribunal de Contas.",
          "D": "Estatuto da Criança e do Adolescente. --- PAGE 4 ---"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q25",
        "number": 25,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Sobre as inovações tecnológicas e a modernização administrativa nos municípios metropolitanos, o uso de georreferenciamento urbano permite principalmente",
        "options": {
          "A": "Substituir integralmente as licitações públicas por compras diretas sem contrato.",
          "B": "Mapear imóveis, infraestrutura urbana, áreas de risco ambiental e aprimorar o cadastro técnico multifinalitário.",
          "C": "Eliminar a necessidade de auditoria interna nos sistemas tributários.",
          "D": "Revogar as normas federais de proteção de dados pessoais. Bloco IV — Conhecimentos Específicos (Questões 26 a 45)"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q26",
        "number": 26,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na auditoria governamental, a avaliação sistemática que examina os 3 Es da gestão pública (economicidade, eficiência e eficácia), além da efetividade dos programas de governo, denomina-se auditoria",
        "options": {
          "A": "Contábil.",
          "B": "Operacional (ou de desempenho).",
          "C": "De regularidade formal.",
          "D": "De corte patrimonial."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q27",
        "number": 27,
        "subject": "specific",
        "weight": 3,
        "prompt": "Quando o auditor aplica procedimentos destinados a obter segurança razoável de que os controles internos estabelecidos pela administração estão funcionando conforme planejado, realiza testes",
        "options": {
          "A": "Substantivos de detalhes.",
          "B": "De observância (ou de aderência).",
          "C": "De revisão analítica financeira.",
          "D": "Periciais contábeis."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q28",
        "number": 28,
        "subject": "specific",
        "weight": 3,
        "prompt": "Segundo o framework COSO I, qual componente constitui a base para todos os demais componentes do controle interno, abrangendo integridade, valores éticos e estrutura organizacional",
        "options": {
          "A": "Atividades de monitoramento.",
          "B": "Ambiente de controle.",
          "C": "Informação e comunicação.",
          "D": "Avaliação de riscos."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q29",
        "number": 29,
        "subject": "specific",
        "weight": 3,
        "prompt": "No modelo das Três Linhas do IIA aplicado à governança no setor público, a Auditoria Interna situa-se na",
        "options": {
          "A": "Primeira linha, executando controles operacionais diários.",
          "B": "Segunda linha, definindo políticas de conformidade da gestão.",
          "C": "Terceira linha, fornecendo avaliação e assessoria independentes e objetivas.",
          "D": "Quarta linha, exercendo o julgamento externo das contas anuais."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-01-q30",
        "number": 30,
        "subject": "specific",
        "weight": 3,
        "prompt": "Sobre os papéis de trabalho elaborados durante uma auditoria de TI, assinale a afirmativa correta",
        "options": {
          "A": "Pertencem ao gestor da unidade auditada, que pode descartá-los após 1 ano.",
          "B": "São de propriedade exclusiva do órgão/entidade de auditoria, devendo sustentar as conclusões do relatório e ter acesso controlado.",
          "C": "Dispensam revisão supervisora quando elaborados por meio de ferramentas eletrônicas.",
          "D": "Devem ser publicados integralmente em portal aberto antes da conclusão da fiscalização."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q31",
        "number": 31,
        "subject": "specific",
        "weight": 3,
        "prompt": "No COBIT 2019, os processos responsáveis por Avaliar, Dirigir e Monitorar a governança corporativa de I&T pertencem ao domínio",
        "options": {
          "A": "APO.",
          "B": "BAI.",
          "C": "EDM.",
          "D": "DSS."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-01-q32",
        "number": 32,
        "subject": "specific",
        "weight": 3,
        "prompt": "De acordo com a norma ABNT NBR ISO/IEC 38500, são princípios da boa governança corporativa de TI, EXCETO",
        "options": {
          "A": "Responsabilidade.",
          "B": "Estratégia.",
          "C": "Aquisição.",
          "D": "Centralização operacional absoluta."
        },
        "correctAnswer": "D"
      },
      {
        "id": "sim-01-q33",
        "number": 33,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em gestão de contratos de TI, o documento que estabelece métricas objetivas de disponibilidade, tempo de resposta e qualidade dos serviços prestados pelo fornecedor denomina-se",
        "options": {
          "A": "Estudo Técnico Preliminar (ETP).",
          "B": "Acordo de Nível de Serviço (SLA).",
          "C": "Matriz SWOT.",
          "D": "Termo de Recebimento Definitivo. --- PAGE 5 ---"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q34",
        "number": 34,
        "subject": "specific",
        "weight": 3,
        "prompt": "O uso de consultas SQL ou softwares especializados para analisar 100% das transações de uma base de dados em busca de anomalias denomina-se",
        "options": {
          "A": "Amostragem não estatística por julgamento.",
          "B": "Técnicas de Auditoria Assistidas por Computador (CAATs).",
          "C": "Circularização externa.",
          "D": "Observação física direta."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q35",
        "number": 35,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a ISO 31000, o risco que permanece após a implementação das medidas de tratamento e controles internos pela administração é o risco",
        "options": {
          "A": "Inerente.",
          "B": "Residual.",
          "C": "De detecção.",
          "D": "De amostragem."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q36",
        "number": 36,
        "subject": "specific",
        "weight": 3,
        "prompt": "O princípio da Segurança da Informação que assegura que o autor de uma transação digital não possa negar posteriormente sua autoria é a",
        "options": {
          "A": "Confidencialidade.",
          "B": "Disponibilidade.",
          "C": "Irretratabilidade (não repúdio).",
          "D": "Integridade."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-01-q37",
        "number": 37,
        "subject": "specific",
        "weight": 3,
        "prompt": "Diferentemente do IDS, o IPS (Sistema de Prevenção de Intrusão) caracteriza-se por",
        "options": {
          "A": "Operar exclusivamente fora da linha de tráfego (out-of-band) apenas gerando logs.",
          "B": "Atuar em linha (in-line), sendo capaz de bloquear ativamente pacotes ou conexões maliciosas em tempo real.",
          "C": "Substituir completamente a criptografia de banco de dados.",
          "D": "Funcionar apenas em redes sem fio domésticas."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q38",
        "number": 38,
        "subject": "specific",
        "weight": 3,
        "prompt": "Nos termos da Lei nº 13.709/2018 (LGPD), a pessoa natural ou jurídica, de direito público ou privado, que realiza o tratamento de dados pessoais em nome do controlador denomina-se",
        "options": {
          "A": "Titular.",
          "B": "Operador.",
          "C": "Encarregado.",
          "D": "Autoridade Nacional."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q39",
        "number": 39,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na modelagem de banco de dados relacional, uma tabela está na Terceira Forma Normal (3FN) quando está na 2FN e",
        "options": {
          "A": "Não possui atributos multivalorados.",
          "B": "Não possui dependência funcional parcial.",
          "C": "Não possui dependência funcional transitiva entre atributos não chave.",
          "D": "Utiliza exclusivamente chaves compostas."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-01-q40",
        "number": 40,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em redes de computadores TCP/IP, o protocolo responsável por traduzir nomes de domínio legíveis em endereços IP é o",
        "options": {
          "A": "DHCP.",
          "B": "DNS.",
          "C": "SNMP.",
          "D": "ICMP."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q41",
        "number": 41,
        "subject": "specific",
        "weight": 3,
        "prompt": "No modelo de computação em nuvem em que o provedor gerencia infraestrutura, sistema operacional e ambiente de execução, cabendo ao órgão público gerenciar apenas suas aplicações e dados, tem-se",
        "options": {
          "A": "IaaS.",
          "B": "PaaS.",
          "C": "SaaS.",
          "D": "DaaS."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q42",
        "number": 42,
        "subject": "specific",
        "weight": 3,
        "prompt": "Um repositório centralizado de dados estruturados, integrado, não volátil e variante no tempo, projetado para suporte à decisão gerencial via ferramentas de BI, denomina-se",
        "options": {
          "A": "Data Lake bruto.",
          "B": "Data Warehouse.",
          "C": "Banco transacional OLTP.",
          "D": "Cache em memória."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q43",
        "number": 43,
        "subject": "specific",
        "weight": 3,
        "prompt": "Segundo a Lei nº 14.133/2021, o documento constitutivo da primeira etapa do planejamento de uma contratação de TI que evidencia o problema a ser resolvido e a melhor solução sob os aspectos técnico e econômico é o",
        "options": {
          "A": "Termo Aditivo.",
          "B": "Estudo Técnico Preliminar (ETP).",
          "C": "Edital de Pregão.",
          "D": "Termo de Encerramento."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q44",
        "number": 44,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme o Art. 74, § 1º da Constituição Federal de 1988, os responsáveis pelo controle interno, ao tomarem conhecimento de qualquer irregularidade ou ilegalidade, dela darão ciência ao Tribunal de Contas competente, sob pena de",
        "options": {
          "A": "Advertência verbal.",
          "B": "Responsabilidade solidária.",
          "C": "Suspensão temporária de 5 dias.",
          "D": "Multa administrativa simples. --- PAGE 6 ---"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-01-q45",
        "number": 45,
        "subject": "specific",
        "weight": 3,
        "prompt": "De acordo com o Marco Civil da Internet (Lei nº 12.965/2014), o provedor de conexão à internet deve manter os registros de conexão, sob sigilo e em ambiente controlado, pelo prazo de",
        "options": {
          "A": "6 meses.",
          "B": "1 ano.",
          "C": "2 anos.",
          "D": "5 anos."
        },
        "correctAnswer": "B"
      }
    ],
    "discursive": [
      {
        "id": "sim-01-d1",
        "prompt": "Diferencie testes de observância e testes substantivos na auditoria de sistemas informatizados, exemplificando como cada um é aplicado na verificação de controles de acesso.",
        "answerKey": "Os testes de observância avaliam se os controles internos estão operando efetivamente conforme a política instituída, como verificar se o fluxo de aprovação de perfis de acesso exige dupla autorização antes da concessão. Já os testes substantivos buscam evidências diretas sobre a exatidão e validade dos dados e registros gerados pelo sistema, como extrair a tabela de usuários ativos do banco de dados e cruzá-la com a folha do RH para identificar contas órfãs ou privilégios indevidos. Ambos se complementam para assegurar a confiabilidade dos sistemas."
      },
      {
        "id": "sim-01-d2",
        "prompt": "Explique os cinco componentes do controle interno segundo o framework COSO I e sua relação com a mitigação de riscos na Administração Pública.",
        "answerKey": "O framework COSO I estrutura o controle interno em cinco componentes inter-relacionados: ambiente de controle, avaliação de riscos, atividades de controle, informação e comunicação, e atividades de monitoramento. O ambiente de controle estabelece a integridade ética; a avaliação de riscos identifica ameaças aos objetivos institucionais; as atividades de controle implementam políticas preventivas e detectivas; a informação e comunicação asseguram o fluxo de dados confiáveis; e o monitoramento avalia continuamente a eficácia do sistema, mitigando falhas operacionais e fraudes na gestão pública."
      }
    ]
  },
  {
    "id": "sim-02",
    "title": "CONTROLES INTERNOS, COBIT 2019 E PRIVACIDADE (LGPD)",
    "questions": [
      {
        "id": "sim-02-q01",
        "number": 1,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Na frase \"A auditoria interna visa à melhoria contínua dos processos administrativos\", o emprego da crase é obrigatório porque o verbo visar está empregado no sentido de",
        "options": {
          "A": "Mirar alvo físico.",
          "B": "Pôr visto ou assinatura.",
          "C": "Almejar, ter por objetivo.",
          "D": "Fiscalizar documentos."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-02-q02",
        "number": 2,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que o uso do pronome relativo cujo respeita rigorosamente a norma-padrão",
        "options": {
          "A": "O servidor cujo o acesso foi bloqueado recorreu da decisão.",
          "B": "A empresa cujos contratos foram auditados apresentou defesa.",
          "C": "O sistema cuja a falha interrompeu o serviço já foi restaurado.",
          "D": "O relatório cujo teor discordamos foi revisado. --- PAGE 7 ---"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q03",
        "number": 3,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"Se o gestor mantivesse os backups atualizados, os dados não se perderiam\", a forma verbal destacada está conjugada no",
        "options": {
          "A": "Pretérito perfeito do indicativo.",
          "B": "Pretérito imperfeito do subjuntivo.",
          "C": "Futuro do subjuntivo.",
          "D": "Pretérito mais-que-perfeito do indicativo."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q04",
        "number": 4,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que todas as palavras estão grafadas corretamente segundo a ortografia oficial",
        "options": {
          "A": "Exceção, privilégio, análise, paralisação.",
          "B": "Excessão, previlégio, análize, paralização.",
          "C": "Exceção, previlégio, análise, paralização.",
          "D": "Excessão, privilégio, análize, paralisação."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-02-q05",
        "number": 5,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Na oração \"Os auditores, que são servidores efetivos, possuem independência funcional\", a oração destacada classifica-se como subordinada",
        "options": {
          "A": "Adjetiva restritiva.",
          "B": "Adjetiva explicativa.",
          "C": "Substantiva apositiva.",
          "D": "Adverbial causal."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q06",
        "number": 6,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Substituindo os complementos verbais por pronomes oblíquos em \"Entregaram o parecer ao controlador\", obtém-se corretamente",
        "options": {
          "A": "Entregaram-no ao controlador.",
          "B": "Entregaram-lhe o parecer.",
          "C": "Entregaram-lho.",
          "D": "Todas as alternativas anteriores estão corretas."
        },
        "correctAnswer": "D"
      },
      {
        "id": "sim-02-q07",
        "number": 7,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a frase em que a concordância nominal está INCORRETA",
        "options": {
          "A": "Seguem anexas ao processo as cópias dos contratos.",
          "B": "É proibida a entrada de pessoas não autorizadas no datacenter.",
          "C": "Os relatórios estavam meio confusos na primeira versão.",
          "D": "Enviamos inclusos a planilha e o parecer técnico."
        },
        "correctAnswer": "D"
      },
      {
        "id": "sim-02-q08",
        "number": 8,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"O firewall bloqueou o ataque; contudo, os registros exigem investigação\", a conjunção destacada estabelece relação de",
        "options": {
          "A": "Explicação.",
          "B": "Conclusão.",
          "C": "Oposição/adversidade.",
          "D": "Alternância."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-02-q09",
        "number": 9,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "A palavra \"descentralização\" é formada pelo processo de derivação",
        "options": {
          "A": "Parassintética.",
          "B": "Prefixal e sufixal.",
          "C": "Imprópria.",
          "D": "Regressiva."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q10",
        "number": 10,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que há emprego de sentido conotativo",
        "options": {
          "A": "O servidor de banco de dados possui 64 GB de memória RAM.",
          "B": "A falta de controle interno abriu uma janela de oportunidades para fraudes.",
          "C": "O protocolo HTTPS utiliza criptografia TLS.",
          "D": "O edital prevê prova objetiva e discursiva. Bloco II — Raciocínio Lógico (Questões 11 a 15)"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q11",
        "number": 11,
        "subject": "logical",
        "weight": 2,
        "prompt": "A proposição composta \"Se há segregação de funções, então reduz-se o risco de fraude\" é logicamente equivalente a",
        "options": {
          "A": "Se não há segregação de funções, então não se reduz o risco de fraude.",
          "B": "Se não se reduz o risco de fraude, então não há segregação de funções.",
          "C": "Há segregação de funções e não se reduz o risco de fraude.",
          "D": "Não há segregação de funções e reduz-se o risco de fraude."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q12",
        "number": 12,
        "subject": "logical",
        "weight": 2,
        "prompt": "Em um setor, a razão entre o número de analistas de infraestrutura e de sistemas é 3/5. Sabendo que o total de profissionais do setor é 40, quantos são os analistas de sistemas",
        "options": {
          "A": "15.",
          "B": "20.",
          "C": "25.",
          "D": "30."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-02-q13",
        "number": 13,
        "subject": "logical",
        "weight": 2,
        "prompt": "Um contrato de software no valor de R$ 80.000,00 sofreu um reajuste de 15% e, posteriormente, um desconto de 10% sobre o novo valor. O preço final do contrato passou a ser",
        "options": {
          "A": "R$ 82.800,00.",
          "B": "R$ 84.000,00.",
          "C": "R$ 82.000,00.",
          "D": "R$ 81.200,00. --- PAGE 8 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-02-q14",
        "number": 14,
        "subject": "logical",
        "weight": 2,
        "prompt": "Lançando-se simultaneamente duas moedas honestas, a probabilidade de obter exatamente uma cara e uma coroa é",
        "options": {
          "A": "25%.",
          "B": "50%.",
          "C": "75%.",
          "D": "100%."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q15",
        "number": 15,
        "subject": "logical",
        "weight": 2,
        "prompt": "Observe a sequência numérica: 3, 7, 15, 31, 63, ... O próximo número da sequência é",
        "options": {
          "A": "95.",
          "B": "125.",
          "C": "127.",
          "D": "129. Bloco III — Conhecimentos Gerais do Município (Questões 16 a 25)"
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-02-q16",
        "number": 16,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Antes de sua emancipação definitiva em 1948, o território de Contagem chegou a ser reincorporado administrativamente na década de 1930 ao município vizinho de",
        "options": {
          "A": "Sabará.",
          "B": "Betim.",
          "C": "Nova Lima.",
          "D": "Pedro Leopoldo."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q17",
        "number": 17,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O território do Município de Contagem está inserido na bacia hidrográfica do Rio",
        "options": {
          "A": "Doce.",
          "B": "São Francisco (sub-bacia do Rio Paraopeba e Rio das Velhas).",
          "C": "Jequitinhonha.",
          "D": "Grande."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q18",
        "number": 18,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A manifestação cultural afro-brasileira de Contagem, reconhecida nacionalmente como patrimônio imaterial e símbolo de resistência histórica e religiosa do Reinado/Congado, é a Comunidade dos",
        "options": {
          "A": "Quilombolas do Vale.",
          "B": "Arturos.",
          "C": "Tropeiros da Serra.",
          "D": "Bandeirantes de Sabará."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q19",
        "number": 19,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Importante eixo rodoviário federal que corta o Município de Contagem, conectando-o à capital Belo Horizonte e ao eixo Rio de Janeiro–Brasília, é a rodovia",
        "options": {
          "A": "BR-040 (e entroncamento com BR-381 / Anel Rodoviário).",
          "B": "BR-101.",
          "C": "BR-116.",
          "D": "BR-262 exclusivamente."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-02-q20",
        "number": 20,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No âmbito da organização administrativa territorial de Contagem para descentralização dos serviços públicos, o município divide-se em",
        "options": {
          "A": "Estados federados.",
          "B": "Administrações Regionais (como Sede, Eldorado, Industrial, Petrolândia, Nacional, Ressaca, Riacho e Vargem das Flores).",
          "C": "Subprefeituras distritais autônomas com poder legislativo próprio.",
          "D": "Regiões militares estaduais."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q21",
        "number": 21,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Sobre o papel dos Conselhos Municipais na gestão pública democrática de Contagem, é correto afirmar que são instâncias",
        "options": {
          "A": "De participação social paritária ou representativa que atuam na formulação, acompanhamento e controle social de políticas públicas setoriais.",
          "B": "Judiciais responsáveis pelo julgamento criminal de servidores.",
          "C": "Privadas sem vínculo com a administração pública municipal.",
          "D": "Exclusivas para aprovação de leis orçamentárias em substituição à Câmara Municipal."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-02-q22",
        "number": 22,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A economia de Contagem caracteriza-se pela forte presença dos setores secundário e terciário, destacando-se como grande centro atacadista e de abastecimento alimentar metropolitano o complexo",
        "options": {
          "A": "CeasaMinas (Central de Abastecimento de Minas Gerais).",
          "B": "Porto Seco do Triângulo.",
          "C": "Polo Petroquímico Sul.",
          "D": "Mercado Central da Capital."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-02-q23",
        "number": 23,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Em relação à proteção ambiental no Município, os parques ecológicos municipais (como o Parque Municipal Gentil Diniz e o Parque Ecológico do Eldorado) cumprem a função precípua de",
        "options": {
          "A": "Permitir a exploração minerária a céu aberto no perímetro urbano.",
          "B": "Preservar remanescentes de mata nativa, nascentes, biodiversidade e oferecer espaços de lazer e educação ambiental à população.",
          "C": "Servir como aterro sanitário para resíduos industriais pesados.",
          "D": "Substituir as áreas de preservação permanente federais. --- PAGE 9 ---"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q24",
        "number": 24,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O exercício pleno da cidadania municipal inclui o direito de acesso às informações públicas e à transparência fiscal, materializados institucionalmente por meio de",
        "options": {
          "A": "Portais da Transparência, Ouvidoria Municipal e Serviço de Informação ao Cidadão (e-SIC).",
          "B": "Sigilo absoluto de todos os contratos e folhas de pagamento municipais.",
          "C": "Cobrança de taxa elevada para qualquer consulta de cidadão às leis locais.",
          "D": "Restrição de acesso às audiências públicas apenas a servidores comissionados."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-02-q25",
        "number": 25,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Sobre os aspectos demográficos e urbanos de Contagem no contexto da Região Metropolitana de Belo Horizonte, trata-se de um município",
        "options": {
          "A": "Predominantemente rural, com menos de 50 mil habitantes.",
          "B": "Altamente urbanizado e conurbado com Belo Horizonte, figurando entre os mais populosos de Minas Gerais.",
          "C": "Isolado geograficamente sem transporte público integrado à capital.",
          "D": "Com economia baseada exclusivamente na pesca artesanal. Bloco IV — Conhecimentos Específicos (Questões 26 a 45)"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q26",
        "number": 26,
        "subject": "specific",
        "weight": 3,
        "prompt": "O procedimento de auditoria que consiste na avaliação de informações financeiras e operacionais por meio do estudo de relações plausíveis entre dados financeiros e não financeiros denomina-se",
        "options": {
          "A": "Inspeção física.",
          "B": "Revisão analítica (procedimentos analíticos).",
          "C": "Circularização positiva.",
          "D": "Observação de processo."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q27",
        "number": 27,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na amostragem estatística aplicada à auditoria, o risco de o auditor concluir, com base na amostra, que os controles internos são mais eficazes do que realmente são (falsa aceitação de controle) denomina- se risco de",
        "options": {
          "A": "Subavaliação de confiabilidade.",
          "B": "Superavaliação de confiabilidade (risco beta em controles), afetando a eficácia da auditoria.",
          "C": "Rejeição incorreta, afetando apenas o custo do teste.",
          "D": "Não amostragem por erro aritmético."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q28",
        "number": 28,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em estatística descritiva aplicada a relatórios de auditoria, a medida de dispersão relativa obtida pela razão entre o desvio-padrão e a média aritmética é o",
        "options": {
          "A": "Coeficiente de variação.",
          "B": "Intervalo interquartil.",
          "C": "Erro padrão absoluto.",
          "D": "Índice de mediana."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-02-q29",
        "number": 29,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na Administração Pública brasileira, a reforma gerencial iniciada na década de 1990 buscou superar a rigidez do modelo burocrático weberiano enfatizando",
        "options": {
          "A": "O controle prévio minucioso de meios e procedimentos formais acima dos resultados.",
          "B": "A orientação para resultados, eficiência, descentralização e controle a posteriori por indicadores de desempenho.",
          "C": "O retorno ao patrimonialismo e à livre nomeação sem concurso público.",
          "D": "A extinção dos órgãos de controle interno e externo."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q30",
        "number": 30,
        "subject": "specific",
        "weight": 3,
        "prompt": "Sobre o ciclo de políticas públicas, os agentes estatais que atuam diretamente na ponta da prestação dos serviços públicos (como fiscais, professores e atendentes) e exercem margem de discricionariedade na execução prática das normas são denominados",
        "options": {
          "A": "Formuladores legislativos.",
          "B": "Burocratas de nível de rua (street-level bureaucrats).",
          "C": "Auditores externos.",
          "D": "Agentes políticos eletivos."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q31",
        "number": 31,
        "subject": "specific",
        "weight": 3,
        "prompt": "O instrumento tático-operacional de planejamento de TI, obrigatório nos órgãos públicos, que estabelece metas, ações, prioridades e recursos de tecnologia da informação alinhados à estratégia institucional é o",
        "options": {
          "A": "Plano Diretor de Tecnologia da Informação (PDTI).",
          "B": "Plano Plurianual de Obras (PPO).",
          "C": "Relatório Resumido da Execução Orçamentária (RREO).",
          "D": "Termo de Ajustamento de Conduta (TAC). --- PAGE 10 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-02-q32",
        "number": 32,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na ITIL 4, as quatro dimensões do gerenciamento de serviços que devem ser consideradas de forma equilibrada para garantir valor são",
        "options": {
          "A": "Hardware, Software, Rede e Banco de Dados.",
          "B": "Organizações e Pessoas; Informação e Tecnologia; Parceiros e Fornecedores; Fluxos de Valor e Processos.",
          "C": "Planejar, Fazer, Verificar e Agir.",
          "D": "Estratégia, Desenho, Transição e Operação."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q33",
        "number": 33,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em auditoria de desenvolvimento de sistemas, a manutenção de ambientes separados para Desenvolvimento, Homologação e Produção visa primordialmente assegurar",
        "options": {
          "A": "Aumento do consumo de licenças de software.",
          "B": "Segregação de funções e prevenção contra alterações não testadas ou não autorizadas em produção.",
          "C": "Acesso irrestrito dos programadores aos dados reais dos cidadãos.",
          "D": "Eliminação da necessidade de controle de versões."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q34",
        "number": 34,
        "subject": "specific",
        "weight": 3,
        "prompt": "No COSO ERM, quando uma organização opta por contratar um seguro cibernético ou terceirizar uma atividade de risco sob cláusulas contratuais de indenização, aplica a resposta ao risco denominada",
        "options": {
          "A": "Evitação.",
          "B": "Compartilhamento (ou transferência).",
          "C": "Aceitação passiva.",
          "D": "Redução interna exclusiva."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q35",
        "number": 35,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na Infraestrutura de Chaves Públicas Brasileira (ICP-Brasil), a entidade responsável por emitir, renovar e revogar certificados digitais dos usuários finais mediante validação presencial ou por videoconferência nas Autoridades de Registro (AR) é a",
        "options": {
          "A": "Autoridade Certificadora (AC).",
          "B": "Autoridade Nacional de Proteção de Dados (ANPD).",
          "C": "Controladoria-Geral da União (CGU).",
          "D": "Comissão de Valores Mobiliários (CVM)."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-02-q36",
        "number": 36,
        "subject": "specific",
        "weight": 3,
        "prompt": "O processo técnico de endurecimento de sistemas operacionais e servidores mediante desativação de serviços desnecessários, fechamento de portas inativas e aplicação de configurações restritivas denomina-se",
        "options": {
          "A": "Phishing.",
          "B": "Hardening.",
          "C": "Spoofing.",
          "D": "Overclocking."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q37",
        "number": 37,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a Lei nº 13.709/2018 (LGPD), a técnica pela qual um dado perde a possibilidade de associação, direta ou indireta, a um indivíduo, considerando os meios técnicos razoáveis e disponíveis no momento do tratamento, denomina-se",
        "options": {
          "A": "Pseudonimização reversível.",
          "B": "Anonimização.",
          "C": "Portabilidade cadastral.",
          "D": "Compartilhamento irrestrito."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q38",
        "number": 38,
        "subject": "specific",
        "weight": 3,
        "prompt": "Ainda segundo a LGPD (Art. 38), o documento que contém a descrição dos processos de tratamento de dados pessoais que podem gerar riscos às liberdades civis e aos direitos fundamentais, bem como medidas e salvaguardas de mitigação, é o",
        "options": {
          "A": "Plano Diretor Urbano (PDU).",
          "B": "Relatório de Impacto à Proteção de Dados Pessoais (RIPD).",
          "C": "Estudo de Impacto Ambiental (EIA).",
          "D": "Relatório de Gestão Fiscal (RGF)."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q39",
        "number": 39,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em Arquitetura de Software, o estilo arquitetural que organiza uma aplicação como um conjunto de pequenos serviços autônomos, implantáveis de forma independente, que se comunicam via APIs leves (como REST) e possuem bases de dados desacopladas denomina-se",
        "options": {
          "A": "Arquitetura monolítica acoplada.",
          "B": "Arquitetura de microsserviços.",
          "C": "Arquitetura cliente-servidor de dois níveis rígidos.",
          "D": "Arquitetura mainframe centralizada."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q40",
        "number": 40,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em bancos de dados relacionais, as quatro propriedades fundamentais que garantem a confiabilidade das transações (ACID) são",
        "options": {
          "A": "Autenticidade, Confidencialidade, Integridade e Disponibilidade.",
          "B": "Atomicidade, Consistência, Isolamento e Durabilidade.",
          "C": "Acesso, Controle, Indexação e Distribuição.",
          "D": "Análise, Consulta, Inserção e Deleção. --- PAGE 11 ---"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q41",
        "number": 41,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em redes locais (LAN), o recurso lógico que permite segmentar uma mesma infraestrutura física de switches em múltiplas redes isoladas, restringindo domínios de broadcast e elevando a segurança, é a",
        "options": {
          "A": "VPN site-to-site.",
          "B": "VLAN (Virtual Local Area Network — IEEE 802.1Q).",
          "C": "NAT estático.",
          "D": "DNS reverso."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q42",
        "number": 42,
        "subject": "specific",
        "weight": 3,
        "prompt": "Diferentemente do Data Warehouse, o Data Lake caracteriza-se por",
        "options": {
          "A": "Armazenar apenas dados relacionais previamente estruturados e agregados.",
          "B": "Armazenar grandes volumes de dados brutos em formatos estruturados, semiestruturados e não estruturados, aplicando esquema na leitura (schema-on- read).",
          "C": "Substituir os sistemas de backup em fita.",
          "D": "Eliminar a necessidade de governança e catalogação de dados."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q43",
        "number": 43,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na gestão de serviços de TI (ITIL / ISO 20000), o repositório utilizado para armazenar registros dos Itens de Configuração (ICs) e seus relacionamentos ao longo do ciclo de vida denomina-se",
        "options": {
          "A": "CMDB (Banco de Dados de Gerenciamento de Configuração).",
          "B": "ERP financeiro.",
          "C": "Firewall de borda.",
          "D": "Repositório Git público."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-02-q44",
        "number": 44,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a Lei de Acesso à Informação (Lei nº 12.527/2011), o prazo máximo de restrição de acesso à informação classificada no grau secreta é de",
        "options": {
          "A": "5 anos.",
          "B": "15 anos.",
          "C": "25 anos.",
          "D": "100 anos."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-02-q45",
        "number": 45,
        "subject": "specific",
        "weight": 3,
        "prompt": "De acordo com a Lei nº 9.609/1998, a proteção aos direitos relativos à propriedade intelectual de programa de computador é conferida pelo regime de direito autoral pelo prazo de",
        "options": {
          "A": "20 anos contados do depósito da patente.",
          "B": "50 anos contados a partir de 1º de janeiro do ano subsequente ao da sua publicação ou, na ausência desta, da sua criação.",
          "C": "70 anos após a morte do desenvolvedor.",
          "D": "10 anos renováveis por igual período."
        },
        "correctAnswer": "B"
      }
    ],
    "discursive": [
      {
        "id": "sim-02-d1",
        "prompt": "Explique a diferença entre Governança e Gestão de TI segundo o COBIT 2019 e aponte o papel da auditoria interna nesse contexto."
      },
      {
        "id": "sim-02-d2",
        "prompt": "Distinga anonimização e pseudonimização nos termos da Lei nº 13.709/2018 (LGPD), indicando os efeitos jurídicos de cada técnica sobre a aplicação da lei. Apostila de 10 Simulados Completos — Cargo 508: Auditor de Controle Interno – Tecnologia da Informação Page 11 of 56 --- PAGE 12 ---"
      }
    ]
  },
  {
    "id": "sim-03",
    "title": "AUDITORIA DE SISTEMAS, DESENVOLVIMENTO SEGURO E CONTRATAÇÕES (LEI 14.133)",
    "questions": [
      {
        "id": "sim-03-q01",
        "number": 1,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"O auditor lhe entregou a notificação preliminar ontem\", o pronome destacado exerce a função sintática de",
        "options": {
          "A": "Objeto direto.",
          "B": "Objeto indireto.",
          "C": "Sujeito simples.",
          "D": "Predicativo do sujeito."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q02",
        "number": 2,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a crase é facultativa",
        "options": {
          "A": "O sistema foi submetido à auditoria externa.",
          "B": "Entregamos o relatório à diretora da controladoria.",
          "C": "Os técnicos dirigiram-se à sala de servidores.",
          "D": "A reunião começará às nove horas."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q03",
        "number": 3,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "No período \"Como não havia registros de logs, a investigação foi inconclusiva\", a conjunção Como introduz uma oração subordinada adverbial",
        "options": {
          "A": "Comparativa.",
          "B": "Conformativa.",
          "C": "Causal.",
          "D": "Condicional."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-03-q04",
        "number": 4,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que o verbo está corretamente flexionado no futuro do subjuntivo",
        "options": {
          "A": "Quando a equipe propor novas regras, avaliaremos o impacto.",
          "B": "Se o controlador intervir no processo, haverá atraso.",
          "C": "Quando a comissão mantiver o parecer, encerraremos o ciclo.",
          "D": "Se o sistema deter as invasões, estará homologado. --- PAGE 13 ---"
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-03-q05",
        "number": 5,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "A palavra \"aguardente\" é formada pelo processo de",
        "options": {
          "A": "Composição por justaposição.",
          "B": "Composição por aglutinação.",
          "C": "Derivação parassintética.",
          "D": "Derivação prefixal."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q06",
        "number": 6,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a concordância verbal está INCORRETA",
        "options": {
          "A": "Mais de um servidor participou da elaboração do PDTI.",
          "B": "A maioria dos contratos auditados apresentaram conformidade.",
          "C": "Fazem parte da comissão três auditores e dois analistas.",
          "D": "Houveram muitas falhas na migração do banco de dados."
        },
        "correctAnswer": "D"
      },
      {
        "id": "sim-03-q07",
        "number": 7,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"O parecer técnico, documento indispensável ao processo, foi anexado aos autos\", o trecho destacado classifica-se sintaticamente como",
        "options": {
          "A": "Vocativo.",
          "B": "Aposto explicativo.",
          "C": "Predicativo do objeto.",
          "D": "Adjunto adnominal."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q08",
        "number": 8,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que todas as palavras são paroxítonas acentuadas",
        "options": {
          "A": "Vírus, caráter, álbum, fácil.",
          "B": "Público, lógico, técnico, método.",
          "C": "Café, cipó, também, porém.",
          "D": "Saúde, baú, país, raízes."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-03-q09",
        "number": 9,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "No trecho \"Não sabemos por que o servidor foi reiniciado sem autorização\", o emprego de por que separado e sem acento justifica-se por equivaler a",
        "options": {
          "A": "Pois / uma vez que.",
          "B": "O motivo pelo qual.",
          "C": "Substantivo (o motivo).",
          "D": "Final de frase interrogativa."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q10",
        "number": 10,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que há ênclise obrigatória segundo a norma culta",
        "options": {
          "A": "Nunca entregam-se relatórios sem revisão.",
          "B": "Protocolou-se o recurso dentro do prazo legal.",
          "C": "Talvez analise-se o contrato amanhã.",
          "D": "Quem responsabiliza-se pela segurança? Bloco II — Raciocínio Lógico (Questões 11 a 15)"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q11",
        "number": 11,
        "subject": "logical",
        "weight": 2,
        "prompt": "A negação lógica de \"O servidor está ativo ou o backup foi concluído\" é",
        "options": {
          "A": "O servidor não está ativo ou o backup não foi concluído.",
          "B": "O servidor não está ativo e o backup não foi concluído.",
          "C": "Se o servidor não está ativo, então o backup não foi concluído.",
          "D": "O servidor está inativo e o backup foi concluído."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q12",
        "number": 12,
        "subject": "logical",
        "weight": 2,
        "prompt": "Em uma auditoria, as notas atribuídas a 4 controles foram 6,0; 7,5; 8,5 e 10,0, com pesos respectivos 1, 2, 2 e 3. A média aritmética ponderada dessas avaliações é",
        "options": {
          "A": "8,0.",
          "B": "8,5.",
          "C": "8,75.",
          "D": "9,0."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q13",
        "number": 13,
        "subject": "logical",
        "weight": 2,
        "prompt": "Quantos anagramas distintos podem ser formados com as letras da palavra DADOS",
        "options": {
          "A": "120.",
          "B": "60.",
          "C": "30.",
          "D": "20."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q14",
        "number": 14,
        "subject": "logical",
        "weight": 2,
        "prompt": "Considere as premissas: P1: Todo auditor é servidor público. P2: João é auditor. Logo, conclui-se validamente que",
        "options": {
          "A": "Todo servidor público é auditor.",
          "B": "João é servidor público.",
          "C": "Nenhum servidor público é João.",
          "D": "João não é servidor público."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q15",
        "number": 15,
        "subject": "logical",
        "weight": 2,
        "prompt": "Uma urna contém 4 relatórios conformes e 6 não conformes. Retirando-se um relatório ao acaso, a probabilidade de ele ser não conforme é de",
        "options": {
          "A": "40%.",
          "B": "50%.",
          "C": "60%.",
          "D": "75%. --- PAGE 14 --- Bloco III — Conhecimentos Gerais do Município (Questões 16 a 25)"
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-03-q16",
        "number": 16,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O nome histórico \"Contagem\" deriva diretamente da expressão \"Contagem das Abóboras\", que designava no período colonial",
        "options": {
          "A": "Um posto fiscal de registro onde se contavam cabeças de gado e cargas tributadas pela Coroa.",
          "B": "Uma fazenda modelo produtora de hortaliças para exportação.",
          "C": "Um quilombo fortificado na Serra do Curral.",
          "D": "Uma vila fundada por imigrantes italianos no século XIX."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-03-q17",
        "number": 17,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O Município de Contagem faz divisa territorial direta com os seguintes municípios, EXCETO",
        "options": {
          "A": "Belo Horizonte.",
          "B": "Betim.",
          "C": "Ribeirão das Neves.",
          "D": "Ouro Preto."
        },
        "correctAnswer": "D"
      },
      {
        "id": "sim-03-q18",
        "number": 18,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Na estrutura do Poder Executivo Municipal, o órgão central responsável pelas atividades de auditoria interna, correição, ouvidoria, transparência e prevenção à corrupção é a",
        "options": {
          "A": "Procuradoria-Geral do Município.",
          "B": "Controladoria-Geral do Município.",
          "C": "Secretaria Municipal de Obras.",
          "D": "Câmara de Vereadores."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q19",
        "number": 19,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No campo da educação pública e tecnológica, Contagem sedia importantes unidades de ensino técnico e superior, destacando-se o campus do",
        "options": {
          "A": "CEFET-MG (Centro Federal de Educação Tecnológica de Minas Gerais).",
          "B": "ITA (Instituto Tecnológico de Aeronáutica).",
          "C": "IME (Instituto Militar de Engenharia).",
          "D": "UNB (Universidade de Brasília)."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-03-q20",
        "number": 20,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Sobre o saneamento básico e recursos hídricos em Contagem, a preservação das sub-bacias dos ribeirões Arrudas e Betim é estratégica porque esses cursos d'água deságuam, respectivamente, nas bacias dos rios",
        "options": {
          "A": "Das Velhas e Paraopeba.",
          "B": "Doce e Mucuri.",
          "C": "Grande e Paranaíba.",
          "D": "Jequitinhonha e Pardo."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-03-q21",
        "number": 21,
        "subject": "municipal",
        "weight": 1,
        "prompt": "As conferências municipais (de Saúde, Assistência Social, Meio Ambiente, Cultura, entre outras) constituem instrumentos de cidadania porque",
        "options": {
          "A": "Permitem que sociedade civil e governo debatam e proponham diretrizes para as políticas públicas locais.",
          "B": "Substituem o processo eleitoral municipal.",
          "C": "Têm competência para revogar leis federais.",
          "D": "São restritas a servidores ocupantes de cargos em comissão."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-03-q22",
        "number": 22,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O transporte público estrutural de média/alta capacidade que conecta diretamente a região do Eldorado em Contagem ao centro de Belo Horizonte é o",
        "options": {
          "A": "Metrô de superfície (Trem Metropolitano da RMBH).",
          "B": "VLT portuário.",
          "C": "Teleférico metropolitano.",
          "D": "Transporte hidroviário."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-03-q23",
        "number": 23,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Em relação aos indicadores sociais e estatísticos municipais, o Índice de Desenvolvimento Humano Municipal (IDHM) avalia três dimensões fundamentais do desenvolvimento humano",
        "options": {
          "A": "Longevidade (saúde), educação e renda.",
          "B": "Exportação industrial, frota de veículos e arrecadação de IPTU.",
          "C": "Extensão territorial, altitude e pluviosidade.",
          "D": "Número de secretarias, servidores e contratos."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-03-q24",
        "number": 24,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A Lei Orgânica do Município equivale, no âmbito local, à \"Constituição Municipal\", devendo ser votada e aprovada pela Câmara Municipal em",
        "options": {
          "A": "Turno único por maioria simples.",
          "B": "Dois turnos, com interstício mínimo de dez dias, e aprovada por dois terços dos membros da Câmara.",
          "C": "Decreto exclusivo do Prefeito Municipal.",
          "D": "Referendo estadual obrigatório. --- PAGE 15 ---"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q25",
        "number": 25,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O fortalecimento da cultura local em Contagem apoia-se em políticas de fomento e espaços culturais públicos, como o Centro Cultural Prefeito Francisco Firmo de Mattos Filho, que atua na",
        "options": {
          "A": "Promoção de exposições, biblioteca, memória histórica e oficinas artísticas abertas à comunidade.",
          "B": "Fiscalização tributária de grandes indústrias.",
          "C": "Gestão exclusiva do trânsito rodoviário federal.",
          "D": "Emissão de certificados digitais ICP-Brasil. Bloco IV — Conhecimentos Específicos (Questões 26 a 45)"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q26",
        "number": 26,
        "subject": "specific",
        "weight": 3,
        "prompt": "O procedimento de auditoria que consiste na obtenção de declaração formal e independente de terceiros externos à entidade auditada para validar saldos ou informações denomina-se",
        "options": {
          "A": "Indagação interna.",
          "B": "Confirmação externa (circularização).",
          "C": "Cálculo aritmético.",
          "D": "Revisão de código."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q27",
        "number": 27,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na amostragem estatística, o método em que a população é dividida em subgrupos homogêneos antes da seleção aleatória em cada grupo denomina-se amostragem",
        "options": {
          "A": "Por julgamento.",
          "B": "Estratificada.",
          "C": "Por conveniência.",
          "D": "Acidental."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q28",
        "number": 28,
        "subject": "specific",
        "weight": 3,
        "prompt": "Sobre a coordenação executiva na Administração Pública, a articulação entre União, Estados e Municípios para execução descentralizada de políticas públicas caracteriza a dimensão",
        "options": {
          "A": "Intragovernamental.",
          "B": "Intergovernamental.",
          "C": "Governo-sociedade.",
          "D": "Privada-mercantil."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q29",
        "number": 29,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na gestão de portfólio, programas e projetos de TI, um conjunto de projetos relacionados gerenciados de forma coordenada para obter benefícios não disponíveis se gerenciados individualmente define um",
        "options": {
          "A": "Processo operacional contínuo.",
          "B": "Programa.",
          "C": "Incidente de TI.",
          "D": "Acordo de nível operacional."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q30",
        "number": 30,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na auditoria de computação em nuvem, o modelo que delimita quais controles de segurança são responsabilidade do provedor e quais competem ao órgão contratante denomina-se",
        "options": {
          "A": "Matriz de Responsabilidade Compartilhada.",
          "B": "Acordo de Confidencialidade Unilateral.",
          "C": "Plano de Cargos e Salários.",
          "D": "Diagrama de Sequência UML."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-03-q31",
        "number": 31,
        "subject": "specific",
        "weight": 3,
        "prompt": "Segundo a ISO 31000, o processo de avaliação de riscos (risk assessment) é composto pelas seguintes três etapas sequenciais",
        "options": {
          "A": "Tratamento, monitoramento e comunicação.",
          "B": "Identificação de riscos, análise de riscos e avaliação de riscos.",
          "C": "Evitação, mitigação e aceitação.",
          "D": "Planejamento, execução e auditoria."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q32",
        "number": 32,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na assinatura digital utilizando criptografia assimétrica, para garantir autenticidade e integridade, o remetente cifra o resumo criptográfico (hash) do documento utilizando sua própria",
        "options": {
          "A": "Chave pública.",
          "B": "Chave privada.",
          "C": "Chave simétrica compartilhada.",
          "D": "Senha de administrador de rede."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q33",
        "number": 33,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em gestão de continuidade de negócios (PCN / DRP), a perda máxima aceitável de dados medida em intervalo de tempo após um incidente denomina-se",
        "options": {
          "A": "RTO (Recovery Time Objective).",
          "B": "RPO (Recovery Point Objective).",
          "C": "MTBF.",
          "D": "SLA."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q34",
        "number": 34,
        "subject": "specific",
        "weight": 3,
        "prompt": "O tipo de backup que copia apenas os arquivos criados ou modificados desde o último backup Completo (Full), sem limpar o atributo de arquivamento, permitindo restauração com apenas dois conjuntos de mídia, é o backup",
        "options": {
          "A": "Incremental.",
          "B": "Diferencial.",
          "C": "Espelhado.",
          "D": "Sintético. --- PAGE 16 ---"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q35",
        "number": 35,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a LGPD (Art. 6º), o princípio que limita o tratamento de dados pessoais ao mínimo necessário para a realização de suas finalidades, com abrangência dos dados pertinentes, proporcionais e não excessivos, é o princípio da",
        "options": {
          "A": "Adequação.",
          "B": "Necessidade.",
          "C": "Livre acesso.",
          "D": "Não discriminação."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q36",
        "number": 36,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na Engenharia de Software, a prática DevSecOps caracteriza-se por",
        "options": {
          "A": "Realizar testes de segurança apenas após o sistema entrar em produção.",
          "B": "Integrar controles e testes automatizados de segurança em todas as etapas do ciclo de desenvolvimento e entrega contínua (CI/CD).",
          "C": "Terceirizar a segurança para o usuário final.",
          "D": "Eliminar a revisão de código-fonte."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q37",
        "number": 37,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em APIs REST, o método HTTP semanticamente indicado para atualizar integralmente um recurso existente de forma idempotente é o",
        "options": {
          "A": "POST.",
          "B": "PUT.",
          "C": "PATCH.",
          "D": "GET."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q38",
        "number": 38,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na linguagem SQL, o comando utilizado para revogar privilégios de acesso anteriormente concedidos a um usuário de banco de dados pertence à sublinguagem DCL e denomina-se",
        "options": {
          "A": "DROP.",
          "B": "REVOKE.",
          "C": "ROLLBACK.",
          "D": "DELETE."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q39",
        "number": 39,
        "subject": "specific",
        "weight": 3,
        "prompt": "Diferentemente das máquinas virtuais tradicionais, os contêineres (como Docker) oferecem menor sobrecarga de recursos porque",
        "options": {
          "A": "Emulam hardware completo com BIOS virtual própria.",
          "B": "Compartilham o kernel do sistema operacional hospedeiro, isolando processos e dependências em espaço de usuário.",
          "C": "Não utilizam rede nem armazenamento.",
          "D": "Dispensam qualquer controle de segurança ou atualização de imagens."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q40",
        "number": 40,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na arquitetura TCP/IP, o protocolo da camada de transporte que estabelece conexão prévia (three-way handshake) e garante entrega ordenada e confiável dos segmentos é o",
        "options": {
          "A": "UDP.",
          "B": "TCP.",
          "C": "IP.",
          "D": "ARP."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q41",
        "number": 41,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em Business Intelligence (BI), o processo responsável por extrair dados de sistemas transacionais heterogêneos, limpá-los/padronizá-los e carregá-los no Data Warehouse denomina-se",
        "options": {
          "A": "OLTP.",
          "B": "ETL (Extract, Transform, Load).",
          "C": "RAID.",
          "D": "DHCP."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q42",
        "number": 42,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na gestão de mudanças em TI, alterações que precisam ser implementadas imediatamente para corrigir um incidente crítico de alta prioridade ou falha de segurança grave classificam-se como mudanças",
        "options": {
          "A": "Padrão (pré-aprovadas).",
          "B": "Emergenciais.",
          "C": "Normais de baixo risco.",
          "D": "Documentais."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q43",
        "number": 43,
        "subject": "specific",
        "weight": 3,
        "prompt": "Segundo a Lei nº 14.133/2021, na fiscalização de contratos administrativos de TI, compete ao Fiscal Técnico do contrato",
        "options": {
          "A": "Assinar o edital de licitação e homologar o certame.",
          "B": "Avaliar a execução do objeto nos moldes contratados, aferindo qualidade, quantidade, prazos e níveis de serviço (SLA).",
          "C": "Julgar recursos administrativos contra penalidades aplicadas pelo Prefeito.",
          "D": "Realizar exclusivamente a liquidação contábil sem verificar a entrega técnica."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-03-q44",
        "number": 44,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a Lei do Governo Digital (Lei nº 14.129/2021), a assinatura eletrônica que utiliza certificado digital emitido no âmbito da ICP-Brasil é classificada como assinatura eletrônica",
        "options": {
          "A": "Simples.",
          "B": "Avançada.",
          "C": "Qualificada.",
          "D": "Informal. --- PAGE 17 ---"
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-03-q45",
        "number": 45,
        "subject": "specific",
        "weight": 3,
        "prompt": "No Código Penal Brasileiro (Art. 154-A), invadir dispositivo informático de uso alheio, conectado ou não à rede de computadores, com o fim de obter, adulterar ou destruir dados ou informações sem autorização expressa ou tácita do usuário do dispositivo, ou de instalar vulnerabilidades para obter vantagem ilícita, configura o crime de",
        "options": {
          "A": "Peculato culposo.",
          "B": "Invasão de dispositivo informático.",
          "C": "Prevaricação administrativa.",
          "D": "Concussão digital."
        },
        "correctAnswer": "B"
      }
    ],
    "discursive": [
      {
        "id": "sim-03-d1",
        "prompt": "Explique a finalidade das Técnicas de Auditoria Assistidas por Computador (CAATs) e cite dois exemplos concretos de cruzamentos de dados úteis em uma controladoria municipal.",
        "answerKey": "As Técnicas de Auditoria Assistidas por Computador (CAATs) consistem no uso de ferramentas automatizadas e scripts analíticos para examinar integralmente grandes volumes de dados eletrônicos, elevando a precisão e a cobertura dos testes de auditoria. Em uma controladoria municipal, destacam-se dois exemplos: o cruzamento entre a base de servidores ativos e o quadro societário de empresas contratadas para detectar conflitos de interesse, e a verificação de pagamentos duplicados ou fracionamento indevido de despesas por meio da análise de notas fiscais e empenhos."
      },
      {
        "id": "sim-03-d2",
        "prompt": "Discorra sobre o papel do Estudo Técnico Preliminar (ETP) e do Termo de Referência (TR) no planejamento das contratações de TI regidas pela Lei nº 14.133/2021.",
        "answerKey": "Na Lei nº 14.133/2021, o Estudo Técnico Preliminar (ETP) inaugura o planejamento da contratação de TI ao caracterizar a necessidade pública, analisar a viabilidade técnica e econômica das soluções de mercado e justificar a escolha adotada. Na sequência, o Termo de Referência (TR) detalha as especificações técnicas do objeto, os requisitos de segurança, o modelo de execução contratual, os critérios objetivos de medição por níveis de serviço (SLA) e as obrigações das partes, assegurando eficiência e controle na contratação."
      }
    ]
  },
  {
    "id": "sim-04",
    "title": "SEGURANÇA DE REDES, CRIPTOGRAFIA E CONTINUIDADE (ISO 22301)",
    "questions": [
      {
        "id": "sim-04-q01",
        "number": 1,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a reescrita mantém o sentido e a correção gramatical de \"A fim de evitar invasões, a equipe atualizou o firewall\"",
        "options": {
          "A": "Afim de evitar invasões, a equipe atualizou o firewall.",
          "B": "Para que evitasse invasões, a equipe atualizou o firewall.",
          "C": "Porquanto evitou invasões, a equipe atualizou o firewall.",
          "D": "Conquanto evitasse invasões, a equipe atualizou o firewall. --- PAGE 18 ---"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q02",
        "number": 2,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "No período \"Convém que todos os usuários alterem suas senhas\", a oração destacada classifica- se como subordinada substantiva",
        "options": {
          "A": "Objetiva direta.",
          "B": "Subjetiva.",
          "C": "Completiva nominal.",
          "D": "Predicativa."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q03",
        "number": 3,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que o verbo assistir exige preposição a",
        "options": {
          "A": "O médico assistiu o paciente acidentado.",
          "B": "O técnico assistiu o analista na configuração.",
          "C": "Os auditores assistiram à apresentação do plano estratégico.",
          "D": "O enfermeiro assistiu o idoso com presteza."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-04-q04",
        "number": 4,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"Os dados cujos backups falharam foram recuperados\", o pronome cujos estabelece relação semântica de",
        "options": {
          "A": "Lugar.",
          "B": "Tempo.",
          "C": "Posse.",
          "D": "Causa."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-04-q05",
        "number": 5,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a palavra que apresenta prefixo com sentido de negação ou privação",
        "options": {
          "A": "Reavaliar.",
          "B": "Inviolável.",
          "C": "Subsistema.",
          "D": "Interligar."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q06",
        "number": 6,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a concordância nominal está correta",
        "options": {
          "A": "Bastantes evidências foram coletadas durante a auditoria.",
          "B": "As portas do servidor devem permanecer meia abertas.",
          "C": "Os auditores mesmos redigiram os laudos e os enviaram anexo.",
          "D": "É necessário a revisão imediata das permissões."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-04-q07",
        "number": 7,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que o uso da vírgula isola um vocativo",
        "options": {
          "A": "Auditores, apresentem os papéis de trabalho até sexta-feira.",
          "B": "Os auditores, profissionais dedicados, concluíram o exame.",
          "C": "Ontem, os auditores revisaram o banco de dados.",
          "D": "O relatório foi entregue, mas ainda precisa de assinatura."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-04-q08",
        "number": 8,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"Os hackers tentaram invadir o servidor; não obtiveram êxito, porém\", a conjunção deslocada indica",
        "options": {
          "A": "Conclusão.",
          "B": "Explicação.",
          "C": "Adversidade.",
          "D": "Adição."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-04-q09",
        "number": 9,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que todas as palavras são acentuadas pela regra dos hiatos",
        "options": {
          "A": "Saída, saúde, país, baú.",
          "B": "Herói, papéis, chapéu, céu.",
          "C": "Série, história, água, mágoa.",
          "D": "Fácil, útil, táxi, lápis."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-04-q10",
        "number": 10,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Na frase \"Vossa Excelência encaminhou vossos pareceres ao tribunal\", há um desvio de concordância pronominal, pois o pronome possessivo adequado é",
        "options": {
          "A": "Teus.",
          "B": "Seus.",
          "C": "Nossos.",
          "D": "Vossos mesmos. Bloco II — Raciocínio Lógico (Questões 11 a 15)"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q11",
        "number": 11,
        "subject": "logical",
        "weight": 2,
        "prompt": "A negação lógica de \"Algum sistema municipal não possui backup\" é",
        "options": {
          "A": "Todo sistema municipal possui backup.",
          "B": "Nenhum sistema municipal possui backup.",
          "C": "Algum sistema municipal possui backup.",
          "D": "Todo sistema municipal não possui backup."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-04-q12",
        "number": 12,
        "subject": "logical",
        "weight": 2,
        "prompt": "Uma equipe dispõe de 5 senhas numéricas distintas para atribuir a 3 servidores diferentes (um por servidor). De quantos modos distintos essa atribuição pode ser feita",
        "options": {
          "A": "10.",
          "B": "15.",
          "C": "60.",
          "D": "125."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-04-q13",
        "number": 13,
        "subject": "logical",
        "weight": 2,
        "prompt": "Se f(x) = 3x + 120 representa o custo mensal (em reais) de armazenamento em nuvem em função de x gigabytes utilizados, para um custo mensal de R$ 420,00 foram utilizados",
        "options": {
          "A": "80 GB.",
          "B": "100 GB.",
          "C": "120 GB.",
          "D": "140 GB. --- PAGE 19 ---"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q14",
        "number": 14,
        "subject": "logical",
        "weight": 2,
        "prompt": "Três técnicos — Pedro, Lucas e Mateus — atuam respectivamente em Redes, Banco de Dados e Segurança, não necessariamente nessa ordem. Sabe-se que Pedro não trabalha com Redes nem Segurança, e Lucas não trabalha com Segurança. Logo, atuam em Redes, Banco de Dados e Segurança, respectivamente",
        "options": {
          "A": "Lucas, Pedro e Mateus.",
          "B": "Mateus, Pedro e Lucas.",
          "C": "Pedro, Lucas e Mateus.",
          "D": "Lucas, Mateus e Pedro."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-04-q15",
        "number": 15,
        "subject": "logical",
        "weight": 2,
        "prompt": "Qual é o número total de subconjuntos de um conjunto A que possui 5 elementos",
        "options": {
          "A": "10.",
          "B": "25.",
          "C": "32.",
          "D": "64. Bloco III — Conhecimentos Gerais do Município (Questões 16 a 25)"
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-04-q16",
        "number": 16,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A emancipação inicial de Contagem em 1911 ocorreu por meio do desmembramento de seu território do município de",
        "options": {
          "A": "Sabará.",
          "B": "Santa Luzia.",
          "C": "Esmeraldas.",
          "D": "Sete Lagoas."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-04-q17",
        "number": 17,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O relevo predominante no território de Contagem caracteriza-se por",
        "options": {
          "A": "Planícies litorâneas alagadiças.",
          "B": "Colinas suaves e vales ondulados típicos do Planalto Central / Depressão Periférica de Belo Horizonte.",
          "C": "Picos nevados acima de 3.000 metros.",
          "D": "Dunas desérticas."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q18",
        "number": 18,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No âmbito da saúde pública municipal, o Sistema Único de Saúde (SUS) em Contagem organiza-se de forma regionalizada e hierarquizada, contando com",
        "options": {
          "A": "Unidades Básicas de Saúde (UBS), Unidades de Pronto Atendimento (UPAs) e rede hospitalar municipal.",
          "B": "Atendimento exclusivo privado sem participação pública.",
          "C": "Apenas hospitais federais especializados.",
          "D": "Ausência de atenção primária à saúde."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-04-q19",
        "number": 19,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A Igreja Matriz de São Gonçalo, localizada na região Sede de Contagem, possui relevância histórica porque",
        "options": {
          "A": "Remonta às origens do arraial colonial formado em torno do registro fiscal no século XVIII.",
          "B": "Foi construída apenas após a década de 1990.",
          "C": "É uma réplica moderna de arquitetura futurista.",
          "D": "Marca a fundação da primeira usina nuclear brasileira."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-04-q20",
        "number": 20,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A diversidade econômica de Contagem envolve grandes centros comerciais e varejistas que atraem consumidores de toda a região metropolitana, destacando-se o eixo comercial do bairro",
        "options": {
          "A": "Eldorado (Avenida João César de Oliveira e centros comerciais).",
          "B": "Savassi.",
          "C": "Pampulha.",
          "D": "Lourdes."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-04-q21",
        "number": 21,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Sobre os direitos de cidadania e controle social previstos na legislação municipal e federal, a Ação Popular pode ser proposta por",
        "options": {
          "A": "Qualquer cidadão (eleitor) para anular ato lesivo ao patrimônio público, à moralidade administrativa e ao meio ambiente.",
          "B": "Apenas pelo Prefeito Municipal.",
          "C": "Exclusivamente por empresas estrangeiras.",
          "D": "Apenas por juízes federais."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-04-q22",
        "number": 22,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No campo da educação básica, a rede municipal de ensino de Contagem atua prioritariamente, conforme a repartição constitucional de competências, na oferta de",
        "options": {
          "A": "Educação Infantil e Ensino Fundamental.",
          "B": "Ensino Superior de pós-graduação stricto sensu exclusivo.",
          "C": "Formação militar federal.",
          "D": "Ensino técnico aeronáutico."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-04-q23",
        "number": 23,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A segurança pública no âmbito municipal conta com a atuação constitucional da Guarda Civil de Contagem, cuja função precípua é",
        "options": {
          "A": "A proteção dos bens, serviços e instalações municipais, além da atuação preventiva e comunitária integrada.",
          "B": "Substituir o Exército Brasileiro na defesa de fronteiras nacionais.",
          "C": "Julgar crimes dolosos contra a vida.",
          "D": "Exercer a polícia judiciária federal. --- PAGE 20 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-04-q24",
        "number": 24,
        "subject": "municipal",
        "weight": 1,
        "prompt": "As Áreas de Proteção Ambiental (APAs) instituídas no território municipal (como a APA Vargem das Flores) visam",
        "options": {
          "A": "Conciliar a conservação dos recursos hídricos e ecossistemas com o uso sustentável e o ordenamento da ocupação urbana.",
          "B": "Autorizar o desmatamento irrestrito das nascentes.",
          "C": "Proibir qualquer forma de abastecimento de água à população.",
          "D": "Destinar áreas de manancial para indústrias altamente poluentes."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-04-q25",
        "number": 25,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O conceito de \"Cidades Inteligentes\" (Smart Cities) aplicado à gestão municipal de Contagem traduz- se na adoção de",
        "options": {
          "A": "Tecnologias digitais, dados abertos, conectividade e serviços públicos eletrônicos para melhorar a qualidade de vida e a eficiência administrativa.",
          "B": "Eliminação de todos os canais presenciais de atendimento ao cidadão idoso.",
          "C": "Restrição do acesso à internet apenas aos órgãos fiscais.",
          "D": "Substituição das leis municipais por algoritmos privados sem supervisão humana. Bloco IV — Conhecimentos Específicos (Questões 26 a 45)"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-04-q26",
        "number": 26,
        "subject": "specific",
        "weight": 3,
        "prompt": "O parecer emitido pelo auditor quando verifica que as falhas ou distorções encontradas são relevantes, porém não generalizadas a ponto de comprometer o conjunto das operações auditadas, é o parecer",
        "options": {
          "A": "Sem ressalvas.",
          "B": "Com ressalvas.",
          "C": "Adverso.",
          "D": "Com abstenção de opinião."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q27",
        "number": 27,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em auditoria governamental, a técnica qualitativa que reúne um grupo selecionado de especialistas ou usuários sob condução de um moderador para discutir percepções sobre um sistema ou política pública denomina-se",
        "options": {
          "A": "Questionário fechado.",
          "B": "Grupo focal (focus group).",
          "C": "Circularização bancária.",
          "D": "Revisão analítica."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q28",
        "number": 28,
        "subject": "specific",
        "weight": 3,
        "prompt": "Sobre o conceito de Estado, Governo e Administração Pública, assinale a alternativa correta",
        "options": {
          "A": "O Governo é elemento permanente e imutável, enquanto o Estado muda a cada eleição.",
          "B": "O Estado é ente soberano permanente; o Governo é a cúpula diretiva transitória; e a Administração Pública é o aparelho instrumental executor.",
          "C": "Não há distinção jurídica entre Estado e Governo.",
          "D": "A Administração Pública compreende apenas empresas privadas concessionárias."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q29",
        "number": 29,
        "subject": "specific",
        "weight": 3,
        "prompt": "No modelo de avaliação de políticas públicas, a avaliação realizada durante a execução do programa com o objetivo de corrigir rumos e aprimorar processos denomina-se avaliação",
        "options": {
          "A": "Ex-ante.",
          "B": "Formativa (ou de processo / in itinere).",
          "C": "Ex-post de impacto final.",
          "D": "Contábil retrospectiva."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q30",
        "number": 30,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na ITIL 4, a prática responsável por minimizar o impacto negativo de incidentes restaurando a operação normal do serviço o mais rápido possível denomina-se",
        "options": {
          "A": "Gerenciamento de Problemas.",
          "B": "Gerenciamento de Incidentes.",
          "C": "Gerenciamento de Capacidade.",
          "D": "Gerenciamento de Liberação."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q31",
        "number": 31,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na auditoria de infraestrutura e redes, o protocolo seguro utilizado para administração remota de servidores Linux em substituição ao inseguro Telnet é o",
        "options": {
          "A": "FTP.",
          "B": "SSH (Secure Shell).",
          "C": "HTTP.",
          "D": "SNMPv1."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q32",
        "number": 32,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em criptografia, uma função hash criptográfica (como SHA-256) caracteriza-se por",
        "options": {
          "A": "Permitir a descriptografia direta do resumo para recuperar o texto original.",
          "B": "Ser unidirecional, gerar saída de tamanho fixo e apresentar resistência a colisões, garantindo integridade.",
          "C": "Utilizar a mesma chave secreta para cifrar e decifrar arquivos grandes.",
          "D": "Gerar sempre o mesmo resumo para arquivos diferentes. --- PAGE 21 ---"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q33",
        "number": 33,
        "subject": "specific",
        "weight": 3,
        "prompt": "A autenticação multifator (MFA) exige a combinação de pelo menos dois fatores de categorias distintas. Assinale a alternativa que apresenta dois fatores de categorias distintas",
        "options": {
          "A": "Senha alfanumérica e PIN numérico.",
          "B": "Senha (algo que sabe) e token físico/aplicativo autenticador (algo que tem).",
          "C": "Impressão digital e reconhecimento facial.",
          "D": "Smartcard e certificado em token USB."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q34",
        "number": 34,
        "subject": "specific",
        "weight": 3,
        "prompt": "A norma internacional que estabelece os requisitos para um Sistema de Gestão de Continuidade de Negócios (SGCN) é a",
        "options": {
          "A": "ISO/IEC 27001.",
          "B": "ISO 22301.",
          "C": "ISO/IEC 20000.",
          "D": "ISO/IEC 38500."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q35",
        "number": 35,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a LGPD (Art. 11), o tratamento de dados pessoais sensíveis (como dados referentes à saúde ou biometria) sem consentimento do titular pelo Poder Público é permitido quando indispensável para",
        "options": {
          "A": "Fins comerciais de marketing direto.",
          "B": "Cumprimento de obrigação legal ou regulatória e execução de políticas públicas previstas em leis ou regulamentos.",
          "C": "Venda de cadastros a seguradoras privadas.",
          "D": "Divulgação pública irrestrita de prontuários médicos."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q36",
        "number": 36,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na Engenharia de Software, os requisitos que especificam restrições de qualidade, desempenho, segurança, escalabilidade e disponibilidade de um sistema denominam-se",
        "options": {
          "A": "Requisitos funcionais.",
          "B": "Requisitos não funcionais.",
          "C": "Regras de negócio tributário.",
          "D": "Histórias de usuário épicas."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q37",
        "number": 37,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em UML, o diagrama comportamental que representa a interação entre objetos ao longo do tempo por meio da troca ordenada de mensagens é o diagrama de",
        "options": {
          "A": "Classes.",
          "B": "Sequência.",
          "C": "Implantação.",
          "D": "Pacotes."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q38",
        "number": 38,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em bancos de dados relacionais, os índices são estruturas criadas sobre colunas de tabelas com o objetivo principal de",
        "options": {
          "A": "Garantir criptografia ponta a ponta.",
          "B": "Acelerar o desempenho das operações de consulta (SELECT), embora possam adicionar custo de escrita em INSERT/UPDATE.",
          "C": "Substituir as chaves estrangeiras.",
          "D": "Eliminar a necessidade de backup."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q39",
        "number": 39,
        "subject": "specific",
        "weight": 3,
        "prompt": "No endereçamento IPv6, cada endereço possui comprimento de",
        "options": {
          "A": "32 bits.",
          "B": "64 bits.",
          "C": "128 bits.",
          "D": "256 bits."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-04-q40",
        "number": 40,
        "subject": "specific",
        "weight": 3,
        "prompt": "O equipamento de rede que opera na Camada 3 (Rede) do Modelo OSI, tomando decisões de encaminhamento de pacotes entre redes distintas com base em endereços IP e tabelas de roteamento, é o",
        "options": {
          "A": "Hub repetidor.",
          "B": "Switch não gerenciável de camada 2.",
          "C": "Roteador.",
          "D": "Patch panel."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-04-q41",
        "number": 41,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na análise de dados e Big Data, as três características clássicas que definem o conceito de Big Data (3 Vs iniciais, expandidos para 5 Vs) são",
        "options": {
          "A": "Volume, Velocidade e Variedade.",
          "B": "Virtualização, Validação e Versão.",
          "C": "Visibilidade, Vantagem e Vencimento.",
          "D": "Vírus, Vulnerabilidade e Vigilância."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-04-q42",
        "number": 42,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na gestão da disponibilidade de serviços de TI, a métrica que indica o tempo médio decorrido entre duas falhas consecutivas de um sistema ou componente é o",
        "options": {
          "A": "MTTR (Mean Time To Repair).",
          "B": "MTBF (Mean Time Between Failures).",
          "C": "RPO.",
          "D": "SLA."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q43",
        "number": 43,
        "subject": "specific",
        "weight": 3,
        "prompt": "Segundo a Lei nº 14.133/2021, nas contratações de soluções de computação em nuvem, o planejamento deve avaliar previamente",
        "options": {
          "A": "Apenas o menor preço inicial, ignorando custos de saída (egress) e portabilidade.",
          "B": "A relação custo-benefício ao longo do ciclo de vida, segurança da informação, portabilidade dos dados e riscos de dependência tecnológica (vendor lock-in).",
          "C": "A dispensa obrigatória de qualquer cláusula de nível de serviço.",
          "D": "A proibição de auditoria sobre os ambientes contratados. --- PAGE 22 ---"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-04-q44",
        "number": 44,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a Constituição Federal (Art. 37, caput), os cinco princípios constitucionais expressos da Administração Pública direta e indireta de qualquer dos Poderes são",
        "options": {
          "A": "Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência.",
          "B": "Celeridade, Sigilo, Hierarquia, Lucratividade e Discricionariedade.",
          "C": "Soberania, Cidadania, Dignidade, Pluralismo e Livre Iniciativa.",
          "D": "Economicidade, Razoabilidade, Proporcionalidade, Ampla Defesa e Contraditório."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-04-q45",
        "number": 45,
        "subject": "specific",
        "weight": 3,
        "prompt": "No Código Penal Brasileiro (Art. 171, § 2º-A), o estelionato cometido com a utilização de informações fornecidas pela vítima ou por terceiro induzido a erro por meio de redes sociais, contatos telefônicos ou envio de correio eletrônico fraudulento tipifica o crime de",
        "options": {
          "A": "Fraude eletrônica.",
          "B": "Peculato digital.",
          "C": "Sabotagem informática.",
          "D": "Pirataria de software."
        },
        "correctAnswer": "A"
      }
    ],
    "discursive": [
      {
        "id": "sim-04-d1",
        "prompt": "Explique como a criptografia assimétrica e as funções hash garantem confidencialidade, autenticidade, integridade e não repúdio na assinatura digital de documentos públicos.",
        "answerKey": "Na assinatura digital, aplica-se inicialmente uma função hash unidirecional sobre o documento para gerar um resumo criptográfico único, assegurando a integridade contra qualquer alteração posterior. Em seguida, esse hash é cifrado com a chave privada exclusiva do remetente, garantindo autenticidade e não repúdio (irretratabilidade), pois qualquer interessado pode validar a assinatura com a chave pública correspondente. Caso também se deseje confidencialidade, o conteúdo é cifrado com a chave pública do destinatário, sendo decifrado apenas por sua chave privada."
      },
      {
        "id": "sim-04-d2",
        "prompt": "Conceitue RPO e RTO no contexto de um Plano de Recuperação de Desastres (DRP) e explique como esses indicadores orientam a política de backup de um órgão municipal.",
        "answerKey": "O RPO (Recovery Point Objective) representa a perda máxima tolerável de dados medida no tempo entre o último backup válido e a ocorrência de um desastre, determinando a frequência mínima das rotinas de cópia. Já o RTO (Recovery Time Objective) define o tempo máximo admissível para restaurar os sistemas e retomar a operação após a interrupção. Em um órgão municipal, sistemas críticos com baixo RPO e RTO exigem replicação contínua e alta disponibilidade, enquanto sistemas não críticos admitem backups diários convencionais."
      }
    ]
  },
  {
    "id": "sim-05",
    "title": "BANCO DE DADOS, CIÊNCIA DE DADOS E AUDITORIA DE DADOS",
    "questions": [
      {
        "id": "sim-05-q01",
        "number": 1,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a expressão destacada introduz ideia de conformidade",
        "options": {
          "A": "Consoante as normas de auditoria, o relatório foi emitido.",
          "B": "Posto que houvesse riscos, o contrato foi assinado.",
          "C": "Caso ocorra falha, acionaremos o plano de contingência.",
          "D": "Visto que não houve evidências, o processo foi arquivado. --- PAGE 23 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q02",
        "number": 2,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"Entregaram as planilhas aos auditores\", substituindo o objeto direto pelo pronome oblíquo correspondente, tem-se",
        "options": {
          "A": "Entregaram-las aos auditores.",
          "B": "Entregaram-nas aos auditores.",
          "C": "Entregaram-lhes aos auditores.",
          "D": "Entregaram-as aos auditores."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-05-q03",
        "number": 3,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a crase está empregada corretamente em locução adverbial feminina",
        "options": {
          "A": "O sistema opera à todo vapor.",
          "B": "As cópias de segurança são feitas à noite.",
          "C": "O pagamento será realizado à prazo.",
          "D": "O servidor ficou à espera de instruções por escrito, lado à lado."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-05-q04",
        "number": 4,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "No período \"O técnico verificou se o servidor estava ativo\", a oração destacada classifica-se como subordinada substantiva",
        "options": {
          "A": "Subjetiva.",
          "B": "Objetiva direta.",
          "C": "Objetiva indireta.",
          "D": "Predicativa."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-05-q05",
        "number": 5,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que o verbo haver é pessoal e deve flexionar-se no plural",
        "options": {
          "A": "Havia muitos erros no código-fonte.",
          "B": "Deve haver soluções mais econômicas em nuvem.",
          "C": "Os auditores houveram por bem encerrar a diligência.",
          "D": "Havia dois anos que o sistema não era atualizado."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-05-q06",
        "number": 6,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Na palavra \"infeliz\" e na palavra \"felizmente\", ocorrem, respectivamente, os processos de derivação",
        "options": {
          "A": "Prefixal e sufixal.",
          "B": "Sufixal e prefixal.",
          "C": "Parassintética e regressiva.",
          "D": "Imprópria e aglutinação."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q07",
        "number": 7,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que o uso do hífen está em desacordo com o Acordo Ortográfico vigente",
        "options": {
          "A": "Infraestrutura.",
          "B": "Micro-ondas.",
          "C": "Anti-inflamatório.",
          "D": "Auto-escola."
        },
        "correctAnswer": "D"
      },
      {
        "id": "sim-05-q08",
        "number": 8,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"O acesso indevido foi detectado; portanto, a conta foi bloqueada\", a conjunção estabelece relação de",
        "options": {
          "A": "Explicação.",
          "B": "Conclusão.",
          "C": "Oposição.",
          "D": "Concessão."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-05-q09",
        "number": 9,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a pontuação está INCORRETA",
        "options": {
          "A": "Belo Horizonte, 16 de novembro de 2026.",
          "B": "O auditor, após analisar os logs, emitiu o parecer.",
          "C": "O controlador municipal, exigiu rigor na fiscalização.",
          "D": "Estudamos auditoria, segurança, governança e legislação."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-05-q10",
        "number": 10,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"O novo sistema é uma verdadeira fortaleza contra ataques cibernéticos\", verifica-se a figura de linguagem denominada",
        "options": {
          "A": "Eufemismo.",
          "B": "Metáfora.",
          "C": "Hipérbole.",
          "D": "Pleonasmo. Bloco II — Raciocínio Lógico (Questões 11 a 15)"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-05-q11",
        "number": 11,
        "subject": "logical",
        "weight": 2,
        "prompt": "Considere o conjunto A = {1, 2, 3, 4} e B = {3, 4, 5, 6}. O conjunto diferença A − B é igual a",
        "options": {
          "A": "{3, 4}.",
          "B": "{1, 2}.",
          "C": "{5, 6}.",
          "D": "{1, 2, 5, 6}."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-05-q12",
        "number": 12,
        "subject": "logical",
        "weight": 2,
        "prompt": "Em um grupo de 5 auditores, 3 afirmam apenas a verdade e 2 sempre mentem. Se Lucas diz: \"Eu sou mentiroso\", conclui-se logicamente que tal declaração é",
        "options": {
          "A": "Verdadeira, pois Lucas mente.",
          "B": "Falsa, pois Lucas diz a verdade.",
          "C": "Um paradoxo lógico (sentença autocontraditória sem valor V ou F consistente).",
          "D": "Equivalente a uma tautologia."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-05-q13",
        "number": 13,
        "subject": "logical",
        "weight": 2,
        "prompt": "Um equipamento de rede que custava R$ 12.000,00 foi adquirido com desconto de 12%. O valor pago pelo equipamento foi",
        "options": {
          "A": "R$ 10.440,00.",
          "B": "R$ 10.560,00.",
          "C": "R$ 10.800,00.",
          "D": "R$ 11.120,00."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-05-q14",
        "number": 14,
        "subject": "logical",
        "weight": 2,
        "prompt": "Resolvendo o sistema { x + y = 25 ; 2x − y = 11 }, o valor de x · y é",
        "options": {
          "A": "136.",
          "B": "144.",
          "C": "156.",
          "D": "168. --- PAGE 24 ---"
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-05-q15",
        "number": 15,
        "subject": "logical",
        "weight": 2,
        "prompt": "Observe a sequência de letras: Z, X, U, Q, L, ... A próxima letra da sequência é",
        "options": {
          "A": "E.",
          "B": "F.",
          "C": "G.",
          "D": "H. Bloco III — Conhecimentos Gerais do Município (Questões 16 a 25)"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-05-q16",
        "number": 16,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A posição logística estratégica de Contagem na Região Metropolitana de Belo Horizonte decorre do entroncamento de importantes rodovias federais e malha ferroviária que ligam Minas Gerais aos mercados do",
        "options": {
          "A": "Sudeste (São Paulo e Rio de Janeiro), Centro-Oeste (Brasília) e Nordeste.",
          "B": "Extremo Norte amazônico exclusivamente.",
          "C": "Litoral sul catarinense apenas.",
          "D": "Pantanal mato-grossense exclusivamente."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q17",
        "number": 17,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O crescimento demográfico acelerado de Contagem a partir da segunda metade do século XX esteve diretamente associado",
        "options": {
          "A": "À expansão industrial da Cidade Industrial Juventino Dias e à atração de trabalhadores migrantes.",
          "B": "À descoberta de jazidas de ouro de aluvião na década de 1970.",
          "C": "Ao fechamento de todas as indústrias da capital.",
          "D": "À implantação de monocultura de soja em todo o território municipal."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q18",
        "number": 18,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Na prestação de serviços públicos digitais ao cidadão, a modernização administrativa municipal busca assegurar",
        "options": {
          "A": "Desburocratização, rastreabilidade de protocolos, redução de custos operacionais e transparência ativa.",
          "B": "Exigência de reconhecimento de firma em cartório para todo requerimento eletrônico.",
          "C": "Restrição do atendimento eletrônico apenas a empresas multinacionais.",
          "D": "Eliminação do controle interno sobre processos digitais."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q19",
        "number": 19,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Sobre o patrimônio ambiental e hídrico de Contagem, o programa de recuperação de bacias urbanas e controle de enchentes envolve ações integradas de",
        "options": {
          "A": "Macrodrenagem, desassoreamento, saneamento ambiental e proteção de matas ciliares.",
          "B": "Canalização de esgoto bruto diretamente nos mananciais de abastecimento.",
          "C": "Impermeabilização total das áreas verdes municipais.",
          "D": "Extinção do licenciamento ambiental municipal."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q20",
        "number": 20,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O exercício do controle social sobre as finanças públicas do Município de Contagem concretiza-se, entre outros mecanismos, pela realização obrigatória de",
        "options": {
          "A": "Audiências públicas para apresentação e discussão das metas fiscais, do PPA, da LDO e da LOA.",
          "B": "Sessões secretas sem divulgação do orçamento municipal.",
          "C": "Votações restritas aos secretários municipais.",
          "D": "Publicação dos balanços apenas a cada dez anos."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q21",
        "number": 21,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No cenário esportivo e de lazer comunitário, os equipamentos públicos municipais (ginásios poliesportivos, centros esportivos e praças revitalizadas) promovem",
        "options": {
          "A": "Inclusão social, prevenção em saúde pública e democratização do acesso ao esporte e lazer.",
          "B": "Privatização obrigatória de todas as praças públicas.",
          "C": "Restrição de acesso apenas a atletas profissionais federados.",
          "D": "Substituição das escolas públicas de ensino fundamental."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q22",
        "number": 22,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A preservação da memória operária e industrial de Contagem integra a identidade cultural do município porque",
        "options": {
          "A": "Os movimentos sociais, sindicais e culturais dos trabalhadores marcaram a história política e urbana da cidade.",
          "B": "O município nunca teve atividade industrial relevante.",
          "C": "A história local restringe- se ao período pré-cabralino.",
          "D": "Os trabalhadores industriais foram proibidos de criar associações culturais. --- PAGE 25 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q23",
        "number": 23,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Em relação à mobilidade urbana sustentável na Região Metropolitana de Belo Horizonte, a integração entre o transporte coletivo municipal de Contagem e o sistema metropolitano busca",
        "options": {
          "A": "Reduzir tempos de deslocamento, integrar tarifas/terminais e estimular o transporte coletivo em detrimento do congestionamento viário.",
          "B": "Proibir a circulação de ônibus intermunicipais.",
          "C": "Eliminar faixas exclusivas de transporte coletivo.",
          "D": "Desativar os terminais de integração existentes."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q24",
        "number": 24,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No tocante aos direitos humanos e inclusão social no Município, os Conselhos Municipais de Direitos (como o da Pessoa Idosa, da Criança e do Adolescente, da Pessoa com Deficiência e da Mulher) têm como papel",
        "options": {
          "A": "Zelar pela efetivação de direitos, propor políticas afirmativas e fiscalizar a aplicação dos respectivos fundos municipais.",
          "B": "Substituir o Poder Judiciário na aplicação de penas privativas de liberdade.",
          "C": "Gerir diretamente a folha de pagamento da Prefeitura.",
          "D": "Aprovar emendas à Constituição Federal."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q25",
        "number": 25,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A transparência passiva no âmbito do Município ocorre quando",
        "options": {
          "A": "O cidadão solicita informação específica via e-SIC ou protocolo e o órgão público responde dentro dos prazos da Lei de Acesso à Informação.",
          "B": "A Prefeitura divulga espontaneamente dados no Portal da Transparência sem solicitação prévia.",
          "C": "O órgão recusa qualquer pedido de informação sem motivação legal.",
          "D": "Os dados públicos são publicados apenas em idioma estrangeiro. Bloco IV — Conhecimentos Específicos (Questões 26 a 45)"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q26",
        "number": 26,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em estatística descritiva, dado o conjunto de tempos de resposta (em segundos) de uma consulta SQL: {2, 3, 3, 5, 12}, a mediana e a moda são, respectivamente",
        "options": {
          "A": "5 e 3.",
          "B": "3 e 3.",
          "C": "5 e 5.",
          "D": "3 e 5."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-05-q27",
        "number": 27,
        "subject": "specific",
        "weight": 3,
        "prompt": "Sobre ética profissional e responsabilidade legal do auditor interno, o princípio que exige que o auditor não subordine seu julgamento sobre assuntos de auditoria ao de outras pessoas denomina-se",
        "options": {
          "A": "Sigilo profissional.",
          "B": "Objetividade.",
          "C": "Cortesia administrativa.",
          "D": "Celeridade processual."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-05-q28",
        "number": 28,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na análise de políticas públicas, o modelo em que decisões governamentais resultam de pequenos ajustes marginais sobre políticas já existentes, evitando rupturas radicais, é o modelo",
        "options": {
          "A": "Racional- compreensivo puro.",
          "B": "Incrementalista (Charles Lindblom).",
          "C": "Da lata de lixo (Garbage Can).",
          "D": "Burocrático patrimonialista."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-05-q29",
        "number": 29,
        "subject": "specific",
        "weight": 3,
        "prompt": "No COBIT 2019, o domínio responsável por construir, adquirir e implementar soluções de I&T e integrá-las aos processos de negócio é o",
        "options": {
          "A": "EDM.",
          "B": "APO.",
          "C": "BAI.",
          "D": "MEA."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-05-q30",
        "number": 30,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na auditoria de bancos de dados, a análise dos registros de comandos DDL (CREATE, ALTER, DROP) é essencial para detectar",
        "options": {
          "A": "Lentidão causada por excesso de usuários conectados.",
          "B": "Alterações não autorizadas na estrutura de tabelas, views ou triggers de produção.",
          "C": "Falhas físicas nos cabos de rede.",
          "D": "Erros de formatação na interface web."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-05-q31",
        "number": 31,
        "subject": "specific",
        "weight": 3,
        "prompt": "A norma ABNT NBR ISO/IEC 27005 fornece diretrizes específicas para",
        "options": {
          "A": "Gestão de serviços de TI.",
          "B": "Gestão de riscos em segurança da informação.",
          "C": "Governança corporativa de TI.",
          "D": "Qualidade de código-fonte."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-05-q32",
        "number": 32,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em segurança de redes, o protocolo que cria túneis criptografados na camada de rede (Camada 3) para interligar filiais ou secretarias municipais via VPN site-to-site é o",
        "options": {
          "A": "IPsec.",
          "B": "Telnet.",
          "C": "HTTP.",
          "D": "POP3. --- PAGE 26 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q33",
        "number": 33,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a LGPD (Art. 18), o titular dos dados pessoais tem direito de obter do controlador, a qualquer momento e mediante requisição, EXCETO",
        "options": {
          "A": "Confirmação da existência de tratamento e acesso aos dados.",
          "B": "Correção de dados incompletos, inexatos ou desatualizados.",
          "C": "Eliminação irrestrita de dados pessoais necessários ao cumprimento de obrigação legal ou regulatória pelo Poder Público.",
          "D": "Informação das entidades públicas e privadas com as quais o controlador realizou uso compartilhado de dados."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-05-q34",
        "number": 34,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na Engenharia de Software, a prática de integrar continuamente alterações de código em um repositório compartilhado, executando builds e testes automatizados a cada commit, denomina-se",
        "options": {
          "A": "Integração Contínua (CI).",
          "B": "Engenharia Reversa.",
          "C": "Manutenção Corretiva Tardía.",
          "D": "Programação Estruturada Linear."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q35",
        "number": 35,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em bancos de dados relacionais, uma tabela encontra-se na Primeira Forma Normal (1FN) quando",
        "options": {
          "A": "Todos os seus atributos contêm apenas valores atômicos (indivisíveis), sem grupos repetitivos.",
          "B": "Não possui chaves estrangeiras.",
          "C": "Possui apenas duas colunas.",
          "D": "Está desnormalizada para consultas OLAP."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q36",
        "number": 36,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na linguagem SQL, a diferença fundamental entre os comandos DELETE e TRUNCATE em uma tabela é que",
        "options": {
          "A": "DELETE é comando DDL e não pode ser desfeito; TRUNCATE é DML.",
          "B": "DELETE é comando DML que permite cláusula WHERE e registro linha a linha em log transacional; TRUNCATE é DDL que remove todas as linhas rapidamente desalocando páginas.",
          "C": "Ambos exigem obrigatoriamente cláusula WHERE.",
          "D": "TRUNCATE apaga a estrutura da tabela do catálogo do banco."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-05-q37",
        "number": 37,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em sistemas operacionais Linux, a permissão numérica chmod 750 arquivo.sh atribui, respectivamente, ao proprietário, ao grupo e aos demais usuários",
        "options": {
          "A": "Leitura/escrita/execução; leitura/execução; nenhuma permissão.",
          "B": "Apenas leitura; leitura/escrita; execução.",
          "C": "Leitura/escrita; nenhuma permissão; leitura/execução.",
          "D": "Execução; leitura; escrita."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q38",
        "number": 38,
        "subject": "specific",
        "weight": 3,
        "prompt": "O protocolo de rede que opera na camada de aplicação para gerenciar e monitorar dispositivos de rede (roteadores, switches, servidores) por meio de agentes e MIBs é o",
        "options": {
          "A": "SMTP.",
          "B": "SNMP (Simple Network Management Protocol).",
          "C": "DHCP.",
          "D": "ARP."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-05-q39",
        "number": 39,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em Business Intelligence (BI), a operação OLAP que permite navegar de um nível de dado consolidado (ex.: gasto anual) para um nível mais detalhado (ex.: gasto mensal ou por empenho) denomina-se",
        "options": {
          "A": "Roll-up.",
          "B": "Drill-down.",
          "C": "Pivot.",
          "D": "Slice."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-05-q40",
        "number": 40,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na gestão de capacidade de TI, o monitoramento proativo de CPU, memória, I/O de disco e largura de banda tem por finalidade",
        "options": {
          "A": "Prevenir gargalos de desempenho e dimensionar recursos antes que ocorram degradações nos níveis de serviço.",
          "B": "Reduzir a segurança lógica dos servidores.",
          "C": "Eliminar a necessidade de gestão de incidentes.",
          "D": "Aumentar intencionalmente a latência da rede."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q41",
        "number": 41,
        "subject": "specific",
        "weight": 3,
        "prompt": "Segundo a Lei nº 14.133/2021, nas contratações de TI, o parcelamento do objeto (divisão em itens ou lotes) deve ser adotado quando",
        "options": {
          "A": "For tecnicamente viável e economicamente vantajoso, ampliando a competitividade sem perda de economia de escala.",
          "B": "Sempre, mesmo quando inviabilizar a integração técnica da solução.",
          "C": "Nunca, pois a lei proíbe licitações por itens.",
          "D": "Apenas para compras inferiores a R$ 1.000,00. --- PAGE 27 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q42",
        "number": 42,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a Lei de Acesso à Informação (Lei nº 12.527/2011), as informações pessoais relativas à intimidade, vida privada, honra e imagem terão seu acesso restrito, independentemente de classificação de sigilo, pelo prazo máximo de",
        "options": {
          "A": "5 anos.",
          "B": "15 anos.",
          "C": "25 anos.",
          "D": "100 anos a contar da sua data de produção."
        },
        "correctAnswer": "D"
      },
      {
        "id": "sim-05-q43",
        "number": 43,
        "subject": "specific",
        "weight": 3,
        "prompt": "A norma internacional que estabelece requisitos para um Sistema de Gestão de Serviços de TI (SGS) é a",
        "options": {
          "A": "ISO/IEC 20000-1.",
          "B": "ISO 9001 exclusivamente.",
          "C": "ISO 14001.",
          "D": "ISO/IEC 27002."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q44",
        "number": 44,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em perícias e estudos técnicos digitais, o conjunto de procedimentos documentados que rastreia cronologicamente a posse, o manuseio, a transferência e a integridade (via hash) de uma evidência digital desde a coleta até o laudo denomina-se",
        "options": {
          "A": "Cadeia de custódia.",
          "B": "Matriz RACI.",
          "C": "Análise SWOT.",
          "D": "Plano de comunicação."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-05-q45",
        "number": 45,
        "subject": "specific",
        "weight": 3,
        "prompt": "No Aprendizado de Máquina (Machine Learning) aplicado à auditoria de dados, o modelo treinado com dados rotulados (ex.: histórico de transações previamente classificadas como \"fraude\" ou \"legítima\") caracteriza o aprendizado",
        "options": {
          "A": "Não supervisionado.",
          "B": "Supervisionado.",
          "C": "Por reforço sem dados históricos.",
          "D": "Aleatório não paramétrico."
        },
        "correctAnswer": "B"
      }
    ],
    "discursive": [
      {
        "id": "sim-05-d1",
        "prompt": "Diferencie Data Warehouse e Data Lake, explicando como a integração entre ETL, BI e técnicas de Machine Learning fortalece a auditoria contínua no setor público.",
        "answerKey": "O Data Warehouse armazena dados estruturados, limpos e modelados dimensionalmente para análises gerenciais históricas, enquanto o Data Lake retém grandes volumes de dados brutos em múltiplos formatos aplicando esquema na leitura. A combinação de processos ETL, painéis de Business Intelligence (BI) e algoritmos de Machine Learning potencializa a auditoria contínua ao permitir o cruzamento automatizado de bases fiscais e contratuais, detectando anomalias estatísticas e padrões de fraude em tempo hábil."
      },
      {
        "id": "sim-05-d2",
        "prompt": "Explique os principais controles que devem ser verificados em uma auditoria de banco de dados relacional para assegurar integridade, rastreabilidade e segregação de funções.",
        "answerKey": "Na auditoria de bancos de dados relacionais, deve-se verificar a integridade referencial e as restrições de domínio que impedem registros inconsistentes ou órfãos. Quanto à rastreabilidade, é indispensável avaliar a ativação de trilhas de auditoria para comandos DDL e DML críticos, garantindo que os logs sejam armazenados em repositório protegido contra alteração pelos próprios administradores (DBAs). Por fim, examina-se a matriz de privilégios para assegurar o menor privilégio e a segregação entre administração técnica e operação negocial."
      }
    ]
  },
  {
    "id": "sim-06",
    "title": "ADMINISTRAÇÃO PÚBLICA, POLÍTICAS PÚBLICAS E GOVERNANÇA",
    "questions": [
      {
        "id": "sim-06-q01",
        "number": 1,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"O relatório técnico foi aprovado pelo colegiado\", o termo destacado exerce a função sintática de",
        "options": {
          "A": "Objeto indireto.",
          "B": "Agente da passiva.",
          "C": "Adjunto adverbial de meio.",
          "D": "Complemento nominal."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q02",
        "number": 2,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que o emprego do pronome onde está de acordo com a norma culta",
        "options": {
          "A": "A reunião onde discutimos o PDTI durou três horas.",
          "B": "O datacenter onde os servidores estão hospedados possui controle biométrico.",
          "C": "A situação onde nos encontramos exige cautela.",
          "D": "O contrato onde constam as cláusulas de SLA foi assinado."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q03",
        "number": 3,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "No período \"Quanto mais investimos em prevenção, menores são os danos operacionais\", a oração destacada exprime relação de",
        "options": {
          "A": "Proporcionalidade.",
          "B": "Concessão.",
          "C": "Finalidade.",
          "D": "Temporalidade."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-06-q04",
        "number": 4,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a crase está INCORRETAMENTE empregada",
        "options": {
          "A": "O parecer faz referência à norma internacional ISO 27001.",
          "B": "O acesso foi concedido àquela equipe técnica.",
          "C": "Os auditores chegaram às 9h em ponto.",
          "D": "O sistema foi submetido à testes rigorosos de carga."
        },
        "correctAnswer": "D"
      },
      {
        "id": "sim-06-q05",
        "number": 5,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Na frase \"O não do controlador impediu a contratação irregular\", a palavra destacada sofreu derivação",
        "options": {
          "A": "Regressiva.",
          "B": "Imprópria (conversão).",
          "C": "Parassintética.",
          "D": "Prefixal."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q06",
        "number": 6,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a concordância verbal está correta",
        "options": {
          "A": "Devem haver mecanismos de controle em todos os sistemas.",
          "B": "Aluga-se salas comerciais próximas à prefeitura.",
          "C": "Vossa Senhoria enviastes os documentos solicitados.",
          "D": "Fui eu quem elaborou o relatório preliminar."
        },
        "correctAnswer": "D"
      },
      {
        "id": "sim-06-q07",
        "number": 7,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que todas as palavras são oxítonas",
        "options": {
          "A": "Controle, sistema, rede, dado.",
          "B": "Portal, digital, papel, auditores.",
          "C": "Também, porém, você, através.",
          "D": "Código, público, lógico, análise."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-06-q08",
        "number": 8,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"Se o gestor vir a necessidade de ajustes, comunicará à equipe\", a forma verbal destacada pertence ao verbo",
        "options": {
          "A": "Vir (no futuro do subjuntivo).",
          "B": "Ver (no futuro do subjuntivo).",
          "C": "Ver (no infinitivo pessoal).",
          "D": "Vir (no presente do indicativo)."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q09",
        "number": 9,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a substituição de \"mas\" altera o sentido adversativo original de \"O sistema é rápido, mas apresenta falhas de segurança\"",
        "options": {
          "A": "Todavia.",
          "B": "Entretanto.",
          "C": "Porquanto.",
          "D": "Contudo."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-06-q10",
        "number": 10,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que há colocação pronominal correta segundo a norma-padrão",
        "options": {
          "A": "Me informaram sobre a alteração do cronograma.",
          "B": "Quando se trata de segurança da informação, todo cuidado é necessário.",
          "C": "Não entregue-lhe o relatório sem revisão.",
          "D": "Em tratando-se de dados sensíveis, aplica-se a LGPD. --- PAGE 29 --- Bloco II — Raciocínio Lógico (Questões 11 a 15)"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q11",
        "number": 11,
        "subject": "logical",
        "weight": 2,
        "prompt": "A proposição composta (p ∧ ¬p) representa logicamente uma",
        "options": {
          "A": "Tautologia.",
          "B": "Contradição.",
          "C": "Contingência.",
          "D": "Equivalência bicondicional."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q12",
        "number": 12,
        "subject": "logical",
        "weight": 2,
        "prompt": "Em um departamento, 40% dos servidores são da área de sistemas, 35% são de infraestrutura e os 15 servidores restantes são de governança. O total de servidores desse departamento é",
        "options": {
          "A": "45.",
          "B": "50.",
          "C": "60.",
          "D": "75."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-06-q13",
        "number": 13,
        "subject": "logical",
        "weight": 2,
        "prompt": "A média aritmética simples de 5 indicadores de desempenho é 8,4. Se um sexto indicador com valor 9,6 for incluído, a nova média aritmética será",
        "options": {
          "A": "8,5.",
          "B": "8,6.",
          "C": "8,8.",
          "D": "9,0."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q14",
        "number": 14,
        "subject": "logical",
        "weight": 2,
        "prompt": "De quantas maneiras diferentes 5 auditores podem sentar-se em 5 cadeiras dispostas em fila numa sala de reunião",
        "options": {
          "A": "25.",
          "B": "60.",
          "C": "120.",
          "D": "720."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-06-q15",
        "number": 15,
        "subject": "logical",
        "weight": 2,
        "prompt": "Se todo A é B e nenhum B é C, então é necessariamente verdadeiro que",
        "options": {
          "A": "Todo C é A.",
          "B": "Nenhum A é C.",
          "C": "Algum A é C.",
          "D": "Todo B é A. Bloco III — Conhecimentos Gerais do Município (Questões 16 a 25)"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q16",
        "number": 16,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A festa tradicional e religiosa do Reinado de Nossa Senhora do Rosário em Contagem constitui patrimônio imaterial relevante porque expressa",
        "options": {
          "A": "A herança cultural afro-mineira, a religiosidade popular e a memória coletiva das irmandades negras locais.",
          "B": "Uma festividade importada recentemente sem vínculo histórico com o município.",
          "C": "Um evento exclusivamente comercial voltado ao agronegócio exportador.",
          "D": "Uma celebração restrita ao interior das indústrias metalúrgicas."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-06-q17",
        "number": 17,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O crescimento urbano e metropolitano entre Contagem e Belo Horizonte deu origem ao fenômeno geográfico da conurbação, que significa",
        "options": {
          "A": "O isolamento total entre as malhas urbanas de dois municípios vizinhos.",
          "B": "A unificação física contínua das áreas urbanas de municípios limítrofes em razão de sua expansão territorial.",
          "C": "A transformação de áreas urbanas em reservas florestais intocadas.",
          "D": "A fusão política automática com extinção de um dos municípios."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q18",
        "number": 18,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Na estrutura do orçamento público municipal, as leis de iniciativa do Poder Executivo que estabelecem, respectivamente, as metas de 4 anos, as metas e prioridades anuais e a previsão de receitas e fixação de despesas de cada exercício são",
        "options": {
          "A": "PPA, LDO e LOA.",
          "B": "Lei Orgânica, Estatuto e Regimento.",
          "C": "Código Tributário, Código de Obras e Plano Diretor.",
          "D": "RREO, RGF e Parecer Prévio."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-06-q19",
        "number": 19,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O setor terciário (comércio e serviços) em Contagem tem peso expressivo na geração de empregos e arrecadação municipal (ISS e cota-parte de ICMS), impulsionado principalmente por",
        "options": {
          "A": "Centros de distribuição logística, comércio atacadista/varejista e serviços especializados de apoio à indústria.",
          "B": "Extração exclusiva de petróleo offshore.",
          "C": "Turismo de inverno alpino.",
          "D": "Agricultura de subsistência sem comércio local."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-06-q20",
        "number": 20,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A fiscalização externa das contas anuais do Prefeito Municipal de Contagem e da legalidade dos atos administrativos é exercida pela Câmara Municipal com o auxílio técnico do",
        "options": {
          "A": "Tribunal de Contas da União (TCU) exclusivamente.",
          "B": "Tribunal de Contas do Estado de Minas Gerais (TCE-MG).",
          "C": "Supremo Tribunal Federal (STF).",
          "D": "Banco Central do Brasil. --- PAGE 30 ---"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q21",
        "number": 21,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Sobre a sustentabilidade ambiental urbana em Contagem, a coleta seletiva e o apoio às associações de catadores de materiais recicláveis promovem",
        "options": {
          "A": "Economia circular, redução de resíduos destinados a aterros sanitários e geração de trabalho e renda.",
          "B": "Aumento da poluição hídrica nos córregos urbanos.",
          "C": "Eliminação da necessidade de gestão de resíduos sólidos.",
          "D": "Proibição da reciclagem industrial."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-06-q22",
        "number": 22,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A garantia constitucional do direito de petição e de obtenção de certidões em repartições públicas municipais assegura ao cidadão",
        "options": {
          "A": "A defesa de direitos e o esclarecimento de situações de interesse pessoal, independentemente do pagamento de taxas.",
          "B": "O acesso apenas mediante autorização judicial prévia.",
          "C": "O pagamento obrigatório de emolumentos cartorários elevados.",
          "D": "A restrição do direito apenas a advogados inscritos na OAB."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-06-q23",
        "number": 23,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O Distrito Industrial de Contagem (Cidade Industrial) foi concebido originalmente na década de 1940 durante o governo estadual de",
        "options": {
          "A": "Benedito Valadares (tendo Juventino Dias como secretário responsável pela implantação).",
          "B": "Juscelino Kubitschek na Presidência da República.",
          "C": "Tiradentes no período colonial.",
          "D": "Getúlio Vargas como governador de Minas Gerais."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-06-q24",
        "number": 24,
        "subject": "municipal",
        "weight": 1,
        "prompt": "As políticas municipais de assistência social em Contagem estruturam-se no âmbito do SUAS (Sistema Único de Assistência Social) por meio de equipamentos públicos territoriais, destacando-se os",
        "options": {
          "A": "CRAS (Centros de Referência de Assistência Social) e CREAS (Centros de Referência Especializados de Assistência Social).",
          "B": "Cartórios de Registro de Imóveis.",
          "C": "Postos de fiscalização aduaneira federal.",
          "D": "Tribunais arbitrais privados."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-06-q25",
        "number": 25,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O uso de dados abertos governamentais (Open Government Data) pelos municípios brasileiros fortalece a cidadania porque",
        "options": {
          "A": "Disponibiliza informações públicas em formato legível por máquina, permitindo auditoria cidadã, inovação cívica e controle social.",
          "B": "Expõe senhas administrativas e dados bancários sigilosos dos cidadãos.",
          "C": "Substitui a prestação de contas aos Tribunais de Contas.",
          "D": "Restringe a leitura dos dados a softwares proprietários pagos. Bloco IV — Conhecimentos Específicos (Questões 26 a 45)"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-06-q26",
        "number": 26,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na evolução da Administração Pública brasileira, o modelo burocrático weberiano foi implantado formalmente na década de 1930 (com a criação do DASP) para combater",
        "options": {
          "A": "A eficiência gerencial.",
          "B": "O patrimonialismo, o nepotismo e a confusão entre patrimônio público e privado.",
          "C": "A impessoalidade e o mérito.",
          "D": "O controle externo dos Tribunais de Contas."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q27",
        "number": 27,
        "subject": "specific",
        "weight": 3,
        "prompt": "Sobre a racionalidade na tomada de decisões públicas, o conceito de racionalidade limitada (Herbert Simon) sustenta que o gestor público",
        "options": {
          "A": "Dispõe de informação perfeita e analisa todas as alternativas possíveis antes de decidir.",
          "B": "Toma decisões sob restrições de tempo, informação incompleta e capacidade cognitiva, buscando soluções satisfatórias.",
          "C": "Decide exclusivamente por sorteio aleatório.",
          "D": "Nunca sofre influência institucional ou orçamentária."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q28",
        "number": 28,
        "subject": "specific",
        "weight": 3,
        "prompt": "No processo de implementação de políticas públicas, a diferença entre eficácia e efetividade reside no fato de que",
        "options": {
          "A": "Eficácia mede o grau de alcance das metas e produtos previstos; efetividade avalia o impacto real e transformador gerado na sociedade.",
          "B": "Eficácia avalia apenas o menor custo financeiro; efetividade mede o número de reuniões.",
          "C": "Ambos os conceitos são idênticos e sinônimos de economicidade.",
          "D": "Efetividade mede apenas o cumprimento formal de prazos internos. --- PAGE 31 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-06-q29",
        "number": 29,
        "subject": "specific",
        "weight": 3,
        "prompt": "A técnica de auditoria que consiste em acompanhar presencialmente a execução de um processo ou rotina operacional realizada por servidores da área auditada denomina-se",
        "options": {
          "A": "Circularização.",
          "B": "Observação.",
          "C": "Cálculo.",
          "D": "Revisão analítica."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q30",
        "number": 30,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na ISO/IEC 38500, o modelo de governança de TI para os dirigentes baseia-se em três tarefas principais",
        "options": {
          "A": "Planejar, Construir e Executar.",
          "B": "Avaliar, Dirigir e Monitorar (EDM).",
          "C": "Identificar, Analisar e Mitigar.",
          "D": "Coletar, Processar e Armazenar."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q31",
        "number": 31,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na gestão de fornecedores de TI, a prática de vendor lock-in representa um risco estratégico caracterizado por",
        "options": {
          "A": "Excesso de concorrência entre múltiplos fornecedores abertos.",
          "B": "Alta dependência tecnológica ou contratual de um único fornecedor, gerando custos proibitivos de migração.",
          "C": "Interoperabilidade total baseada em padrões abertos.",
          "D": "Redução automática dos preços de renovação contratual."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q32",
        "number": 32,
        "subject": "specific",
        "weight": 3,
        "prompt": "No gerenciamento de riscos corporativos segundo o COSO ERM, o nível de risco que uma organização está disposta a aceitar na busca de valor e atingimento de seus objetivos denomina-se",
        "options": {
          "A": "Risco residual crítico.",
          "B": "Apetite a risco.",
          "C": "Risco de detecção.",
          "D": "Tolerância zero absoluta."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q33",
        "number": 33,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na norma ABNT NBR ISO/IEC 27002 (versão vigente), os controles de segurança da informação são organizados em quatro grandes temas",
        "options": {
          "A": "Hardware, Software, Rede e Pessoas.",
          "B": "Organizacionais, Pessoas, Físicos e Tecnológicos.",
          "C": "Prevenção, Detecção, Correção e Dissuasão.",
          "D": "Estratégicos, Táticos, Operacionais e Legais."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q34",
        "number": 34,
        "subject": "specific",
        "weight": 3,
        "prompt": "O mecanismo de controle de acesso em que as permissões são atribuídas a papéis/perfis funcionais (ex.: \"Auditor\", \"Contador\", \"Operador\") e os usuários são vinculados a esses papéis denomina-se",
        "options": {
          "A": "DAC (Controle de Acesso Discricionário).",
          "B": "RBAC (Role-Based Access Control — Controle de Acesso Baseado em Papéis).",
          "C": "MAC (Controle de Acesso Obrigatório militar).",
          "D": "ACL pública aberta."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q35",
        "number": 35,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a LGPD (Art. 41), o Encarregado pelo Tratamento de Dados Pessoais (DPO) tem entre suas atribuições legais",
        "options": {
          "A": "Aceitar reclamações e comunicações dos titulares, prestar esclarecimentos e adotar providências, além de receber comunicações da ANPD.",
          "B": "Julgar judicialmente ações indenizatórias contra o Município.",
          "C": "Vender bases de dados públicas para financiar a TI.",
          "D": "Alterar unilateralmente leis federais de privacidade."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-06-q36",
        "number": 36,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na Engenharia de Software, a arquitetura em camadas (como Apresentação, Negócio e Persistência) promove principalmente",
        "options": {
          "A": "Alto acoplamento entre interface gráfica e banco de dados.",
          "B": "Separação de responsabilidades, manutenibilidade e testabilidade independente dos módulos.",
          "C": "Execução obrigatória em mainframe sem rede.",
          "D": "Eliminação da camada de validação de regras."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q37",
        "number": 37,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em controle de versões distribuído (Git), o comando que integra alterações de uma branch secundária para a branch atual denomina-se",
        "options": {
          "A": "git clone.",
          "B": "git merge.",
          "C": "git status.",
          "D": "git init."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q38",
        "number": 38,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em bancos de dados não relacionais (NoSQL), o tipo de banco otimizado para armazenar e consultar relacionamentos complexos entre entidades por meio de nós, arestas e propriedades (como detecção de redes de fraude) é o banco orientado a",
        "options": {
          "A": "Chave-valor.",
          "B": "Colunas largas.",
          "C": "Grafos.",
          "D": "Documentos JSON simples. --- PAGE 32 ---"
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-06-q39",
        "number": 39,
        "subject": "specific",
        "weight": 3,
        "prompt": "No Modelo OSI, a camada responsável pelo roteamento lógico de pacotes entre redes distintas e pelo endereçamento IP é a Camada",
        "options": {
          "A": "2 (Enlace).",
          "B": "3 (Rede).",
          "C": "4 (Transporte).",
          "D": "7 (Aplicação)."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q40",
        "number": 40,
        "subject": "specific",
        "weight": 3,
        "prompt": "O serviço de rede que atribui automaticamente endereços IP, máscara de sub-rede, gateway padrão e servidor DNS aos dispositivos conectados a uma rede denomina-se",
        "options": {
          "A": "DNS.",
          "B": "DHCP.",
          "C": "SMTP.",
          "D": "ARP."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q41",
        "number": 41,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em Ciência de Dados, a técnica de mineração de dados que agrupa automaticamente registros semelhantes sem rótulos prévios (por exemplo, segmentar contratos públicos por perfil de comportamento atípico) denomina-se",
        "options": {
          "A": "Regressão linear simples.",
          "B": "Clusterização (agrupamento — aprendizado não supervisionado).",
          "C": "Classificação binária supervisionada.",
          "D": "Normalização 3FN."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q42",
        "number": 42,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na gestão de ativos de TI (ITAM), manter o inventário atualizado de licenças de software instaladas versus licenças adquiridas evita diretamente o risco de",
        "options": {
          "A": "Falha elétrica no nobreak.",
          "B": "Passivo jurídico e multas por violação de propriedade intelectual (sub-licenciamento) ou desperdício financeiro por licenças ociosas.",
          "C": "Latência no protocolo DNS.",
          "D": "Perda de pacotes UDP."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q43",
        "number": 43,
        "subject": "specific",
        "weight": 3,
        "prompt": "Segundo a Lei nº 14.133/2021, a modalidade de licitação obrigatória para aquisição de bens e serviços comuns de TI cujos padrões de desempenho e qualidade possam ser objetivamente definidos pelo edital é o",
        "options": {
          "A": "Concurso.",
          "B": "Pregão.",
          "C": "Leilão.",
          "D": "Diálogo competitivo exclusivo."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-06-q44",
        "number": 44,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a Lei de Acesso à Informação (Lei nº 12.527/2011), o prazo máximo de restrição de acesso à informação classificada no grau ultrassecreta é de",
        "options": {
          "A": "5 anos.",
          "B": "15 anos.",
          "C": "25 anos.",
          "D": "50 anos."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-06-q45",
        "number": 45,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em laudos e pareceres técnicos de auditoria de TI, a recomendação corretiva deve ser redigida de forma a",
        "options": {
          "A": "Atacar a causa-raiz do achado, indicando medidas exequíveis, responsáveis e prazos para monitoramento.",
          "B": "Substituir o gestor público na assinatura de contratos administrativos.",
          "C": "Apresentar apenas críticas genéricas sem apontar o critério normativo violado.",
          "D": "Ignorar o custo-benefício dos controles propostos."
        },
        "correctAnswer": "A"
      }
    ],
    "discursive": [
      {
        "id": "sim-06-d1",
        "prompt": "Explique o papel do controle interno na estrutura de governança pública (Modelo das Três Linhas) e sua obrigação constitucional perante os Tribunais de Contas diante de irregularidades."
      },
      {
        "id": "sim-06-d2",
        "prompt": "Discorra sobre o controle de acesso baseado em papéis (RBAC) e o princípio do menor privilégio na auditoria de sistemas corporativos. Apostila de 10 Simulados Completos — Cargo 508: Auditor de Controle Interno – Tecnologia da Informação Page 32 of 56 --- PAGE 33 ---"
      }
    ]
  },
  {
    "id": "sim-07",
    "title": "REDES, INFRAESTRUTURA, SISTEMAS OPERACIONAIS E DEVOPS",
    "questions": [
      {
        "id": "sim-07-q01",
        "number": 1,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"O relatório técnico foi enviado aos gestores para ciência\", o termo destacado classifica-se sintaticamente como",
        "options": {
          "A": "Objeto direto preposicionado.",
          "B": "Objeto indireto.",
          "C": "Complemento nominal.",
          "D": "Agente da passiva."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-07-q02",
        "number": 2,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a crase está empregada corretamente antes de pronome demonstrativo",
        "options": {
          "A": "O parecer refere-se àquilo que foi apurado na inspeção.",
          "B": "O acesso foi negado à esta equipe.",
          "C": "Encaminhamos o ofício à Vossa Senhoria.",
          "D": "O sistema responde à qualquer comando."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q03",
        "number": 3,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "No período \"Mal o servidor reiniciou, os alertas de monitoramento cessaram\", a palavra destacada exprime relação de",
        "options": {
          "A": "Modo.",
          "B": "Tempo (logo que / assim que).",
          "C": "Causa.",
          "D": "Concessão."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-07-q04",
        "number": 4,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a concordância verbal está correta segundo a norma-padrão",
        "options": {
          "A": "Tratam-se de vulnerabilidades críticas no servidor web.",
          "B": "Necessitam-se de novos protocolos de criptografia.",
          "C": "Existem diversas ferramentas automatizadas de auditoria.",
          "D": "Houveram problemas na atualização do kernel."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-07-q05",
        "number": 5,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "A palavra \"amanhecer\" é formada por derivação",
        "options": {
          "A": "Prefixal.",
          "B": "Sufixal.",
          "C": "Parassintética.",
          "D": "Regressiva."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-07-q06",
        "number": 6,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"Os auditores reviram todos os contratos antes da assinatura\", o verbo destacado é derivado de ver e está conjugado no",
        "options": {
          "A": "Pretérito perfeito do indicativo.",
          "B": "Futuro do subjuntivo.",
          "C": "Presente do indicativo.",
          "D": "Pretérito imperfeito do indicativo. --- PAGE 34 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q07",
        "number": 7,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a pontuação está plenamente adequada",
        "options": {
          "A": "Os relatórios, foram entregues dentro do prazo estipulado.",
          "B": "Se houver indícios de fraude, o controle interno notificará o Tribunal de Contas.",
          "C": "A equipe técnica analisou, os registros de acesso.",
          "D": "O servidor público deve agir com ética, e responsabilidade."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-07-q08",
        "number": 8,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que todas as palavras são proparoxítonas",
        "options": {
          "A": "Lógico, público, código, método.",
          "B": "Órgão, vírus, caráter, fórum.",
          "C": "Papel, portal, digital, legal.",
          "D": "Saúde, saída, país, juízo."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q09",
        "number": 9,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Na frase \"O gestor não explicou o porquê da paralisação do sistema\", o termo destacado grafa-se junto e com acento por atuar como",
        "options": {
          "A": "Conjunção explicativa.",
          "B": "Pronome interrogativo.",
          "C": "Substantivo (precedido de artigo).",
          "D": "Preposição seguida de pronome relativo."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-07-q10",
        "number": 10,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a colocação pronominal está INCORRETA segundo a norma culta",
        "options": {
          "A": "Em se tratando de segurança, a prevenção é prioritária.",
          "B": "Tudo se resolveu após a auditoria técnica.",
          "C": "Realizar-se-á amanhã a inspeção no datacenter.",
          "D": "Não enviou-se o relatório ao gabinete. Bloco II — Raciocínio Lógico (Questões 11 a 15)"
        },
        "correctAnswer": "D"
      },
      {
        "id": "sim-07-q11",
        "number": 11,
        "subject": "logical",
        "weight": 2,
        "prompt": "A negação lógica da proposição \"O firewall está ativo e a porta 22 está fechada\" é",
        "options": {
          "A": "O firewall não está ativo e a porta 22 não está fechada.",
          "B": "O firewall não está ativo ou a porta 22 não está fechada.",
          "C": "Se o firewall não está ativo, então a porta 22 está aberta.",
          "D": "O firewall está inativo e a porta 22 está fechada."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-07-q12",
        "number": 12,
        "subject": "logical",
        "weight": 2,
        "prompt": "Em um conjunto de 4 sistemas, os tempos médios de disponibilidade mensal foram 98%, 99%, 99% e 100%. A média aritmética e a mediana desses percentuais são, respectivamente",
        "options": {
          "A": "99% e 99%.",
          "B": "98,5% e 99%.",
          "C": "99% e 98,5%.",
          "D": "99,5% e 99%."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q13",
        "number": 13,
        "subject": "logical",
        "weight": 2,
        "prompt": "Uma sala de servidores tem formato retangular com 8 metros de comprimento por 500 centímetros de largura. A área dessa sala em metros quadrados é",
        "options": {
          "A": "40 m².",
          "B": "400 m².",
          "C": "4.000 m².",
          "D": "400.000 m²."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q14",
        "number": 14,
        "subject": "logical",
        "weight": 2,
        "prompt": "De um grupo de 6 analistas de TI e 4 contadores, deseja-se formar uma equipe de auditoria com 2 analistas de TI e 1 contador. O número de equipes distintas possíveis é",
        "options": {
          "A": "19.",
          "B": "30.",
          "C": "60.",
          "D": "120."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-07-q15",
        "number": 15,
        "subject": "logical",
        "weight": 2,
        "prompt": "Se p é Verdadeiro e q é Falso, qual das proposições abaixo possui valor lógico VERDADEIRO",
        "options": {
          "A": "p ∧ q.",
          "B": "p → q.",
          "C": "p ↔ q.",
          "D": "¬p ∨ ¬q. Bloco III — Conhecimentos Gerais do Município (Questões 16 a 25)"
        },
        "correctAnswer": "D"
      },
      {
        "id": "sim-07-q16",
        "number": 16,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A festa tradicional do Jubileu de Nossa Senhora das Dores e as celebrações religiosas históricas integram o calendário cultural de Contagem, refletindo",
        "options": {
          "A": "A religiosidade tradicional e a memória comunitária da região sede do município.",
          "B": "Um evento criado exclusivamente para exportação agrícola.",
          "C": "Uma celebração sem vínculo com a população local.",
          "D": "Um congresso técnico internacional de mineração. --- PAGE 35 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q17",
        "number": 17,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O polo logístico e industrial de Contagem beneficia-se historicamente de sua proximidade com o entroncamento ferroviário da antiga Estrada de Ferro Central do Brasil, que favoreceu",
        "options": {
          "A": "O escoamento da produção industrial e a integração logística com os portos do Sudeste.",
          "B": "A navegação marítima direta no território municipal.",
          "C": "O isolamento comercial em relação a Belo Horizonte.",
          "D": "A extinção do transporte rodoviário de cargas."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q18",
        "number": 18,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No tocante às políticas ambientais e climáticas urbanas, a arborização viária e a criação de parques lineares ao longo dos córregos de Contagem contribuem para",
        "options": {
          "A": "Redução de ilhas de calor, infiltração de águas pluviais, prevenção de alagamentos e melhoria da qualidade do ar.",
          "B": "Aumento do escoamento superficial e da erosão urbana.",
          "C": "Eliminação da biodiversidade nativa.",
          "D": "Poluição sonora e térmica nos bairros residenciais."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q19",
        "number": 19,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A Lei Orgânica do Município de Contagem estabelece que a administração municipal deve observar a publicidade dos atos oficiais, sendo vedada na publicidade institucional",
        "options": {
          "A": "A divulgação de campanhas educativas de saúde pública.",
          "B": "A inclusão de nomes, símbolos ou imagens que caracterizem promoção pessoal de autoridades ou servidores públicos.",
          "C": "A publicação de editais de concurso público.",
          "D": "A divulgação de relatórios resumidos da execução orçamentária."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-07-q20",
        "number": 20,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O desenvolvimento científico e tecnológico no âmbito municipal pode ser fomentado por meio de parcerias entre o poder público, instituições de ensino (como o CEFET-MG) e setor produtivo, visando",
        "options": {
          "A": "Inovação aplicada à gestão pública, capacitação profissional e modernização dos serviços urbanos.",
          "B": "Substituição dos concursos públicos por contratações informais.",
          "C": "Proibição de pesquisa científica nas escolas municipais.",
          "D": "Fechamento de incubadoras tecnológicas."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q21",
        "number": 21,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Sobre os aspectos físicos e climáticos de Contagem, o clima predominante no município caracteriza- se como",
        "options": {
          "A": "Tropical de altitude, com verão quente e chuvoso e inverno ameno e seco.",
          "B": "Equatorial superúmido sem estação seca.",
          "C": "Semiárido desértico com chuvas inferiores a 200 mm anuais.",
          "D": "Polar glacial."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q22",
        "number": 22,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No âmbito da educação inclusiva e cidadania, a rede municipal de ensino deve assegurar o Atendimento Educacional Especializado (AEE) aos estudantes com deficiência, transtornos globais do desenvolvimento e altas habilidades, preferencialmente",
        "options": {
          "A": "Na rede regular de ensino, promovendo acessibilidade pedagógica e arquitetônica.",
          "B": "Em regime de exclusão escolar domiciliar obrigatória.",
          "C": "Apenas em instituições privadas pagas pelas famílias.",
          "D": "Sem qualquer adaptação curricular ou tecnológica."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q23",
        "number": 23,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A Ouvidoria-Geral do Município atua como canal estratégico de participação cidadã porque",
        "options": {
          "A": "Recebe, examina e encaminha denúncias, reclamações, elogios e sugestões dos cidadãos sobre os serviços públicos municipais.",
          "B": "Substitui o Ministério Público nas ações penais.",
          "C": "Tem poder para vetar leis aprovadas pela Câmara Municipal.",
          "D": "Atende exclusivamente fornecedores estrangeiros."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q24",
        "number": 24,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A integração econômica entre Contagem e os municípios vizinhos da Região Metropolitana de Belo Horizonte (como Betim, Ribeirão das Neves, Ibirité e Esmeraldas) manifesta-se",
        "options": {
          "A": "Nos fluxos pendulares diários de trabalhadores, estudantes, bens e serviços compartilhados.",
          "B": "Na existência de barreiras alfandegárias entre os municípios.",
          "C": "Na adoção de moedas locais distintas.",
          "D": "Na proibição de convênios intermunicipais de saúde e transporte. --- PAGE 36 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q25",
        "number": 25,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O tombamento de bens históricos e culturais pelo poder público municipal tem como efeito jurídico principal",
        "options": {
          "A": "Proteger o bem de valor histórico, artístico ou cultural contra destruição ou descaracterização, preservando a memória coletiva.",
          "B": "Transferir automaticamente a propriedade privada para empresas estrangeiras.",
          "C": "Autorizar a demolição imediata do imóvel protegido.",
          "D": "Isentar o município do dever de fiscalizar o patrimônio cultural. Bloco IV — Conhecimentos Específicos (Questões 26 a 45)"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q26",
        "number": 26,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na amostragem estatística sistemática, para selecionar uma amostra de 50 contratos a partir de uma população ordenada de 1.000 contratos, o intervalo de seleção k será igual a",
        "options": {
          "A": "10.",
          "B": "20.",
          "C": "50.",
          "D": "200."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-07-q27",
        "number": 27,
        "subject": "specific",
        "weight": 3,
        "prompt": "Sobre os conselhos gestores de políticas públicas no Brasil, sua natureza deliberativa significa que possuem competência legal para",
        "options": {
          "A": "Apenas emitir opiniões não vinculantes sem participar da formulação.",
          "B": "Decidir, aprovar planos, diretrizes e fiscalizar a execução e os fundos da respectiva política setorial.",
          "C": "Substituir o Prefeito na nomeação de secretários municipais.",
          "D": "Julgar processos criminais de servidores."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-07-q28",
        "number": 28,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na ITIL 4, a prática que garante que riscos sejam devidamente avaliados, autorizando alterações para prosseguir e gerenciando o cronograma de mudanças denomina-se",
        "options": {
          "A": "Gerenciamento de Incidentes.",
          "B": "Habilitação de Mudança (Change Enablement).",
          "C": "Gerenciamento de Problemas.",
          "D": "Central de Serviços."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-07-q29",
        "number": 29,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em auditoria de redes e infraestrutura, o exame das regras de um firewall de borda deve apontar como não conformidade crítica",
        "options": {
          "A": "A adoção da política padrão de bloqueio implícito (default deny).",
          "B": "A existência de regras permissivas amplas do tipo any-to-any em portas administrativas sensíveis (como RDP 3389 ou SSH 22) expostas à internet.",
          "C": "A segmentação entre rede interna e DMZ.",
          "D": "O registro centralizado de logs de tráfego negado."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-07-q30",
        "number": 30,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na gestão de vulnerabilidades, a escala padronizada internacionalmente utilizada para pontuar a gravidade técnica de vulnerabilidades de software (de 0,0 a 10,0) é o",
        "options": {
          "A": "CVSS (Common Vulnerability Scoring System).",
          "B": "RPO.",
          "C": "MTBF.",
          "D": "SLA."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q31",
        "number": 31,
        "subject": "specific",
        "weight": 3,
        "prompt": "A tecnologia de rede que permite que múltiplos dispositivos em uma rede local privada compartilhem um ou poucos endereços IPv4 públicos ao acessar a internet mediante tradução de endereços e portas denomina-se",
        "options": {
          "A": "DNS.",
          "B": "NAT (Network Address Translation).",
          "C": "VLAN.",
          "D": "SNMP."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-07-q32",
        "number": 32,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em segurança em computação em nuvem, o CASB (Cloud Access Security Broker) atua como",
        "options": {
          "A": "Um ponto de aplicação de políticas de segurança posicionado entre os usuários/órgão e os provedores de serviços em nuvem para visibilidade, conformidade e proteção de dados.",
          "B": "Um cabo físico de fibra óptica submarina.",
          "C": "Um sistema operacional de código aberto para roteadores domésticos.",
          "D": "Uma linguagem de consulta para bancos NoSQL."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q33",
        "number": 33,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a LGPD (Art. 46), os agentes de tratamento devem adotar medidas de segurança, técnicas e administrativas aptas a proteger os dados pessoais de acessos não autorizados e de situações acidentais ou ilícitas, observando a privacidade desde a concepção do produto ou serviço, conceito conhecido como",
        "options": {
          "A": "Privacy by Design (Privacidade desde a Concepção).",
          "B": "Open Data irrestrito.",
          "C": "Vendor Lock-in.",
          "D": "Shadow IT. --- PAGE 37 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q34",
        "number": 34,
        "subject": "specific",
        "weight": 3,
        "prompt": "No desenvolvimento seguro de aplicações web, a vulnerabilidade que ocorre quando dados não confiáveis enviados pelo usuário são concatenados diretamente em comandos enviados ao interpretador do banco de dados, permitindo leitura ou alteração indevida de registros, é o",
        "options": {
          "A": "Cross-Site Request Forgery (CSRF).",
          "B": "SQL Injection (Injeção de SQL).",
          "C": "Denial of Service físico.",
          "D": "Buffer overflow de hardware."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-07-q35",
        "number": 35,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em Engenharia de Software, os testes realizados após alterações ou correções no código para garantir que as funcionalidades existentes continuam operando sem novos defeitos introduzidos denominam-se testes de",
        "options": {
          "A": "Carga extrema.",
          "B": "Regressão.",
          "C": "Usabilidade visual.",
          "D": "Aceitação alfa."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-07-q36",
        "number": 36,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em bancos de dados relacionais, os gatilhos programados para serem executados automaticamente pelo SGBD em resposta a eventos específicos (INSERT, UPDATE, DELETE) em uma tabela denominam- se",
        "options": {
          "A": "Views materializadas.",
          "B": "Triggers.",
          "C": "Índices hash.",
          "D": "Chaves candidatas."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-07-q37",
        "number": 37,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na arquitetura de computadores, a memória volátil de altíssima velocidade integrada ao processador para reduzir o tempo médio de acesso aos dados frequentemente requisitados da memória principal é a memória",
        "options": {
          "A": "Cache (L1, L2, L3).",
          "B": "Magnética em fita LTO.",
          "C": "Óptica Blu-ray.",
          "D": "ROM BIOS."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q38",
        "number": 38,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em ambientes de alta disponibilidade, o componente que distribui requisições de entrada entre vários servidores de aplicação saudáveis, realizando verificações periódicas de integridade (health checks), é o",
        "options": {
          "A": "Proxy reverso / Balanceador de Carga (Load Balancer).",
          "B": "Servidor DHCP secundário.",
          "C": "Switch não gerenciável.",
          "D": "Servidor NTP."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q39",
        "number": 39,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na camada de transporte TCP/IP, o protocolo UDP (User Datagram Protocol) é preferido em aplicações como streaming de áudio/vídeo e consultas DNS porque",
        "options": {
          "A": "Realiza retransmissão garantida e controle complexo de congestionamento.",
          "B": "Não estabelece conexão prévia, possui cabeçalho reduzido e oferece baixa latência sem sobrecarga de controle de fluxo.",
          "C": "Criptografa nativamente todos os pacotes na camada 4.",
          "D": "Opera apenas em redes locais sem roteamento IP."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-07-q40",
        "number": 40,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em Ciência de Dados, a técnica que combina estatística, programação e análise visual para explorar grandes volumes de dados e comunicar achados de auditoria por meio de gráficos e painéis interativos denomina-se",
        "options": {
          "A": "Virtualização de armazenamento.",
          "B": "Analytics e Visualização de Dados (Data Storytelling).",
          "C": "Hardening de kernel.",
          "D": "Roteamento dinâmico BGP."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-07-q41",
        "number": 41,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na gestão de continuidade de serviços de TI, a Análise de Impacto nos Negócios (BIA — Business Impact Analysis) tem como objetivo principal",
        "options": {
          "A": "Identificar funções críticas de negócio, avaliar impactos financeiros e operacionais de interrupções e definir requisitos de recuperação (RTO e RPO).",
          "B": "Codificar páginas web em HTML.",
          "C": "Substituir o contrato de manutenção de ar-condicionado.",
          "D": "Realizar inventário de cabos de rede."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q42",
        "number": 42,
        "subject": "specific",
        "weight": 3,
        "prompt": "Segundo a Lei nº 14.133/2021, a gestão e a fiscalização de contratos administrativos visam acompanhar e fiscalizar o fiel cumprimento das cláusulas avençadas, devendo o fiscal anotar em registro próprio todas as ocorrências relacionadas à execução do contrato e",
        "options": {
          "A": "Ignorar atrasos inferiores a 60 dias.",
          "B": "Determinar o que for necessário para a regularização das faltas ou dos defeitos observados, informando seus superiores quando a decisão ultrapassar sua competência.",
          "C": "Aplicar diretamente pena de inidoneidade sem processo administrativo.",
          "D": "Alterar o valor global do contrato verbalmente. --- PAGE 38 ---"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-07-q43",
        "number": 43,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a Lei do Governo Digital (Lei nº 14.129/2021), o instrumento digital que consolida o histórico das solicitações e atendimentos prestados ao cidadão nos serviços públicos digitais denomina-se",
        "options": {
          "A": "Base Nacional de Serviços Públicos e Carta de Serviços ao Usuário.",
          "B": "Diário Oficial impresso exclusivo.",
          "C": "Cadastro Nacional de Empresas Inidôneas.",
          "D": "Plano Diretor de Obras."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-07-q44",
        "number": 44,
        "subject": "specific",
        "weight": 3,
        "prompt": "De acordo com o Marco Civil da Internet (Lei nº 12.965/2014), o provedor de aplicações de internet constituído na forma de pessoa jurídica e que exerça essa atividade de forma organizada, profissionalmente e com fins econômicos deverá manter os respectivos registros de acesso a aplicações de internet, sob sigilo, pelo prazo de",
        "options": {
          "A": "3 meses.",
          "B": "6 meses.",
          "C": "1 ano.",
          "D": "3 anos."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-07-q45",
        "number": 45,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na elaboração de diagnósticos de controles internos de TI, a constatação de que senhas de banco de dados estão armazenadas em texto claro (hardcoded) dentro do código-fonte da aplicação representa uma falha grave de",
        "options": {
          "A": "Disponibilidade física.",
          "B": "Desenvolvimento seguro e gestão de credenciais/segredos.",
          "C": "Ergonomia de interface.",
          "D": "Capacidade de armazenamento em fita."
        },
        "correctAnswer": "B"
      }
    ],
    "discursive": [
      {
        "id": "sim-07-d1",
        "prompt": "Explique os conceitos de DevSecOps e Integração/Entrega Contínua (CI/CD), destacando dois controles automatizados de segurança que devem ser auditados nesse pipeline.",
        "answerKey": "A abordagem DevSecOps integra práticas e controles de segurança desde as fases iniciais do desenvolvimento de software até a operação, automatizando verificações no pipeline de Integração Contínua (CI) e Entrega Contínua (CD). Em uma auditoria de TI, devem-se verificar controles como a análise estática de segurança de código-fonte (SAST) e a varredura automatizada de dependências e imagens de contêineres (SCA), bloqueando automaticamente builds com vulnerabilidades críticas antes da promoção ao ambiente de produção."
      },
      {
        "id": "sim-07-d2",
        "prompt": "Discorra sobre os prazos de guarda de registros previstos no Marco Civil da Internet (Lei nº 12.965/2014) e sua importância para a rastreabilidade e apuração de incidentes cibernéticos.",
        "answerKey": "O Marco Civil da Internet (Lei nº 12.965/2014) estabelece o dever de guarda sigilosa dos registros de conexão pelo prazo de 1 ano pelos provedores de conexão, e dos registros de acesso a aplicações de internet pelo prazo de 6 meses pelos provedores de aplicações. Tais registros constituem evidências digitais essenciais para garantir a rastreabilidade de acessos, subsidiar perícias técnicas e permitir a identificação da autoria em investigações de crimes e incidentes cibernéticos mediante ordem judicial."
      }
    ]
  },
  {
    "id": "sim-08",
    "title": "AUDITORIA DE FRAUDES, GESTÃO DE RISCOS E LEGISLAÇÃO DIGITAL",
    "questions": [
      {
        "id": "sim-08-q01",
        "number": 1,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "No trecho \"O auditor cujo parecer fundamentou a decisão recebeu elogios\", o pronome destacado liga duas orações e concorda em gênero e número com",
        "options": {
          "A": "Auditor.",
          "B": "Parecer.",
          "C": "Decisão.",
          "D": "Elogios."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q02",
        "number": 2,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a crase está corretamente empregada",
        "options": {
          "A": "O servidor dedicou-se à elaboração do plano de contingência.",
          "B": "O acesso é permitido à todos os analistas.",
          "C": "O relatório foi redigido à lápis.",
          "D": "A auditoria iniciou-se à partir de janeiro."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q03",
        "number": 3,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"Não só o banco de dados estava desprotegido, mas também os backups careciam de criptografia\", a expressão destacada introduz ideia de",
        "options": {
          "A": "Oposição.",
          "B": "Adição.",
          "C": "Alternância.",
          "D": "Explicação."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q04",
        "number": 4,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a concordância nominal está INCORRETA",
        "options": {
          "A": "Os técnicos estavam quites com suas obrigações funcionais.",
          "B": "É proibida entrada de visitantes sem identificação.",
          "C": "Seguem inclusos os anexos e as certidões.",
          "D": "Havia menos falhas no novo ambiente homologado."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q05",
        "number": 5,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "A palavra \"passatempo\" é formada por",
        "options": {
          "A": "Composição por justaposição.",
          "B": "Composição por aglutinação.",
          "C": "Derivação parassintética.",
          "D": "Derivação prefixal e sufixal."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q06",
        "number": 6,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Transpondo \"Arquivaram-se os processos irregulares\" para a voz passiva analítica, obtém-se",
        "options": {
          "A": "Os processos irregulares foram arquivados.",
          "B": "Os processos irregulares eram arquivados.",
          "C": "Arquivaram os processos irregulares.",
          "D": "Os processos irregulares serão arquivados."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q07",
        "number": 7,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que todas as palavras estão acentuadas corretamente",
        "options": {
          "A": "Idéia, assembléia, heróico, jibóia.",
          "B": "Ideia, assembleia, heroico, jiboia.",
          "C": "Idéia, assembleia, heroico, jibóia.",
          "D": "Ideia, assembléia, heróico, jiboia."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q08",
        "number": 8,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"Os auditores intervieram na contratação antes do pagamento\", o verbo intervir (derivado de vir) está conjugado no",
        "options": {
          "A": "Pretérito perfeito do indicativo.",
          "B": "Presente do indicativo.",
          "C": "Futuro do presente do indicativo.",
          "D": "Imperfeito do subjuntivo."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q09",
        "number": 9,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que o emprego da vírgula está correto",
        "options": {
          "A": "A controladoria municipal, órgão de controle interno fiscaliza os contratos.",
          "B": "A controladoria municipal, órgão de controle interno, fiscaliza os contratos.",
          "C": "A controladoria municipal órgão de controle interno, fiscaliza os contratos.",
          "D": "A controladoria, municipal órgão de controle interno fiscaliza os contratos."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q10",
        "number": 10,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"O servidor faltou com a verdade no depoimento\" (em vez de dizer \"mentiu\"), empregou-se a figura de linguagem denominada",
        "options": {
          "A": "Hipérbole.",
          "B": "Eufemismo.",
          "C": "Antítese.",
          "D": "Onomatopeia. --- PAGE 40 --- Bloco II — Raciocínio Lógico (Questões 11 a 15)"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q11",
        "number": 11,
        "subject": "logical",
        "weight": 2,
        "prompt": "Considere a implicação lógica: \"Se o relatório é aprovado, então o pagamento é liberado.\" Sabendo que o pagamento não foi liberado, conclui-se logicamente (Modus Tollens) que",
        "options": {
          "A": "O relatório foi aprovado.",
          "B": "O relatório não foi aprovado.",
          "C": "O sistema falhou.",
          "D": "O pagamento será liberado amanhã."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q12",
        "number": 12,
        "subject": "logical",
        "weight": 2,
        "prompt": "Uma tarefa de auditoria pode ser concluída por 8 auditores em 15 dias. Caso a equipe seja ampliada para 12 auditores com a mesma produtividade, em quantos dias a tarefa será concluída",
        "options": {
          "A": "8 dias.",
          "B": "10 dias.",
          "C": "12 dias.",
          "D": "22,5 dias."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q13",
        "number": 13,
        "subject": "logical",
        "weight": 2,
        "prompt": "Em uma planilha de auditoria, a soma de três valores consecutivos inteiros é 72. O maior desses três valores é",
        "options": {
          "A": "23.",
          "B": "24.",
          "C": "25.",
          "D": "26."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-08-q14",
        "number": 14,
        "subject": "logical",
        "weight": 2,
        "prompt": "Qual a probabilidade de, ao lançar um dado comum de 6 faces, obter um número primo",
        "options": {
          "A": "1/6.",
          "B": "1/3.",
          "C": "1/2.",
          "D": "2/3."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-08-q15",
        "number": 15,
        "subject": "logical",
        "weight": 2,
        "prompt": "Dados os conjuntos A = {x ∈ ℕ | x ≤ 4} e B = {x ∈ ℕ | 2 ≤ x < 6}, a interseção A ∩ B é",
        "options": {
          "A": "{2, 3, 4}.",
          "B": "{1, 2, 3, 4, 5}.",
          "C": "{0, 1}.",
          "D": "{5}. Bloco III — Conhecimentos Gerais do Município (Questões 16 a 25)"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q16",
        "number": 16,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Sobre o patrimônio histórico-cultural de Contagem, o Espaço Popular e a Praça da Jabuticaba localizam-se na região central (Sede) e servem como",
        "options": {
          "A": "Polos de convivência cidadã, eventos culturais, feiras e manifestações artísticas do município.",
          "B": "Áreas restritas de segurança militar federal.",
          "C": "Terminais portuários de carga pesada.",
          "D": "Campos de extração mineral ativa."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q17",
        "number": 17,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O Estatuto dos Servidores Públicos do Município de Contagem rege o regime jurídico estatutário dos ocupantes de cargos efetivos, estabelecendo que a investidura em cargo público efetivo depende de",
        "options": {
          "A": "Aprovação prévia em concurso público de provas ou de provas e títulos, de acordo com a natureza e a complexidade do cargo.",
          "B": "Indicação política exclusiva sem avaliação objetiva.",
          "C": "Hereditariedade familiar.",
          "D": "Sorteio público entre moradores locais."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q18",
        "number": 18,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No âmbito da saúde e vigilância sanitária municipal, a fiscalização de estabelecimentos comerciais, industriais e de serviços de saúde pelo Município visa",
        "options": {
          "A": "Eliminar, diminuir ou prevenir riscos à saúde da população e intervir nos problemas sanitários decorrentes do meio ambiente e da circulação de bens.",
          "B": "Substituir a receita federal na cobrança de imposto de renda.",
          "C": "Proibir o funcionamento de farmácias e hospitais.",
          "D": "Isentar indústrias alimentícias de qualquer controle higiênico."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q19",
        "number": 19,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A arborização e a recuperação da cobertura vegetal na bacia de Vargem das Flores são vitais para Contagem e a Região Metropolitana de Belo Horizonte porque",
        "options": {
          "A": "Protegem a qualidade e a recarga hídrica do reservatório que abastece centenas de milhares de habitantes da RMBH.",
          "B": "Impedem a captação de água potável para a população.",
          "C": "Destinam a lagoa exclusivamente à navegação de navios cargueiros.",
          "D": "Eliminam a fauna silvestre da região. --- PAGE 41 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q20",
        "number": 20,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No tocante aos direitos humanos e igualdade racial, o reconhecimento oficial e o apoio institucional às comunidades tradicionais (como a Comunidade dos Arturos) materializam o princípio constitucional de",
        "options": {
          "A": "Proteção às manifestações das culturas populares, indígenas e afro-brasileiras e valorização do patrimônio imaterial.",
          "B": "Censura prévia às expressões religiosas tradicionais.",
          "C": "Padronização cultural forçada sem diversidade.",
          "D": "Extinção das políticas afirmativas municipais."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q21",
        "number": 21,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Sobre os indicadores econômicos municipais, o Produto Interno Bruto (PIB) de Contagem figura historicamente entre os maiores de Minas Gerais em razão da combinação entre",
        "options": {
          "A": "Parque industrial diversificado (metalurgia, alimentos, logística, química, eletroeletrônica) e forte setor de serviços e comércio.",
          "B": "Monocultura exclusiva de cacau.",
          "C": "Turismo de praia e pesca oceânica.",
          "D": "Extração exclusiva de diamantes."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q22",
        "number": 22,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A fiscalização do cumprimento da Lei de Responsabilidade Fiscal (LRF) nos municípios envolve o acompanhamento da Receita Corrente Líquida (RCL) e dos limites de gastos com pessoal, visando assegurar",
        "options": {
          "A": "O equilíbrio das contas públicas, a transparência fiscal e a prevenção de déficits estruturais insustentáveis.",
          "B": "O endividamento ilimitado em final de mandato.",
          "C": "A dispensa de prestação de contas à Câmara Municipal.",
          "D": "O sigilo das despesas com folha de pagamento."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q23",
        "number": 23,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No campo da educação profissional e tecnológica, a qualificação de jovens e trabalhadores em Contagem articula-se com a demanda do parque produtivo local por meio de",
        "options": {
          "A": "Escolas técnicas, institutos federais, sistema S e programas municipais de qualificação profissional e inclusão digital.",
          "B": "Proibição de cursos na área de tecnologia da informação.",
          "C": "Restrição do ensino médio apenas a residentes de outros estados.",
          "D": "Eliminação de estágios supervisionados."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q24",
        "number": 24,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A participação do cidadão na elaboração do orçamento municipal por meio do Orçamento Participativo ou consultas públicas digitais fortalece a democracia porque",
        "options": {
          "A": "Permite que a população opine diretamente sobre prioridades de investimentos nos bairros e regionais.",
          "B": "Elimina a necessidade de votação da lei orçamentária pela Câmara de Vereadores.",
          "C": "Transfere a arrecadação de tributos para associações privadas.",
          "D": "Dispensa o controle interno sobre a execução das obras."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q25",
        "number": 25,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O símbolo municipal do Brasão de Armas de Contagem reúne elementos heráldicos que representam",
        "options": {
          "A": "A história colonial do registro fiscal, a pujança industrial, o trabalho e a autonomia político- administrativa do município.",
          "B": "Apenas a bandeira de países estrangeiros.",
          "C": "Exclusivamente a atividade pesqueira marítima.",
          "D": "Símbolos partidários transitórios. Bloco IV — Conhecimentos Específicos (Questões 26 a 45)"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q26",
        "number": 26,
        "subject": "specific",
        "weight": 3,
        "prompt": "Nas atividades de detecção de fraude em auditoria governamental, os três elementos do clássico \"Triângulo da Fraude\" (Donald Cressey) são",
        "options": {
          "A": "Pressão (incentivo), Oportunidade e Racionalização.",
          "B": "Confidencialidade, Integridade e Disponibilidade.",
          "C": "Legalidade, Impessoalidade e Moralidade.",
          "D": "Planejamento, Execução e Relatório."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q27",
        "number": 27,
        "subject": "specific",
        "weight": 3,
        "prompt": "Quando o auditor interno emite opinião sobre a adequação geral das demonstrações e controles internos sem identificar distorções relevantes, tem-se o relatório/parecer",
        "options": {
          "A": "Adverso.",
          "B": "Sem ressalvas (limpo).",
          "C": "Com abstenção de opinião.",
          "D": "Com ressalvas graves. --- PAGE 42 ---"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q28",
        "number": 28,
        "subject": "specific",
        "weight": 3,
        "prompt": "Sobre o federalismo e a descentralização de políticas públicas no Brasil, a municipalização de serviços sociais (como atenção básica à saúde e ensino fundamental) tem como fundamento",
        "options": {
          "A": "Aproximar a gestão e a prestação dos serviços públicos das necessidades locais do cidadão, sob cooperação federativa.",
          "B": "Isentar a União e os Estados de qualquer cofinanciamento constitucional.",
          "C": "Extinguir os conselhos municipais de controle social.",
          "D": "Centralizar todas as decisões operacionais em Brasília."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q29",
        "number": 29,
        "subject": "specific",
        "weight": 3,
        "prompt": "No COBIT 2019, o domínio voltado ao monitoramento contínuo do desempenho, da conformidade e do sistema de controle interno de I&T é o",
        "options": {
          "A": "APO.",
          "B": "BAI.",
          "C": "DSS.",
          "D": "MEA (Monitorar, Avaliar e Analisar)."
        },
        "correctAnswer": "D"
      },
      {
        "id": "sim-08-q30",
        "number": 30,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na auditoria de aplicativos e sistemas corporativos, o controle de entrada de dados que verifica se um CPF digitado possui 11 dígitos numéricos e dígitos verificadores matematicamente válidos classifica-se como",
        "options": {
          "A": "Controle detectivo pós-processamento.",
          "B": "Controle preventivo de validação de entrada (edit check).",
          "C": "Controle corretivo de recuperação de desastres.",
          "D": "Controle físico de perímetro."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q31",
        "number": 31,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na norma ABNT NBR ISO/IEC 27001, o ciclo de melhoria contínua aplicado ao Sistema de Gestão de Segurança da Informação (SGSI) segue a metodologia",
        "options": {
          "A": "PDCA (Plan, Do, Check, Act).",
          "B": "Waterfall rígido sem revisão.",
          "C": "FIFO (First In, First Out).",
          "D": "LIFO."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q32",
        "number": 32,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em segurança de dispositivos móveis (MDM — Mobile Device Management), a funcionalidade que permite apagar remotamente todos os dados corporativos de um smartphone ou tablet institucional em caso de perda ou roubo denomina-se",
        "options": {
          "A": "Jailbreak.",
          "B": "Remote Wipe (limpeza remota).",
          "C": "Over-the- air booting.",
          "D": "Port mirroring."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q33",
        "number": 33,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a LGPD (Art. 48), o controlador deverá comunicar à Autoridade Nacional (ANPD) e ao titular a ocorrência de incidente de segurança que possa acarretar risco ou dano relevante aos titulares",
        "options": {
          "A": "Apenas após 5 anos do ocorrido.",
          "B": "Em prazo razoável, conforme definido pela ANPD, mencionando a natureza dos dados afetados, medidas técnicas de proteção e medidas adotadas para reverter ou mitigar os efeitos.",
          "C": "Somente se houver autorização prévia da empresa invasora.",
          "D": "Nunca, pois o Poder Público é dispensado de comunicar incidentes."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q34",
        "number": 34,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na modelagem de processos de negócio com BPMN, o elemento gráfico em forma de losango utilizado para controlar a divergência ou convergência do fluxo de sequência com base em condições denomina-se",
        "options": {
          "A": "Evento de início.",
          "B": "Gateway.",
          "C": "Raia (Lane).",
          "D": "Artefato de anotação."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q35",
        "number": 35,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em APIs REST, os códigos de status HTTP da família 2xx (como 200 OK e 201 Created) e da família 4xx (como 401 Unauthorized e 403 Forbidden) indicam, respectivamente",
        "options": {
          "A": "Erro interno do servidor e redirecionamento.",
          "B": "Sucesso na requisição e erro causado pelo cliente (falha de autenticação/autorização ou requisição inválida).",
          "C": "Informação preliminar e sucesso parcial.",
          "D": "Falha de hardware e timeout de banco."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q36",
        "number": 36,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em bancos de dados relacionais, uma tabela está na Segunda Forma Normal (2FN) quando está na 1FN e",
        "options": {
          "A": "Todos os atributos não chave dependem funcionalmente da totalidade da chave primária (sem dependência parcial).",
          "B": "Não possui chaves primárias compostas em hipótese alguma.",
          "C": "Contém atributos multivalorados.",
          "D": "Está replicada em nuvem pública. --- PAGE 43 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q37",
        "number": 37,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na linguagem SQL, o comando utilizado para desfazer todas as alterações realizadas na transação atual antes de sua confirmação definitiva pertence à sublinguagem TCL e denomina-se",
        "options": {
          "A": "COMMIT.",
          "B": "ROLLBACK.",
          "C": "GRANT.",
          "D": "TRUNCATE."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q38",
        "number": 38,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em redes sem fio corporativas (WLAN), o protocolo de segurança moderno que substituiu os vulneráveis WEP e WPA/WPA2-TKIP, oferecendo criptografia individualizada de dados (SAE — Simultaneous Authentication of Equals) contra ataques de dicionário offline, é o",
        "options": {
          "A": "WEP-64.",
          "B": "WPA3.",
          "C": "Telnet Wi-Fi.",
          "D": "HTTP Plain."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q39",
        "number": 39,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em serviços de diretório corporativo (como Microsoft Active Directory / LDAP), as políticas centralizadas que permitem aplicar configurações de segurança, bloqueio de tela, complexidade de senhas e restrições de software a grupos de usuários e computadores denominam-se",
        "options": {
          "A": "GPOs (Group Policy Objects — Objetos de Diretiva de Grupo).",
          "B": "Tabelas ARP.",
          "C": "Arquivos CSV estáticos.",
          "D": "Cookies de sessão HTTP."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q40",
        "number": 40,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em Inteligência Artificial e Aprendizado de Máquina, o fenômeno em que um modelo se ajusta excessivamente aos dados de treinamento (memorizando ruídos) e perde capacidade de generalizar para novos dados reais denomina-se",
        "options": {
          "A": "Underfitting.",
          "B": "Overfitting (sobreajuste).",
          "C": "Clusterização.",
          "D": "Normalização."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q41",
        "number": 41,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na gestão de problemas (ITIL 4), um problema cuja causa-raiz já foi identificada e para o qual existe uma solução de contorno (workaround) ou correção permanente documentada passa a ser registrado no banco de dados de",
        "options": {
          "A": "Erros Conhecidos (Known Error Database — KEDB).",
          "B": "Contratos encerrados.",
          "C": "Usuários desligados.",
          "D": "Ativos descartados."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q42",
        "number": 42,
        "subject": "specific",
        "weight": 3,
        "prompt": "Segundo a Lei nº 14.133/2021, a duração dos contratos de serviços e fornecimentos contínuos (como links de dados, suporte técnico e serviços em nuvem) poderá ser prorrogada sucessivamente, respeitada a vigência máxima decenal (até 10 anos), desde que haja previsão no edital e que a autoridade competente ateste que",
        "options": {
          "A": "As condições e os preços permanecem vantajosos para a Administração, permitida a negociação com o contratado ou a extinção contratual sem ônus.",
          "B": "Não houve qualquer fiscalização técnica no período anterior.",
          "C": "O fornecedor aumente o preço acima da inflação livremente.",
          "D": "A contratação dispense dotação orçamentária."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q43",
        "number": 43,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a Lei de Acesso à Informação (Lei nº 12.527/2011), o prazo máximo de restrição de acesso à informação classificada no grau reservada é de",
        "options": {
          "A": "2 anos.",
          "B": "5 anos.",
          "C": "15 anos.",
          "D": "25 anos."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-08-q44",
        "number": 44,
        "subject": "specific",
        "weight": 3,
        "prompt": "No Código Penal Brasileiro (Art. 155, § 4º-B), subtrair coisa alheia móvel mediante fraude cometida por meio de dispositivo eletrônico ou informático, conectado ou não à rede de computadores, com ou sem a violação de mecanismo de segurança ou a utilização de programa malicioso, configura o crime de",
        "options": {
          "A": "Furto qualificado mediante fraude eletrônica.",
          "B": "Apropriação indébita simples.",
          "C": "Difamação cibernética.",
          "D": "Exercício arbitrário das próprias razões."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-08-q45",
        "number": 45,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em avaliações de conformidade e perícias de TI, o princípio que assegura que o método pericial aplicado pode ser repetido por outro perito independente sobre a mesma cópia bit-a-bit da evidência produzindo idêntico resultado denomina-se",
        "options": {
          "A": "Reprodutibilidade e auditabilidade pericial.",
          "B": "Subjetividade interpretativa.",
          "C": "Discricionariedade administrativa.",
          "D": "Improvisação técnica. --- PAGE 44 ---"
        },
        "correctAnswer": "A"
      }
    ],
    "discursive": [
      {
        "id": "sim-08-d1",
        "prompt": "Explique os três elementos do Triângulo da Fraude (pressão, oportunidade e racionalização) e demonstre como a auditoria interna de TI atua sobre o elemento \"oportunidade\".",
        "answerKey": "O Triângulo da Fraude sustenta que atos fraudulentos decorrem da convergência entre pressão (necessidade ou incentivo financeiro/pessoal), oportunidade (falhas nos controles internos que permitem cometer e ocultar o ato) e racionalização (justificativa moral do agente). A auditoria interna de TI atua diretamente na eliminação das oportunidades por meio da avaliação e fortalecimento de controles preventivos e detectivos, como segregação de funções, revisão de privilégios, dupla aprovação e trilhas de auditoria imutáveis."
      },
      {
        "id": "sim-08-d2",
        "prompt": "Discorra sobre os cuidados essenciais na contratação e fiscalização de serviços de computação em nuvem pela Administração Pública à luz da Lei nº 14.133/2021 e da segurança da informação.",
        "answerKey": "Nas contratações de computação em nuvem regidas pela Lei nº 14.133/2021, o Estudo Técnico Preliminar e o Termo de Referência devem delimitar a matriz de responsabilidade compartilhada, exigir cláusulas objetivas de SLA e segurança (criptografia em trânsito e repouso, conformidade com a LGPD e localização jurisdicional dos dados) e assegurar mecanismos de portabilidade para mitigar o risco de dependência tecnológica (vendor lock-in). Durante a execução, a fiscalização técnica deve monitorar continuamente consumo, disponibilidade e logs de acesso."
      }
    ]
  },
  {
    "id": "sim-09",
    "title": "AUDITORIA OPERACIONAL, QUALIDADE DE SOFTWARE E TRANSPARÊNCIA",
    "questions": [
      {
        "id": "sim-09-q01",
        "number": 1,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"A auditoria foi concluída, porquanto todas as evidências foram validadas\", a conjunção destacada estabelece relação de",
        "options": {
          "A": "Oposição.",
          "B": "Explicação / Causa.",
          "C": "Concessão.",
          "D": "Alternância."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-09-q02",
        "number": 2,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que o emprego do sinal indicativo da crase está correto",
        "options": {
          "A": "O parecer foi enviado à todos os secretários.",
          "B": "O técnico voltou à sala de monitoramento após o almoço.",
          "C": "O contrato refere-se à serviços de nuvem.",
          "D": "A reunião foi adiada para à próxima semana."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-09-q03",
        "number": 3,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a concordância verbal está INCORRETA segundo a norma culta",
        "options": {
          "A": "Mais de um analista revisou o código-fonte.",
          "B": "Faz dez anos que o sistema legado foi implantado.",
          "C": "Alugam-se equipamentos de alta disponibilidade.",
          "D": "Haviam muitos usuários conectados simultaneamente no portal. --- PAGE 45 ---"
        },
        "correctAnswer": "D"
      },
      {
        "id": "sim-09-q04",
        "number": 4,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "No período \"É fundamental que os controles internos sejam monitorados\", a oração destacada exerce função sintática de",
        "options": {
          "A": "Objeto direto.",
          "B": "Sujeito (oração subordinada substantiva subjetiva).",
          "C": "Complemento nominal.",
          "D": "Aposto."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-09-q05",
        "number": 5,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Na palavra \"deslealdade\", o processo de formação identificado é",
        "options": {
          "A": "Derivação parassintética.",
          "B": "Derivação prefixal e sufixal.",
          "C": "Composição por aglutinação.",
          "D": "Derivação regressiva."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-09-q06",
        "number": 6,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a regência verbal está de acordo com a norma-padrão",
        "options": {
          "A": "O plano diretor obedece os princípios da governança de TI.",
          "B": "O plano diretor obedece aos princípios da governança de TI.",
          "C": "O auditor esqueceu do relatório na sala.",
          "D": "O sistema implica em altos custos de manutenção."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-09-q07",
        "number": 7,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que o uso do pronome oblíquo átono respeita a norma culta",
        "options": {
          "A": "Me entregaram o parecer técnico pela manhã.",
          "B": "Jamais omita-se diante de irregularidades administrativas.",
          "C": "Os relatórios que enviaram-nos estavam completos.",
          "D": "Entregou-se o laudo pericial à autoridade competente."
        },
        "correctAnswer": "D"
      },
      {
        "id": "sim-09-q08",
        "number": 8,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que todas as palavras são acentuadas pela regra das paroxítonas terminadas em ditongo crescente",
        "options": {
          "A": "Séries, história, água, evidência.",
          "B": "Público, lógico, técnico, código.",
          "C": "Café, cipó, também, porém.",
          "D": "Saúde, país, saída, baú."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q09",
        "number": 9,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"Os auditores trabalharam durante a madrugada; conseguinte, o relatório ficou pronto\", para manter a correção da locução conjuntiva conclusiva, deve-se empregar",
        "options": {
          "A": "Por conseguinte.",
          "B": "Em conseguinte.",
          "C": "A conseguinte.",
          "D": "De conseguinte."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q10",
        "number": 10,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a frase em que a vírgula foi empregada para separar orações coordenadas assindéticas",
        "options": {
          "A": "Coletamos os dados, analisamos os logs, redigimos o relatório.",
          "B": "Auditores, mantenham o sigilo profissional.",
          "C": "O sistema, que é crítico, possui redundância total.",
          "D": "Ontem, realizamos testes de intrusão. Bloco II — Raciocínio Lógico (Questões 11 a 15)"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q11",
        "number": 11,
        "subject": "logical",
        "weight": 2,
        "prompt": "A negação lógica de \"Nenhum contrato foi assinado sem parecer técnico\" é",
        "options": {
          "A": "Todo contrato foi assinado sem parecer técnico.",
          "B": "Algum contrato foi assinado sem parecer técnico.",
          "C": "Nenhum contrato foi assinado com parecer técnico.",
          "D": "Todo contrato foi assinado com parecer técnico."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-09-q12",
        "number": 12,
        "subject": "logical",
        "weight": 2,
        "prompt": "Em um departamento de TI, 12 profissionais conhecem Linux, 10 conhecem Windows Server e 4 conhecem ambos os sistemas. Quantos profissionais conhecem apenas um desses dois sistemas",
        "options": {
          "A": "14.",
          "B": "18.",
          "C": "22.",
          "D": "26."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q13",
        "number": 13,
        "subject": "logical",
        "weight": 2,
        "prompt": "Um lote de 420 processos eletrônicos será distribuído entre dois auditores na razão inversa de suas idades, que são 30 anos e 40 anos. Quantos processos caberão ao auditor mais jovem",
        "options": {
          "A": "180.",
          "B": "210.",
          "C": "240.",
          "D": "280."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-09-q14",
        "number": 14,
        "subject": "logical",
        "weight": 2,
        "prompt": "Quantas senhas distintas de 4 algarismos distintos podem ser formadas utilizando-se apenas os dígitos ímpares {1, 3, 5, 7, 9}",
        "options": {
          "A": "60.",
          "B": "120.",
          "C": "240.",
          "D": "625. --- PAGE 46 ---"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-09-q15",
        "number": 15,
        "subject": "logical",
        "weight": 2,
        "prompt": "Considere a tabela-verdade da disjunção exclusiva (p ⊻ q). Ela assume valor lógico FALSO quando",
        "options": {
          "A": "p e q possuem valores lógicos iguais (ambos V ou ambos F).",
          "B": "p é V e q é F.",
          "C": "p é F e q é V.",
          "D": "p e q possuem valores lógicos opostos. Bloco III — Conhecimentos Gerais do Município (Questões 16 a 25)"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q16",
        "number": 16,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A posição geográfica de Contagem na porção centro-sul de Minas Gerais integra o eixo econômico do chamado \"Quadrilátero Ferrífero\" e da Região Metropolitana de Belo Horizonte, destacando-se historicamente como",
        "options": {
          "A": "Entroncamento rodoferroviário e centro industrial-logístico estratégico para a distribuição de mercadorias no Estado.",
          "B": "Zona exclusivamente agrícola voltada à fruticultura tropical.",
          "C": "Polo pesqueiro fluvial no Rio São Francisco.",
          "D": "Estância hidromineral isolada no Sul de Minas."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q17",
        "number": 17,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No âmbito da gestão ambiental municipal, o Conselho Municipal de Meio Ambiente (COMAM) atua como órgão colegiado com atribuição de",
        "options": {
          "A": "Deliberar sobre diretrizes ambientais, normas técnicas locais e processos de licenciamento ambiental de impacto local.",
          "B": "Julgar ações penais federais por crimes ambientais internacionais.",
          "C": "Revogar o Código Florestal Brasileiro.",
          "D": "Gerir exclusivamente o transporte aéreo metropolitano."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q18",
        "number": 18,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A evolução urbana de Contagem ao longo das últimas décadas exigiu políticas integradas de habitação e regularização fundiária urbana (REURB), que têm por finalidade",
        "options": {
          "A": "Garantir segurança jurídica da posse, titulação, urbanização e inclusão socioespacial de núcleos urbanos informais consolidados.",
          "B": "Promover a remoção indiscriminada de bairros históricos sem alternativa habitacional.",
          "C": "Privatizar as vias públicas municipais.",
          "D": "Eliminar o imposto predial e territorial urbano."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q19",
        "number": 19,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Sobre a cultura e as artes em Contagem, a política municipal de fomento cultural (por meio de fundos municipais e leis de incentivo) busca",
        "options": {
          "A": "Democratizar o acesso aos bens culturais, apoiar artistas locais e preservar o patrimônio material e imaterial das diversas regionais.",
          "B": "Concentrar recursos exclusivamente em eventos privados fechados.",
          "C": "Proibir manifestações artísticas independentes nas praças públicas.",
          "D": "Restringir o acesso às bibliotecas públicas."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q20",
        "number": 20,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O Estatuto dos Servidores Públicos de Contagem estabelece deveres éticos e funcionais aos servidores municipais, entre os quais se inclui",
        "options": {
          "A": "Guardar sigilo sobre assunto da repartição, tratar com urbanidade as pessoas e representar contra ilegalidade, omissão ou abuso de poder.",
          "B": "Utilizar bens e sistemas informatizados públicos para fins particulares comerciais.",
          "C": "Recusar fé a documentos públicos autênticos.",
          "D": "Ausentar-se do serviço durante o expediente sem prévia autorização da chefia."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q21",
        "number": 21,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No contexto da qualidade de vida e saúde coletiva em Contagem, a Estratégia Saúde da Família (ESF) nas Unidades Básicas de Saúde atua como porta de entrada preferencial do SUS mediante",
        "options": {
          "A": "Atenção primária integral, prevenção de doenças, acompanhamento territorial por equipes multiprofissionais e agentes comunitários.",
          "B": "Atendimento exclusivo de cirurgias cardíacas de alta complexidade.",
          "C": "Cobrança direta por consulta médica aos moradores.",
          "D": "Restrição do atendimento apenas a servidores municipais."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q22",
        "number": 22,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A integração entre gestão municipal e inovação tecnológica em Contagem reflete-se na modernização da administração tributária e fiscal por meio de",
        "options": {
          "A": "Nota Fiscal de Serviços Eletrônica (NFS-e), domicílio tributário eletrônico e cruzamento automatizado de dados cadastrais.",
          "B": "Cobrança manual exclusivamente em talões de papel sem registro digital.",
          "C": "Isenção fiscal irrestrita sem previsão em lei municipal.",
          "D": "Extinção dos cadastros imobiliário e mobiliário. --- PAGE 47 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q23",
        "number": 23,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O rio Paraopeba, importante curso d'água da bacia do São Francisco que recebe contribuições hídricas da vertente oeste de Contagem (como a bacia de Vargem das Flores), desempenha papel estratégico",
        "options": {
          "A": "No abastecimento hídrico integrado da Região Metropolitana de Belo Horizonte.",
          "B": "Na geração de energia maremotriz.",
          "C": "Na delimitação da fronteira internacional do Brasil.",
          "D": "No transporte transoceânico de contêineres."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q24",
        "number": 24,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Sobre os direitos coletivos e difusos no âmbito municipal, o Ministério Público e associações civis legitimadas podem ajuizar Ação Civil Pública para tutelar",
        "options": {
          "A": "O meio ambiente, o consumidor, o patrimônio histórico-cultural e a probidade administrativa no Município.",
          "B": "Apenas disputas contratuais privadas de valor irrisório entre particulares.",
          "C": "Exclusivamente causas trabalhistas individuais.",
          "D": "A revogação da Constituição Estadual."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q25",
        "number": 25,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A cidadania fiscal e a educação financeira nas escolas e comunidades municipais visam conscientizar o cidadão sobre",
        "options": {
          "A": "A função social dos tributos e a importância de acompanhar e fiscalizar a aplicação dos recursos públicos pelo Município.",
          "B": "A sonegação fiscal como prática legítima.",
          "C": "A irrelevância do orçamento participativo e da transparência pública.",
          "D": "O sigilo absoluto das licitações municipais. Bloco IV — Conhecimentos Específicos (Questões 26 a 45)"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q26",
        "number": 26,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na auditoria governamental de programas públicos, os quatro dimensões avaliadas para aferir o desempenho da gestão são",
        "options": {
          "A": "Economicidade, Eficiência, Eficácia e Efetividade.",
          "B": "Legalidade, Impessoalidade, Moralidade e Publicidade.",
          "C": "Confidencialidade, Integridade, Disponibilidade e Autenticidade.",
          "D": "Atomicidade, Consistência, Isolamento e Durabilidade."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q27",
        "number": 27,
        "subject": "specific",
        "weight": 3,
        "prompt": "Quando o auditor interno necessita avaliar uma questão altamente especializada fora de sua área técnica (ex.: perícia em engenharia elétrica de um datacenter), as normas de auditoria permitem o uso do trabalho de um especialista, desde que o auditor",
        "options": {
          "A": "Transfira integralmente sua responsabilidade pelo relatório final ao especialista.",
          "B": "Avalie a competência, qualificação e objetividade do especialista e a adequação técnica do trabalho como evidência.",
          "C": "Aceite o laudo sem qualquer revisão crítica ou verificação de coerência.",
          "D": "Contrate o próprio fornecedor auditado como especialista imparcial."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-09-q28",
        "number": 28,
        "subject": "specific",
        "weight": 3,
        "prompt": "Sobre os limites e possibilidades de atuação da esfera pública na regulação de bens e serviços públicos, as Agências Reguladoras caracterizam-se por possuírem",
        "options": {
          "A": "Subordinação hierárquica direta aos partidos políticos da base.",
          "B": "Autonomia técnica, administrativa e financeira, estabilidade de dirigentes com mandatos fixos e função normativa/fiscalizatória setorial.",
          "C": "Natureza de empresa privada com fins lucrativos.",
          "D": "Competência para julgar crimes eleitorais."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-09-q29",
        "number": 29,
        "subject": "specific",
        "weight": 3,
        "prompt": "No planejamento estratégico de TI, a diferença entre o PETI e o PDTI reside no fato de que",
        "options": {
          "A": "O PETI define a visão e diretrizes estratégicas de longo prazo alinhadas ao negócio; o PDTI desdobra essas diretrizes em planos táticos e operacionais de ações, metas e orçamento.",
          "B": "O PDTI é documento informal sem vínculo orçamentário; o PETI é um código-fonte.",
          "C": "Ambos são idênticos ao contrato de telefonia móvel.",
          "D": "O PETI substitui a Lei Orçamentária Anual."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q30",
        "number": 30,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na auditoria de qualidade de software (norma ISO/IEC 25010), as características de qualidade do produto de software incluem",
        "options": {
          "A": "Adequação funcional, eficiência de desempenho, compatibilidade, usabilidade, confiabilidade, segurança, manutenibilidade e portabilidade.",
          "B": "Apenas o preço da licença e a cor da interface.",
          "C": "Exclusivamente a velocidade de impressão de relatórios.",
          "D": "Apenas o número de linhas de código escritas. --- PAGE 48 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q31",
        "number": 31,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em testes de software, a pirâmide de testes preconiza uma base ampla e rápida composta por",
        "options": {
          "A": "Testes manuais exploratórios em produção.",
          "B": "Testes unitários (de unidade) automatizados, seguidos por testes de integração e, no topo, testes ponta a ponta (E2E/sistema).",
          "C": "Apenas testes de aceitação realizados pelo cidadão.",
          "D": "Testes de carga executados uma vez a cada cinco anos."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-09-q32",
        "number": 32,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na gestão de incidentes de segurança da informação, a etapa imediatamente posterior à detecção e análise, cujo objetivo é limitar o alcance do ataque e impedir sua propagação lateral na rede, é a",
        "options": {
          "A": "Lições aprendidas.",
          "B": "Contenção.",
          "C": "Homologação inicial.",
          "D": "Publicação de edital."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-09-q33",
        "number": 33,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em criptografia simétrica e assimétrica, uma abordagem híbrida amplamente utilizada na internet (como no protocolo TLS/HTTPS) consiste em",
        "options": {
          "A": "Usar criptografia assimétrica para trocar com segurança uma chave de sessão e criptografia simétrica para cifrar o grande volume de dados trafegados.",
          "B": "Usar apenas criptografia assimétrica para vídeos em tempo real.",
          "C": "Trafegar senhas em texto claro e criptografar apenas o cabeçalho IP.",
          "D": "Eliminar certificados digitais dos servidores web."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q34",
        "number": 34,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a LGPD (Art. 23), o tratamento de dados pessoais pelas pessoas jurídicas de direito público deverá ser realizado para o atendimento de sua finalidade pública, na persecução do interesse público, com o objetivo de executar as competências legais ou cumprir as atribuições legais do serviço público, desde que",
        "options": {
          "A": "Sejam informadas as hipóteses em que, no exercício de suas competências, realizam o tratamento de dados pessoais, fornecendo informações claras e atualizadas em veículos de fácil acesso, preferencialmente em seus sítios eletrônicos, e seja indicado um encarregado.",
          "B": "Seja obtido consentimento escrito individual para cada lançamento tributário de IPTU.",
          "C": "Os dados sejam vendidos para custear a folha de pagamento.",
          "D": "Não haja qualquer registro das operações de tratamento."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q35",
        "number": 35,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em bancos de dados relacionais, uma visão (View) pode ser utilizada como mecanismo auxiliar de segurança e controle de acesso porque permite",
        "options": {
          "A": "Expor apenas colunas e linhas específicas autorizadas a determinados perfis de usuários, ocultando campos sensíveis das tabelas base.",
          "B": "Substituir completamente o sistema de backup físico.",
          "C": "Eliminar a necessidade de chaves primárias.",
          "D": "Aumentar a velocidade da placa de rede."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q36",
        "number": 36,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em sistemas operacionais Windows Server e Linux, o monitoramento centralizado de eventos de segurança por meio de uma solução SIEM (Security Information and Event Management) permite",
        "options": {
          "A": "Coletar, normalizar e correlacionar logs de múltiplos servidores, firewalls e aplicações em tempo real para detectar incidentes e gerar alertas.",
          "B": "Substituir o nobreak do datacenter.",
          "C": "Compilar código-fonte em linguagem C.",
          "D": "Desativar a autenticação de usuários."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q37",
        "number": 37,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em redes de computadores, o protocolo da camada de rede utilizado por ferramentas diagnósticas como ping e traceroute para envio de mensagens de controle e erro é o",
        "options": {
          "A": "SMTP.",
          "B": "ICMP (Internet Control Message Protocol).",
          "C": "FTP.",
          "D": "POP3."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-09-q38",
        "number": 38,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na análise de dados aplicada à auditoria, a técnica estatística ou de mineração de dados voltada a identificar registros que se desviam significativamente do padrão esperado da população (como empenhos com valores atípicos ou horários incomuns) denomina-se",
        "options": {
          "A": "Detecção de anomalias (outliers).",
          "B": "Normalização 1FN.",
          "C": "Balanceamento de carga DNS.",
          "D": "Virtualização de rede. --- PAGE 49 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q39",
        "number": 39,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na gestão de serviços de TI, o catálogo que reúne a descrição estruturada de todos os serviços de TI ativos disponíveis aos usuários e órgãos internos, incluindo níveis de serviço e formas de solicitação, é o",
        "options": {
          "A": "Catálogo de Serviços de TI.",
          "B": "Livro Razão Contábil.",
          "C": "Código Tributário Municipal.",
          "D": "Plano Diretor Urbano."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q40",
        "number": 40,
        "subject": "specific",
        "weight": 3,
        "prompt": "Segundo a Lei nº 14.133/2021, nas contratações de TI cujo critério de julgamento seja técnica e preço, a avaliação das propostas técnicas deve basear-se em critérios objetivos definidos no edital, sendo recomendada para soluções de natureza predominantemente",
        "options": {
          "A": "Padronizada de prateleira simples (como compra de mouses e teclados).",
          "B": "Intelectual ou de alta complexidade técnica e inovação, devidamente justificada no Estudo Técnico Preliminar.",
          "C": "De limpeza predial comum.",
          "D": "De fornecimento de água mineral."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-09-q41",
        "number": 41,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a Lei de Acesso à Informação (Lei nº 12.527/2011), caso a informação solicitada esteja disponível ao público em formato impresso, eletrônico ou em qualquer outro meio de acesso universal, o órgão público poderá",
        "options": {
          "A": "Negar o pedido alegando sigilo absoluto.",
          "B": "Orientar o requerente por escrito sobre o lugar e a forma pela qual se poderá consultar, obter ou reproduzir a referida informação, desonerando-se da obrigação de seu fornecimento direto, salvo se o requerente declarar não dispor de meios para realizar por si mesmo tais procedimentos.",
          "C": "Cobrar multa punitiva do cidadão.",
          "D": "Exigir justificativa motivada do interesse do cidadão."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-09-q42",
        "number": 42,
        "subject": "specific",
        "weight": 3,
        "prompt": "De acordo com a Lei do Governo Digital (Lei nº 14.129/2021), o número de inscrição no CPF (Cadastro de Pessoas Físicas) ou no CNPJ passa a ser adotado como",
        "options": {
          "A": "Número suficiente para identificação do cidadão ou da pessoa jurídica nos bancos de dados de serviços públicos, dispensando a exigência de múltiplos números cadastrais redundantes.",
          "B": "Dado ultrassecreto proibido de constar em sistemas municipais.",
          "C": "Identificador válido apenas para impostos federais.",
          "D": "Substituto da assinatura digital ICP-Brasil."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q43",
        "number": 43,
        "subject": "specific",
        "weight": 3,
        "prompt": "No Marco Civil da Internet (Lei nº 12.965/2014), o princípio da neutralidade de rede determina que o responsável pela transmissão, comutação ou roteamento tem o dever de",
        "options": {
          "A": "Tratar de forma isonômica quaisquer pacotes de dados, sem distinção por conteúdo, origem e destino, serviço, terminal ou aplicação, ressalvadas as exceções técnicas indispensáveis regulamentadas.",
          "B": "Bloquear sites concorrentes de parceiros comerciais.",
          "C": "Reduzir a velocidade de acesso aos portais governamentais.",
          "D": "Monitorar o conteúdo privado das mensagens dos usuários para fins publicitários."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q44",
        "number": 44,
        "subject": "specific",
        "weight": 3,
        "prompt": "A norma ABNT NBR ISO/IEC 27001 exige que a organização determine e forneça os recursos necessários para o estabelecimento, implementação, manutenção e melhoria contínua do SGSI, realizando periodicamente",
        "options": {
          "A": "Auditorias internas do SGSI e análise crítica pela direção.",
          "B": "Desativação dos firewalls durante os finais de semana.",
          "C": "Compartilhamento de senhas entre administradores.",
          "D": "Exclusão dos registros de incidentes antigos."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-09-q45",
        "number": 45,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em diagnósticos de governança e controles internos de TI, a elaboração de uma Matriz RACI tem como finalidade",
        "options": {
          "A": "Definir claramente os papéis e responsabilidades em cada processo ou controle (Responsável pela execução, Aprovador/Autoridade, Consultado e Informado).",
          "B": "Calcular o consumo elétrico dos servidores.",
          "C": "Substituir o contrato administrativo firmado com fornecedores.",
          "D": "Medir a largura de banda da rede WAN. --- PAGE 50 ---"
        },
        "correctAnswer": "A"
      }
    ],
    "discursive": [
      {
        "id": "sim-09-d1",
        "prompt": "Conceitue os quatro pilares de avaliação da auditoria operacional no setor público (economicidade, eficiência, eficácia e efetividade) e aplique-os a um projeto de digitalização de serviços municipais.",
        "answerKey": "Na auditoria operacional, a economicidade avalia a minimização dos custos dos recursos sem comprometer a qualidade (ex.: contratar licenças em nuvem dimensionadas à demanda real). A eficiência mede a relação entre os produtos gerados e os insumos consumidos (ex.: redução do tempo e do custo unitário por protocolo digital). A eficácia aferirá o alcance das metas previstas (ex.: digitalizar 100% dos serviços prioritários no prazo), enquanto a efetividade avaliará o impacto social real na satisfação e no acesso do cidadão."
      },
      {
        "id": "sim-09-d2",
        "prompt": "Explique como a gestão centralizada de logs por meio de ferramentas SIEM e a segregação de funções em serviços de diretório (Active Directory/LDAP) fortalecem a segurança da infraestrutura de TI.",
        "answerKey": "A gestão centralizada de logs via SIEM coleta, normaliza e correlaciona eventos de servidores, serviços de diretório e dispositivos de rede em tempo real, permitindo a detecção rápida de anomalias e assegurando trilhas de auditoria protegidas contra adulteração. Associada à segregação de funções no Active Directory/LDAP — que separa contas administrativas privilegiadas de contas cotidianas de usuários —, reduz-se criticamente o risco de escalonamento de privilégios e comprometimento sistêmico."
      }
    ]
  },
  {
    "id": "sim-10",
    "title": "PROVA GERAL INTEGRADA DE RETA FINAL (TODOS OS EIXOS)",
    "questions": [
      {
        "id": "sim-10-q01",
        "number": 1,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "No período \"Conquanto os sistemas tenham sido auditados, recomenda-se monitoramento contínuo\", a conjunção destacada estabelece relação de",
        "options": {
          "A": "Causa.",
          "B": "Concessão.",
          "C": "Conformidade.",
          "D": "Proporcionalidade."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-10-q02",
        "number": 2,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a crase está empregada corretamente",
        "options": {
          "A": "O parecer foi submetido à aprovação da Controladoria-Geral.",
          "B": "O acesso ao sistema é garantido à qualquer servidor efetivo.",
          "C": "O relatório técnico foi redigido à mão e entregue à ela.",
          "D": "Os técnicos trabalharam de segunda à sexta- feira."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q03",
        "number": 3,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a concordância verbal e nominal está plenamente correta",
        "options": {
          "A": "Fazem dois anos que a lei municipal foi regulamentada.",
          "B": "Seguem anexos o relatório final e as planilhas de cálculo.",
          "C": "Deve existirem mecanismos preventivos contra invasões.",
          "D": "É necessário a implementação imediata de backups externos. --- PAGE 51 ---"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-10-q04",
        "number": 4,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"O servidor a cujos dados tivemos acesso estava devidamente criptografado\", o emprego da preposição a antes de cujos justifica-se pela regência do substantivo",
        "options": {
          "A": "Servidor.",
          "B": "Dados.",
          "C": "Acesso (acesso a).",
          "D": "Criptografado."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-10-q05",
        "number": 5,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a colocação pronominal está correta segundo a norma-padrão",
        "options": {
          "A": "Nunca subestimem-se os riscos de engenharia social.",
          "B": "Apresentar-se-ão amanhã os resultados da auditoria de sistemas.",
          "C": "Se responsabiliza-se o gestor pela omissão de controle.",
          "D": "Me disseram que o edital foi retificado."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-10-q06",
        "number": 6,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Na palavra \"envelhecer\" e na palavra \"planalto\", ocorrem, respectivamente, os processos de formação",
        "options": {
          "A": "Derivação parassintética e composição por aglutinação.",
          "B": "Derivação prefixal e composição por justaposição.",
          "C": "Derivação sufixal e derivação regressiva.",
          "D": "Derivação imprópria e hibridismo."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q07",
        "number": 7,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que o verbo está conjugado corretamente segundo a norma culta",
        "options": {
          "A": "Se o auditor propor novas diligências, apoiaremos.",
          "B": "Quando a equipe detiver todas as evidências, redigirá o laudo.",
          "C": "Caso o sistema intervir na operação, haverá bloqueio.",
          "D": "Se eles manterem o sigilo, o processo será preservado."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-10-q08",
        "number": 8,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que a pontuação está INCORRETA",
        "options": {
          "A": "Todos os contratos de TI, sem exceção, passarão por auditoria de conformidade.",
          "B": "O auditor analisou os logs, identificou a falha e emitiu o alerta.",
          "C": "Os gestores municipais, devem observar os princípios da administração pública.",
          "D": "Portanto, a segregação de funções é indispensável."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-10-q09",
        "number": 9,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Em \"O relatório apresentou dados insípidos, sem qualquer relevância analítica\", o adjetivo destacado foi empregado em sentido conotativo com significado de",
        "options": {
          "A": "Muito salgados.",
          "B": "Sem interesse, sem substância, inexpressivos.",
          "C": "Altamente técnicos e complexos.",
          "D": "Criptografados e sigilosos."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-10-q10",
        "number": 10,
        "subject": "portuguese",
        "weight": 2,
        "prompt": "Assinale a alternativa em que todas as palavras são acentuadas pela mesma regra",
        "options": {
          "A": "Órgão, código, vírus, análise.",
          "B": "Saúde, saída, país, raízes.",
          "C": "Também, porém, lógico, público.",
          "D": "Fácil, útil, café, cipó. Bloco II — Raciocínio Lógico (Questões 11 a 15)"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-10-q11",
        "number": 11,
        "subject": "logical",
        "weight": 2,
        "prompt": "A proposição \"Se o dado é sensível, então exige criptografia\" é logicamente equivalente a",
        "options": {
          "A": "O dado não é sensível ou exige criptografia.",
          "B": "O dado é sensível e não exige criptografia.",
          "C": "Se o dado não é sensível, então não exige criptografia.",
          "D": "O dado não é sensível e exige criptografia."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q12",
        "number": 12,
        "subject": "logical",
        "weight": 2,
        "prompt": "Em uma amostra de 80 contratos, 52 atendem plenamente às cláusulas de SLA e 28 apresentam algum desvio. Escolhendo-se um contrato ao acaso dessa amostra, a probabilidade de ele apresentar algum desvio é de",
        "options": {
          "A": "28%.",
          "B": "35%.",
          "C": "52%.",
          "D": "65%."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-10-q13",
        "number": 13,
        "subject": "logical",
        "weight": 2,
        "prompt": "Uma equipe de 6 analistas revisa 180 registros em 5 dias. Quantos registros 8 analistas revisarão em 10 dias, mantendo o mesmo ritmo de trabalho",
        "options": {
          "A": "360.",
          "B": "420.",
          "C": "480.",
          "D": "540."
        },
        "correctAnswer": "C"
      },
      {
        "id": "sim-10-q14",
        "number": 14,
        "subject": "logical",
        "weight": 2,
        "prompt": "Quantas comissões distintas de 4 membros podem ser formadas a partir de 6 auditores",
        "options": {
          "A": "15.",
          "B": "24.",
          "C": "120.",
          "D": "360. --- PAGE 52 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q15",
        "number": 15,
        "subject": "logical",
        "weight": 2,
        "prompt": "Considere os argumentos: I. Todo auditor é ético. Carlos é ético. Logo, Carlos é auditor. II. Nenhum fraude é legal. O ato X é fraude. Logo, o ato X não é legal. Sobre a validade lógica desses argumentos",
        "options": {
          "A": "Apenas I é válido.",
          "B": "Apenas II é válido.",
          "C": "Ambos são válidos.",
          "D": "Nenhum é válido. Bloco III — Conhecimentos Gerais do Município (Questões 16 a 25)"
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-10-q16",
        "number": 16,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A evolução histórica e econômica de Contagem revela uma transição marcante entre o arraial colonial vinculado ao registro fiscal do século XVIII e a consolidação, a partir da década de 1940, de",
        "options": {
          "A": "Um dos principais polos industriais e logísticos de Minas Gerais, impulsionado pela Cidade Industrial Juventino Dias.",
          "B": "Uma economia exclusivamente voltada à extração de borracha nativa.",
          "C": "Um porto marítimo de exportação de minério.",
          "D": "Uma vila rural isolada sem ligação rodoviária com a capital."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q17",
        "number": 17,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No tocante aos símbolos municipais de Contagem (Bandeira, Brasão e Hino), o respeito e a preservação desses símbolos representam",
        "options": {
          "A": "O culto aos valores cívicos, à história e à autonomia político-administrativa do Município.",
          "B": "Uma obrigação restrita apenas aos turistas estrangeiros.",
          "C": "Símbolos comerciais de empresas privadas locais.",
          "D": "Emblemas provisórios alterados a cada semestre."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q18",
        "number": 18,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Sobre a realidade socioambiental de Contagem, a proteção das áreas de mananciais (como a bacia da Lagoa Vargem das Flores) exige o controle rigoroso do parcelamento do solo urbano porque",
        "options": {
          "A": "A ocupação desordenada e o lançamento de efluentes comprometem a qualidade da água de abastecimento público da população metropolitana.",
          "B": "A impermeabilização do solo aumenta a recarga dos aquíferos subterrâneos.",
          "C": "As áreas de preservação ambiental destinam-se ao descarte de entulho.",
          "D": "O abastecimento hídrico municipal independe da preservação das nascentes."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q19",
        "number": 19,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No âmbito da participação cidadã e dos direitos coletivos no Município, as audiências públicas e os conselhos setoriais (Saúde, Educação, Assistência Social, Meio Ambiente, Cultura) concretizam o princípio constitucional da",
        "options": {
          "A": "Gestão democrática e participativa das políticas públicas locais.",
          "B": "Concentração absoluta de poder sem controle social.",
          "C": "Sigilosidade das decisões orçamentárias.",
          "D": "Supressão da representação da sociedade civil."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q20",
        "number": 20,
        "subject": "municipal",
        "weight": 1,
        "prompt": "A Lei Orgânica do Município de Contagem estabelece a independência e harmonia entre os Poderes Municipais, que são o",
        "options": {
          "A": "Legislativo (Câmara Municipal) e o Executivo (Prefeito Municipal).",
          "B": "Legislativo, o Executivo e o Judiciário Municipal próprio.",
          "C": "Executivo e o Tribunal de Contas Municipal exclusivo.",
          "D": "Conselho Tutelar e a Guarda Civil."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q21",
        "number": 21,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No campo da inovação tecnológica e governo eletrônico, a disponibilização de serviços públicos municipais em plataformas digitais integradas beneficia o cidadão ao",
        "options": {
          "A": "Reduzir deslocamentos físicos, agilizar tramitações, ampliar a transparência e facilitar o acompanhamento de protocolos em tempo real.",
          "B": "Exigir comparecimento presencial obrigatório para todo ato simples.",
          "C": "Eliminar o direito de petição administrativa.",
          "D": "Restringir o acesso apenas ao horário bancário."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q22",
        "number": 22,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O patrimônio cultural imaterial e material de Contagem abrange expressões históricas diversas, incluindo a Comunidade dos Arturos, as festas do Reinado, a Igreja Matriz de São Gonçalo e a Casa da Cultura Nair Mendes Moreira, cuja preservação cabe",
        "options": {
          "A": "Ao Poder Público municipal, com a colaboração da comunidade, mediante inventários, registros, vigilância e tombamento.",
          "B": "Exclusivamente a organizações internacionais estrangeiras.",
          "C": "Apenas a proprietários privados sem fiscalização pública.",
          "D": "Somente durante festividades quinquenais. --- PAGE 53 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q23",
        "number": 23,
        "subject": "municipal",
        "weight": 1,
        "prompt": "Em relação aos aspectos econômicos e estatísticos do comércio e serviços em Contagem, a presença de grandes centros de distribuição logística e atacadistas (como a CeasaMinas) explica-se por",
        "options": {
          "A": "Sua localização privilegiada no entroncamento das rodovias BR-040, BR-381 e Via Expressa, facilitando o acesso rápido à capital e ao interior.",
          "B": "A existência de aeroporto internacional de cargas dentro da região central.",
          "C": "A isenção total de todos os impostos federais e estaduais.",
          "D": "O isolamento geográfico em relação aos centros consumidores."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q24",
        "number": 24,
        "subject": "municipal",
        "weight": 1,
        "prompt": "No âmbito da segurança cidadã e prevenção à violência no Município, as políticas municipais integradas articulam",
        "options": {
          "A": "Atuação preventiva da Guarda Civil, iluminação pública, revitalização de espaços urbanos, videomonitoramento e programas sociais de juventude e esporte.",
          "B": "Extinção de todos os espaços públicos de lazer noturno.",
          "C": "Substituição da Polícia Civil e Militar pelo poder executivo local.",
          "D": "Restrição do direito constitucional de ir e vir sem fundamento legal."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q25",
        "number": 25,
        "subject": "municipal",
        "weight": 1,
        "prompt": "O controle interno no Poder Executivo Municipal tem como missão institucional apoiar o controle externo e assegurar que a gestão pública observe os princípios constitucionais, contribuindo para",
        "options": {
          "A": "Prevenir falhas operacionais, coibir desvios de recursos, garantir conformidade legal e aprimorar a eficiência dos serviços prestados ao cidadão.",
          "B": "Ocultar irregularidades administrativas dos órgãos de fiscalização.",
          "C": "Substituir o Prefeito na definição política das prioridades de governo.",
          "D": "Dispensar a realização de licitações públicas. Bloco IV — Conhecimentos Específicos (Questões 26 a 45)"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q26",
        "number": 26,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na auditoria interna e governamental, a sequência lógica correta das fases de um trabalho de auditoria compreende",
        "options": {
          "A": "Emissão do relatório final, planejamento, execução dos testes e monitoramento.",
          "B": "Planejamento (plano e programa de auditoria), execução (aplicação de procedimentos e papéis de trabalho), comunicação de resultados (relatório) e monitoramento das recomendações.",
          "C": "Monitoramento, papéis de trabalho, planejamento e circularização.",
          "D": "Apenas coleta informal de opiniões sem documentação."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-10-q27",
        "number": 27,
        "subject": "specific",
        "weight": 3,
        "prompt": "Sobre os tipos de testes de auditoria, quando o auditor recalcula a folha de pagamento de 100 servidores para conferir a exatidão matemática dos descontos previdenciários e tributários, executa um teste",
        "options": {
          "A": "De observância de controle físico.",
          "B": "Substantivo (procedimento de cálculo).",
          "C": "Qualitativo por grupo focal.",
          "D": "De penetração em rede sem fio."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-10-q28",
        "number": 28,
        "subject": "specific",
        "weight": 3,
        "prompt": "No modelo de análise e gestão de riscos (COSO ERM e ISO 31000), a matriz de riscos classifica cada evento identificado pelo cruzamento de duas dimensões fundamentais",
        "options": {
          "A": "Custo e cronograma.",
          "B": "Probabilidade de ocorrência e Impacto nos objetivos.",
          "C": "Confidencialidade e disponibilidade.",
          "D": "Receita e despesa."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-10-q29",
        "number": 29,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na Administração Pública contemporânea, a governança pública apoia-se em três mecanismos fundamentais definidos pelos referenciais de controle (como o TCU)",
        "options": {
          "A": "Liderança, Estratégia e Controle.",
          "B": "Centralização, Sigilo e Hierarquia rígida.",
          "C": "Privatização, Terceirização e Desregulamentação.",
          "D": "Empenho, Liquidação e Pagamento."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q30",
        "number": 30,
        "subject": "specific",
        "weight": 3,
        "prompt": "No COBIT 2019, o domínio responsável por entregar, servir e suportar os serviços operacionais de I&T e a segurança operacional no dia a dia é o",
        "options": {
          "A": "EDM.",
          "B": "APO.",
          "C": "BAI.",
          "D": "DSS (Entregar, Servir e Suportar). --- PAGE 54 ---"
        },
        "correctAnswer": "D"
      },
      {
        "id": "sim-10-q31",
        "number": 31,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na auditoria de sistemas e desenvolvimento seguro, o controle que garante que nenhuma alteração de código-fonte seja promovida ao ambiente de produção sem revisão independente por pares (code review) e aprovação formal de mudança materializa o princípio de",
        "options": {
          "A": "Segregação de funções e gestão de mudanças.",
          "B": "Disponibilidade elástica.",
          "C": "Balanceamento de carga.",
          "D": "Virtualização de armazenamento."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q32",
        "number": 32,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em Segurança da Informação, a diferença entre autenticação e autorização consiste em que",
        "options": {
          "A": "Autenticação verifica e comprova a identidade do usuário/sistema; autorização define quais recursos e ações aquele usuário autenticado tem permissão para acessar.",
          "B": "Autenticação define permissões de leitura/escrita; autorização apenas valida a senha.",
          "C": "Ambos os termos são sinônimos de criptografia simétrica.",
          "D": "Autenticação ocorre apenas após o logout do sistema."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q33",
        "number": 33,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na Infraestrutura de Chaves Públicas Brasileira (ICP-Brasil), a entidade situada no topo da cadeia hierárquica, responsável por executar as políticas de certificados e credenciar as Autoridades Certificadoras, é a",
        "options": {
          "A": "Autoridade Certificadora Raiz (AC-Raiz — exercida pelo ITI).",
          "B": "Autoridade de Registro local.",
          "C": "Junta Comercial Estadual.",
          "D": "Secretaria Municipal de Fazenda."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q34",
        "number": 34,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a LGPD (Art. 5º e Art. 7º), o tratamento de dados pessoais de crianças e de adolescentes deverá ser realizado em seu melhor interesse, exigindo, em regra geral",
        "options": {
          "A": "O consentimento específico e em destaque dado por pelo menos um dos pais ou pelo responsável legal, ressalvadas as hipóteses legais de coleta sem consentimento para contatar os pais ou para sua proteção.",
          "B": "A divulgação pública irrestrita dos dados escolares em redes sociais.",
          "C": "O compartilhamento comercial automático sem ciência dos responsáveis.",
          "D": "A dispensa total de medidas de segurança da informação."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q35",
        "number": 35,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em Engenharia de Software, os diagramas da UML classificam-se em estruturais e comportamentais. Assinale a alternativa que contém apenas diagramas estruturais",
        "options": {
          "A": "Diagrama de Classes, Diagrama de Componentes e Diagrama de Implantação.",
          "B": "Diagrama de Casos de Uso, Diagrama de Sequência e Diagrama de Atividades.",
          "C": "Diagrama de Máquina de Estados, Diagrama de Classes e Diagrama de Sequência.",
          "D": "Diagrama de Tempo, Diagrama de Comunicação e Diagrama de Casos de Uso."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q36",
        "number": 36,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em bancos de dados relacionais, a restrição de integridade referencial garante que",
        "options": {
          "A": "Uma coluna de chave primária possa conter valores nulos duplicados.",
          "B": "O valor de uma chave estrangeira em uma tabela filha corresponda a um valor existente na chave primária da tabela pai (ou seja nulo, se permitido), impedindo registros órfãos.",
          "C": "Todas as tabelas do banco tenham o mesmo número de colunas.",
          "D": "Os backups sejam gravados em nuvem pública automaticamente."
        },
        "correctAnswer": "B"
      },
      {
        "id": "sim-10-q37",
        "number": 37,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em redes de computadores, o protocolo seguro que substitui o HTTP convencional ao encapsular a comunicação sobre TLS (Transport Layer Security), garantindo confidencialidade, integridade e autenticação do servidor por meio de certificado digital, é o",
        "options": {
          "A": "HTTPS.",
          "B": "Telnet.",
          "C": "FTP anônimo.",
          "D": "SNMPv1."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q38",
        "number": 38,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na arquitetura de computadores e sistemas operacionais, o mecanismo pelo qual o sistema operacional utiliza espaço em disco para estender a capacidade da memória RAM física mediante paginação ou segmentação denomina-se",
        "options": {
          "A": "Memória Virtual.",
          "B": "Memória Cache L1.",
          "C": "Registrador de instrução.",
          "D": "Barramento PCIe. --- PAGE 55 ---"
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q39",
        "number": 39,
        "subject": "specific",
        "weight": 3,
        "prompt": "Em Ciência de Dados e Business Intelligence, um modelo dimensional em Esquema Estrela (Star Schema) é composto por",
        "options": {
          "A": "Uma tabela fato central (contendo métricas numéricas e chaves estrangeiras) conectada diretamente a múltiplas tabelas dimensão desnormalizadas (tempo, órgão, fornecedor, elemento de despesa).",
          "B": "Apenas tabelas não relacionais de grafos sem chaves.",
          "C": "Uma única tabela plana sem chaves primárias.",
          "D": "Exclusivamente arquivos de log não estruturados."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q40",
        "number": 40,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na gestão de continuidade dos serviços de TI, realizar periodicamente simulações e testes práticos do Plano de Recuperação de Desastres (DRP) é indispensável porque",
        "options": {
          "A": "Valida se os backups são realmente restauráveis dentro do RTO e RPO estabelecidos e treina a equipe para agir sob crise.",
          "B": "Substitui a necessidade de realizar backups diários.",
          "C": "Elimina o custo de energia elétrica do datacenter.",
          "D": "Dispensa a atualização da documentação técnica."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q41",
        "number": 41,
        "subject": "specific",
        "weight": 3,
        "prompt": "Segundo a Lei nº 14.133/2021, na fase de gestão e fiscalização contratual, a aplicação de sanções administrativas ao contratado por inexecução parcial ou total do contrato (como advertência, multa, impedimento de licitar e contratar ou declaração de inidoneidade) exige obrigatoriamente",
        "options": {
          "A": "Processo administrativo formal assegurando o contraditório e a ampla defesa ao contratado.",
          "B": "Decisão verbal imediata sem registro nos autos.",
          "C": "Autorização prévia do próprio fornecedor infrator.",
          "D": "Arquivamento sumário sem apuração de prejuízo."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q42",
        "number": 42,
        "subject": "specific",
        "weight": 3,
        "prompt": "Conforme a Lei de Acesso à Informação (Lei nº 12.527/2011), o acesso à informação pública compreende, entre outros, o direito de obter",
        "options": {
          "A": "Informação primária, íntegra, autêntica e atualizada, bem como informação contida em registros ou documentos produzidos ou acumulados por seus órgãos ou entidades, recolhidos ou não a arquivos públicos.",
          "B": "Apenas resumos opinativos sem acesso aos documentos originais.",
          "C": "Somente informações com mais de 50 anos de produção.",
          "D": "Exclusivamente dados de empresas privadas sem vínculo com o poder público."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q43",
        "number": 43,
        "subject": "specific",
        "weight": 3,
        "prompt": "De acordo com a Lei do Governo Digital (Lei nº 14.129/2021), a interoperabilidade entre sistemas de informação dos órgãos públicos tem por finalidade",
        "options": {
          "A": "Permitir o compartilhamento seguro de dados entre bases governamentais, evitando exigir do cidadão documentos e informações que já constam em cadastros da própria Administração.",
          "B": "Expor senhas administrativas na internet aberta.",
          "C": "Obrigar o cidadão a apresentar certidões em papel a cada atendimento digital.",
          "D": "Substituir os bancos de dados relacionais por planilhas isoladas."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q44",
        "number": 44,
        "subject": "specific",
        "weight": 3,
        "prompt": "A norma internacional ABNT NBR ISO 31000 estabelece que a gestão de riscos deve ser integrada a todas as atividades organizacionais, estruturada e abrangente, personalizada, inclusiva, dinâmica, baseada na melhor informação disponível, sensível a fatores humanos e culturais e voltada para",
        "options": {
          "A": "A melhoria contínua e a criação e proteção de valor.",
          "B": "A burocratização excessiva sem foco em resultados.",
          "C": "A eliminação absoluta de toda incerteza humana.",
          "D": "A substituição da auditoria interna."
        },
        "correctAnswer": "A"
      },
      {
        "id": "sim-10-q45",
        "number": 45,
        "subject": "specific",
        "weight": 3,
        "prompt": "Na elaboração de laudos, pareceres e relatórios finais de auditoria de controles internos de TI, a qualidade da evidência coletada sustenta-se na conjugação de dois atributos fundamentais",
        "options": {
          "A": "Suficiência (quantidade adequada de evidências) e Adequação (relevância e confiabilidade qualitativa da evidência para fundamentar a conclusão).",
          "B": "Extensão textual longa e linguagem hermética.",
          "C": "Opinião pessoal do auditor sem suporte documental.",
          "D": "Sigilo absoluto em relação à própria autoridade requisitante. --- PAGE 56 ---"
        },
        "correctAnswer": "A"
      }
    ],
    "discursive": [
      {
        "id": "sim-10-d1",
        "prompt": "Discorra sobre os princípios da Lei do Governo Digital (Lei nº 14.129/2021) — com destaque para interoperabilidade, assinatura eletrônica e transparência — e o papel do controle interno na auditoria de serviços públicos digitais.",
        "answerKey": "A Lei do Governo Digital (Lei nº 14.129/2021) promove a prestação digital de serviços públicos orientada pela desburocratização, interoperabilidade entre bases governamentais (evitando exigir do cidadão dados já detidos pela Administração), uso de assinaturas eletrônicas e transparência ativa. Nesse contexto, cabe ao controle interno auditar a integridade das integrações sistêmicas, a validade das trilhas de auditoria, a proteção de dados pessoais (LGPD) e a disponibilidade e acessibilidade das plataformas digitais municipais."
      },
      {
        "id": "sim-10-d2",
        "prompt": "Explique os atributos de suficiência e adequação das evidências de auditoria e a importância da cadeia de custódia na preservação de provas digitais para laudos e pareceres técnicos.",
        "answerKey": "Na auditoria e na perícia de TI, a suficiência refere-se à medida quantitativa das evidências necessárias para sustentar as conclusões do auditor, enquanto a adequação diz respeito à sua qualidade, relevância e confiabilidade. Quando se trata de evidências digitais, a preservação da cadeia de custódia — documentando cronologicamente a coleta, posse, transferência e verificação de integridade por funções hash — é indispensável para assegurar a autenticidade e a validade jurídica de laudos e pareceres técnicos."
      }
    ]
  }
] satisfies MockExam[];
