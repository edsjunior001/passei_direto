# Passei Direto — Curso para o cargo 508

Plataforma local de preparação para o concurso da Prefeitura de Contagem/MG, Edital nº 01/2026, para o cargo **508 — Auditor de Controle Interno — Tecnologia da Informação**.

## Sobre a aplicação

A aplicação foi desenvolvida em TypeScript com Vite. O conteúdo e os dados da conta ficam no navegador, sem depender de serviços externos:

- A primeira utilização permite criar uma conta local; a senha é protegida por hash no navegador e não é salva em texto simples.
- Após entrar, é possível consultar os módulos de estudo, os dez simulados e os documentos de referência.
- Os módulos organizam a apostila local por áreas do conhecimento. A apostila original pode ser aberta no visualizador ou baixada.
- Cada simulado apresenta as 45 questões objetivas em ordem embaralhada. As respostas são corrigidas segundo o gabarito incluído no material-fonte, e o resultado identifica acertos e erros.
- As duas respostas discursivas são registradas para estudo; a pontuação discursiva é autodeclarada pelo candidato com base nos espelhos disponíveis. A aplicação não corrige automaticamente respostas em texto.
- A aplicação e os documentos-fonte funcionam localmente. A persistência é específica do navegador e do dispositivo em que a conta foi criada.

## Regras de prova documentadas

O Anexo III — Quadro de Provas, Retificação nº 03 — especifica para o cargo 508:

| Conteúdo | Questões | Peso por questão |
| --- | ---: | ---: |
| Língua Portuguesa | 10 | 2 |
| Raciocínio Lógico | 5 | 2 |
| Conhecimentos Gerais do Município | 10 | 1 |
| Conhecimentos Específicos | 20 | 3 |
| **Total objetivo** | **45** | **100 pontos** |

O mesmo anexo atribui **30 pontos** à prova discursiva e **6,5 pontos** à prova de títulos. A prova de títulos é classificatória e não é somada ao resultado do simulado. O Anexo III estabelece aprovação com 60% dos pontos da prova objetiva e 60% dos pontos da prova discursiva. O edital também exige, para aprovação na objetiva, nota diferente de zero em cada conteúdo. Assim, a simulação exige pelo menos 60/100 na objetiva, sem zerar conteúdo, e pelo menos 18/30 na discursiva.

Esses resultados são indicadores de estudo, não uma certificação de aprovação no concurso. A nota discursiva inserida na plataforma é autodeclarada. Consulte o edital consolidado e seus anexos para as regras oficiais completas.

O edital informa a aplicação da prova do cargo 508 em **24 de janeiro de 2027**, no turno da tarde, das **14h45 às 18h45**. Datas e orientações podem ser alteradas por retificações oficiais; confira sempre a publicação vigente.

## Conteúdo e documentos de referência

Os PDFs originais estão em `public/materials/` e podem ser acessados pela seção **Documentos fonte**:

- `notice.pdf` — Edital nº 01/2026 consolidado até a Retificação nº 03. O Anexo III foi fornecido como arquivo separado.
- `annex-iii.pdf` — Anexo III — Quadro de Provas, Retificação nº 03; fonte da distribuição de questões, pesos e pontuação.
- `official-syllabus.pdf` — Conteúdo programático oficial para ensino superior com especialização.
- `study-guide.pdf` — Apostila completa de estudos para o cargo 508.
- `study-plan.pdf` — Plano de estudos do concurso 508.
- `mock-exams-source.pdf` — Apostila com dez simulados, questões, gabaritos e espelhos discursivos.

A apostila de simulados contém 450 questões objetivas e 20 questões discursivas. Os conteúdos de estudo são apresentados em módulos, incluindo Língua Portuguesa, Raciocínio Lógico, Conhecimentos Gerais de Contagem, auditoria e controle interno, administração pública, governança e auditoria de TI, gestão de riscos, segurança da informação, privacidade e proteção de dados, desenvolvimento de sistemas, banco de dados, infraestrutura e redes, ciência e análise de dados, contratações, legislação e normas.

