# language: pt

Funcionalidade: Plataforma local de estudos para o cargo 508
  Como candidato ao cargo de Auditor de Controle Interno - Tecnologia da Informação
  Quero estudar o conteúdo oficial e praticar com os simulados fornecidos
  Para acompanhar minha preparação sem depender de serviços externos

  Contexto:
    Dado que a aplicação está aberta em um navegador moderno
    E os documentos de referência estão disponíveis localmente

  Cenário: Executar a plataforma neste dispositivo
    Dado que Node.js e npm estão instalados
    Quando instalo as dependências do projeto
    E inicio a aplicação com o servidor de desenvolvimento
    Então posso abrir a plataforma no endereço local exibido pelo Vite
    E posso estudar sem conexão com serviços externos

  Cenário: Executar os testes unitários
    Dado que instalei as dependências do projeto
    Quando executo "npm run test:unit"
    Então os testes unitários da lógica de simulados e da conta local são executados

  Cenário: Criar a primeira conta no navegador
    Dado que ainda não existe uma conta local
    Quando informo um nome de usuário e uma senha válida
    Então minha conta é criada neste navegador
    E não é feita nenhuma requisição de autenticação a um serviço externo
    E a senha não é armazenada em texto simples

  Cenário: Rejeitar credenciais incorretas
    Dado que já existe uma conta local
    Quando informo uma senha incorreta
    Então continuo na tela de acesso
    E vejo uma mensagem de erro explícita

  Cenário: Consultar o conteúdo por área de conhecimento
    Dado que entrei na plataforma
    Quando abro "Material de estudos"
    E seleciono um módulo
    Então vejo a apostila original na página correspondente
    E posso abrir ou baixar o PDF local

  Cenário: Preservar a diferença entre o plano e a apostila
    Dado que o plano de estudos menciona AFO
    Quando consulto os módulos de estudo
    Então sou informado de que AFO não consta como seção na apostila fornecida
    E nenhum conteúdo é inventado ou substituído

  Cenário: Sortear a ordem das questões ao iniciar um simulado
    Dado que entrei na plataforma
    Quando inicio um dos dez simulados
    Então vejo as 45 questões objetivas daquele simulado em ordem aleatória
    E todas as questões podem ser respondidas

  Cenário: Exibir correção e aprovação após o envio
    Dado que respondi às questões objetivas
    E escrevi as duas respostas discursivas
    E informei minha autoavaliação com base nos espelhos disponíveis
    Quando finalizo o simulado
    Então vejo cada questão objetiva como correta ou incorreta
    E vejo a alternativa correta conforme o gabarito fornecido
    E o resultado verifica 60 por cento na objetiva e nenhum conteúdo zerado
    E o resultado verifica o mínimo de 18 de 30 pontos na discursiva
    E sou informado de que a nota discursiva é autodeclarada
    E sou informado de que o resultado não certifica aprovação oficial

  Cenário: Aplicar a distribuição oficial do Anexo III
    Dado que consulto o Anexo III da Retificação nº 03
    Quando inicio um simulado do cargo 508
    Então vejo 10 questões de Língua Portuguesa com peso 2
    E 5 de Raciocínio Lógico com peso 2
    E 10 de Conhecimentos Gerais do Município com peso 1
    E 20 de Conhecimentos Específicos com peso 3
    E a prova objetiva totaliza 45 questões e 100 pontos

  Cenário: Informar a prova de títulos sem incluí-la no simulado
    Dado que o Anexo III atribui 6,5 pontos à prova de títulos
    Quando consulto o resumo da pontuação do simulado
    Então sou informado de que títulos têm caráter classificatório
    E esses pontos não são somados à pontuação objetiva ou discursiva

  Cenário: Não aprovar quem zerou um conteúdo da prova objetiva
    Dado que alcancei pelo menos 60 por cento da pontuação objetiva total
    Mas não acertei nenhuma questão de um conteúdo
    Quando finalizo o simulado
    Então sou reprovado na etapa objetiva

  Cenário: Aprovar ao atingir exatamente as notas mínimas
    Dado que atingi exatamente 60 pontos na objetiva sem zerar nenhum conteúdo
    E obtive exatamente 18 pontos na discursiva
    Quando finalizo o simulado
    Então sou aprovado na simulação

  Cenário: Reprovar por não atingir a nota mínima da discursiva
    Dado que a soma autodeclarada das questões discursivas é inferior a 18 pontos
    Quando finalizo o simulado
    Então sou reprovado na etapa discursiva
