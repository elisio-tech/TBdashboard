# TBdashboard

Sistema de gestão, controle e monitoramento de pacientes com tuberculose.

Resumo

Projeto web (Next.js + Firebase) para registrar, acompanhar e gerar relatórios sobre pacientes com TB, permitindo controle clínico, histórico de tratamentos, indicadores e dashboards para profissionais de saúde.

Principais objetivos

- Gerir cadastros de pacientes e tratamentos
- Monitorar adesão e evolução clínica
- Gerar indicadores e visualizações para apoio à decisão
- Integrar com Firebase (Autenticação, Firestore e regras de segurança)

Tecnologias

- Next.js 16 (app router)
- React 19, TypeScript
- Firebase (Firestore, Auth, Admin)
- Tailwind CSS

Pré-requisitos

- Node.js 18+ (recomendado)
- npm, yarn ou pnpm
- Conta e projeto Firebase (Firestore) com credenciais de serviço para algumas operações

Instalação e execução local

1. Clonar o repositório:

   git clone <repo-url>
   cd netcare

2. Instalar dependências:

   npm install
   # ou yarn

3. Criar arquivo de ambiente (.env) com as variáveis do Firebase (exemplo abaixo).

4. Executar em desenvolvimento:

   npm run dev

   Abrir http://localhost:3000

Variáveis de ambiente (exemplo)

Configure as variáveis abaixo no arquivo .env ou no provedor de hospedagem:

NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Para scripts administrativos/serviço (Service Account):
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=

Observação: ao colar FIREBASE_PRIVATE_KEY, preserve quebras de linha ou use a forma de escape adequada (\n) conforme seu ambiente.

Scripts úteis (package.json)

- npm run dev        — servidor de desenvolvimento
- npm run build      — compilar para produção
- npm run start      — iniciar build em produção
- npm run lint       — checar com ESLint
- npm run bootstrap:admin — criar administrador inicial (usa scripts/set-initial-admin.mjs, depende de .env com credenciais)
- npm run deploy:firestore-rules — publicar regras do Firestore (usa .env)

Configuração do Firebase

1. Criar projeto no Firebase Console.
2. Habilitar Firestore e Authentication conforme necessidade.
3. Criar Service Account (IAM) e gerar chave para variáveis FIREBASE_CLIENT_EMAIL e FIREBASE_PRIVATE_KEY.
4. Preencher as variáveis NEXT_PUBLIC_* com as credenciais do app web.

Inicialização do sistema

- Após configurar .env, rodar npm run dev para verificar a aplicação localmente.
- Se necessário criar um usuário administrador inicial, executar:

  npm run bootstrap:admin

- Para publicar regras do Firestore:

  npm run deploy:firestore-rules

Deploy

- Recomendado: Vercel (configurar variáveis de ambiente no painel). Alternativa: build+start em um servidor Node.

Contribuição

- Filiais (branches) para features e PRs. Siga convenções de lint e TypeScript.

Licença

- Definir licença do projeto conforme necessidade.

Contato

- Para dúvidas ou suporte, abrir issue neste repositório.