O plano de estudos menciona AFO, mas esse tema não aparece como seção na apostila de estudos fornecida. A plataforma sinaliza essa diferença sem inventar, substituir ou alterar o material-fonte. Os documentos e gabaritos são mantidos como fornecidos.

## Executar localmente

Requisitos: Node.js e npm instalados.

```bash
npm install
npm run dev
```

Abra no navegador o endereço local informado pelo Vite. Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Testes e documentação comportamental

Os cenários de comportamento estão em Gherkin em [`features/curso-508.feature`](features/curso-508.feature). A suíte unitária usa Vitest e os testes de ponta a ponta usam Playwright com Chromium.

```bash
npm run test:unit
npm run typecheck:e2e
npm run test:e2e
```

Para instalar o navegador do Playwright, se necessário:

```bash
npm run test:e2e:install
```

## Prompt utilizado

```text
crie uma aplicação web em typescript e com tecnologias mais modernas necessarias para uma aplicação deste tipo de aplicação chamada "Passei Direto". A aplicação é uma plataforma do curso de preparação para o concurso da prefeitura de contagem especificamente para o cargo "508 - AUDITOR DE CONTROLE INTERNO - TECNOLOGIA DA INFORMAÇÃO". A documentação deve ser escrita em gerkin e deve facilitar o desenvolvimento e os testes automatizados. 
Requisitos da aplicação:
O sistema deve ser executado localmente nesta maquina. 
O sistema deve seguir as regras de prova de acordo com o documento "00 - EDITAL 01-2026 - CONTAGEM_Retif 3.pdf" [00 - EDITAL 01-2026 - CONTAGEM_Retif 3.pdf](file:///c%3A/Users/PC/Downloads/00%20-%20EDITAL%2001-2026%20-%20CONTAGEM_Retif%203.pdf)
O sistema deve conter todas as materias descritas neste documento [ENSINO SUPERIOR COM ESPECIALIZAÇÃO.pdf](file:///h%3A/ENSINO%20SUPERIOR%20COM%20ESPECIALIZA%C3%87%C3%83O.pdf)
O sistema deve seguir o documento do plano de estudos [Plano de estudos do concurso 508.pdf](file:///h%3A/Plano%20de%20estudos%20do%20concurso%20508.pdf)
O sistema deve ter uma tela de login que aceita um nome de usuario e uma senha simples. Os dados devem ser gravados localmente.
Depois de logado, o sistema deve permitir o usuario acesso a duas sessões: 
-Matarial de estudos, que tera todo o conteudo escrito referente a prova do concurso em modulos separados por area do conhecimento. O conteudo deve ser gravado localmente, hardcoded. [Apostila Completa de Estudos - Cargo 508 Auditor de Controle Interno TI.pdf](file:///h%3A/Apostila%20Completa%20de%20Estudos%20-%20Cargo%20508%20Auditor%20de%20Controle%20Interno%20TI.pdf)
-A sessão de simulado da prova, que tera todas as questoes incluidas. As questões da prova devem ser exibidas embaralhadas em cada acesso do usuario a sessão de simulado. O sistema deve ter a habilidade de receber as respostas e verificar se o usuario passou ou não na prova, mostrando as questões certas e as questões erradas no final O conteudo deve ser gravado localmente, hardcoded. [Apostila de 10 Simulados Completos - Cargo 508 Auditor de Controle Interno TI.pdf](file:///h%3A/Apostila%20de%2010%20Simulados%20Completos%20-%20Cargo%20508%20Auditor%20de%20Controle%20Interno%20TI.pdf)
O conteudo do curso, as regras do concurso e as questoes nao podem ser alteradas.
O sistema deve estar preparado para ser facilmente testavel via automação end to end com playwright e typescript.
O sistema deve se manter simples e seguir a sua proposta de ser uma plataforma de estudos.
O sistema deve ser executavel em qualquer um dos browsers mais utilizados atualmente.
crie testes unitarios para a aplicação para garantir a qualidade do codigo. Corrija qualquer incosistencia com o edital.
use o pdf do anexo III para verificar regras não descritas nos outros documentos de base. Não crie nada nem remova nada que for importante 

`03 - ANEXO III - QUADRO DE PROVAS_Retif 3.pdf`
```
