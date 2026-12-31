export const faqCategories = [
  'Modelos e acesso',
  'Arquivos e contêineres',
  'Tokens e API',
  'Varreduras e formulários',
] as const

export type FaqCategory = (typeof faqCategories)[number]

export type FaqItem = {
  category: FaqCategory
  question: string
  /** Markdown */
  answer: string
}

export const faqItems: FaqItem[] = [
  {
    category: 'Modelos e acesso',
    question: 'Não consigo ver um modelo no catálogo',
    answer:
      'Modelos privados só ficam visíveis para colaboradores. Peça ao responsável pelo modelo para incluir você. Limpe também pesquisas ou filtros ativos e atualize a página se o modelo acabou de ser criado.',
  },
  {
    category: 'Modelos e acesso',
    question: 'Não consigo editar um modelo ou criar uma versão',
    answer:
      'Somente **proprietários** e **colaboradores** podem editar fichas de modelo e criar versões (versão no formato semver, com notas da versão). Confira o seu papel na aba Configurações do modelo.',
  },
  {
    category: 'Modelos e acesso',
    question: 'Como excluo um modelo?',
    answer:
      'Abra o modelo, vá em **Configurações**, role até a seção **Exclusão** e clique em **Excluir modelo**. Digite o nome exato do modelo para confirmar. É preciso ter permissão de **exclusão**. A exclusão é permanente e remove versões, arquivos, imagens e pedidos de acesso; só um administrador pode recuperá-lo, em casos raros. Consulte [Exclusão de modelo](/docs/users/deletion/model-deletion).',
  },
  {
    category: 'Modelos e acesso',
    question: 'Não consigo baixar arquivos mesmo tendo acesso',
    answer:
      'O pedido de acesso precisa estar **aprovado**, e não apenas enviado. Confira o status na página do modelo. Modelos com **acesso sem governança** não exigem pedido de acesso.',
  },
  {
    category: 'Arquivos e contêineres',
    question: 'Não consigo enviar ou baixar uma imagem de contêiner',
    answer:
      'Confira se você está autenticado com `docker login`. O token precisa da permissão `image:push` ou `image:read` e deve estar restrito ao modelo (ou a "Todos os modelos"). O download também exige um pedido de acesso aprovado, salvo quando o acesso não é governado.',
  },
  {
    category: 'Tokens e API',
    question: 'Como crio um token?',
    answer:
      'Vá em **Usuário (canto superior direito) > Configurações > Autenticação** e clique em **Adicionar token**. Consulte [Tokens de acesso pessoal](/docs/users/programmatically-using-bailo/personal-access-tokens).',
  },
  {
    category: 'Tokens e API',
    question: 'Meu token não funciona ou perdi a chave secreta',
    answer:
      'Confira se o token tem as permissões corretas, se está restrito ao modelo certo e se você está usando a chave de acesso e a chave secreta correspondentes. A chave secreta é exibida só uma vez; se ela for perdida, exclua o token e crie outro.',
  },
  {
    category: 'Varreduras e formulários',
    question: 'Estou com problemas de esquema ou formulário',
    answer:
      'Preencha todos os campos obrigatórios e confira os formatos de data. Um campo somente leitura pode depender do valor de outro campo. Somente esquemas **ativos** podem ser selecionados ao criar um modelo; peça ao administrador se algum estiver faltando.',
  },
  {
    category: 'Varreduras e formulários',
    question: 'Uma varredura apontou problemas',
    answer:
      'O **ClamAV** sinaliza malware; não distribua o arquivo até a investigação. O **ModelScan** sinaliza desserialização insegura (por exemplo, em arquivos pickle). O **Trivy** informa vulnerabilidades de imagem (CVEs); atualize imagens-base ou dependências. Você pode repetir a varredura após o intervalo de espera ou uma atualização se acreditar que se trata de um falso positivo.',
  },
]
