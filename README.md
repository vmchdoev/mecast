# meCast — Plataforma de gerenciamento e distribuição de podcasts

Aplicação web desenvolvida para facilitar o gerenciamento, organização e distribuição de podcasts. O projeto permite administrar séries e episódios, organizar informações dos conteúdos e preparar a publicação por meio de feeds RSS.

A aplicação utiliza arquitetura cliente-servidor, com frontend em Vue 3, API REST em Node.js e Express e persistência de metadados em PostgreSQL.

## Demonstração do sistema

### Dashboard

![Dashboard do meCast](docs/screenshots/Dashboard.png)

### Séries

![Tela de séries](docs/screenshots/Series.png)

### Episódios

![Tela de episódios](docs/screenshots/Episodios.png)

### Player

![Player do meCast](docs/screenshots/Player.png)

> As capturas de tela serão adicionadas à pasta `docs/screenshots/`.

## Funcionalidades

- **Gerenciamento de séries:** cadastro, listagem, edição e exclusão de séries.
- **Gerenciamento de episódios:** cadastro, listagem, edição e exclusão de episódios.
- **Metadados dos episódios:** armazenamento de título, descrição, nome do arquivo, tipo de mídia, tamanho e duração.
- **Upload de áudio:** seleção e armazenamento local de arquivos de áudio no navegador.
- **Player de áudio:** reprodução dos episódios cadastrados.
- **Organização de conteúdo:** associação de episódios às respectivas séries.
- **Persistência de dados:** armazenamento de séries e metadados dos episódios em PostgreSQL.
- **API REST:** comunicação entre frontend e backend para operações de gerenciamento.
- **Feed RSS:** funcionalidade de geração de feed para organização e distribuição dos episódios, ainda em evolução.

## Tecnologias utilizadas

### Frontend

- Vue 3
- JavaScript
- Vite
- HTML5
- CSS3
- Lucide Vue Next

### Backend

- Node.js
- Express
- JavaScript
- Prisma ORM
- CORS
- Dotenv

### Banco de dados e infraestrutura

- PostgreSQL 16
- Docker
- Docker Compose
- IndexedDB para armazenamento local dos arquivos de áudio

## Arquitetura

```text
meCast/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── routes/
│       └── server.js
├── docs/
│   └── screenshots/
├── src/
│   ├── services/
│   │   └── api.js
│   ├── App.vue
│   └── main.js
├── docker-compose.yml
├── index.html
└── package.json
```

## Requisitos

- Node.js
- npm
- Docker Desktop
- Git

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/vmchdoev/mecast.git
cd mecast
```

### 2. Configurar as variáveis de ambiente

Dentro da pasta `backend`, crie um arquivo `.env`:

```env
DATABASE_URL="postgresql://mecast:mecast_dev_password@localhost:5432/mecast?schema=public"
```

O Docker Compose utiliza `mecast_dev_password` como senha padrão para desenvolvimento local. Caso altere a senha do PostgreSQL, ajuste também a variável `DATABASE_URL`.

Não publique arquivos `.env` nem credenciais reais no repositório.

### 3. Iniciar o PostgreSQL

Na raiz do projeto, execute:

```bash
docker compose up -d
```

### 4. Configurar o backend

```bash
cd backend
npm install
npx prisma migrate deploy
npx prisma generate
npm run dev
```

A API ficará disponível em:

`http://localhost:3000`

Para verificar se o servidor está funcionando, acesse:

`http://localhost:3000/`

### 5. Iniciar o frontend

Em outro terminal, volte à raiz do projeto:

```bash
cd ..
npm install
npm run dev
```

Acesse o endereço apresentado pelo Vite, normalmente:

`http://localhost:5173`

## Endpoints principais da API

### Séries

| Método | Endpoint          | Descrição       |
| ------ | ----------------- | --------------- |
| GET    | `/api/series`     | Listar séries   |
| GET    | `/api/series/:id` | Buscar série    |
| POST   | `/api/series`     | Cadastrar série |
| PUT    | `/api/series/:id` | Atualizar série |
| DELETE | `/api/series/:id` | Excluir série   |

### Episódios

| Método | Endpoint            | Descrição          |
| ------ | ------------------- | ------------------ |
| GET    | `/api/episodes`     | Listar episódios   |
| GET    | `/api/episodes/:id` | Buscar episódio    |
| POST   | `/api/episodes`     | Cadastrar episódio |
| PUT    | `/api/episodes/:id` | Atualizar episódio |
| DELETE | `/api/episodes/:id` | Excluir episódio   |

### Upload de episódios

![Upload de episódios](docs/screenshots/Upload.png)

## Banco de dados

O PostgreSQL é utilizado para persistir as informações das séries e dos episódios, com gerenciamento de estrutura e consultas por meio do Prisma ORM.

O modelo de dados contempla:

- **Series:** informações das séries, incluindo título, descrição, autor e categoria.
- **Episode:** informações dos episódios, incluindo título, descrição, arquivo, tipo de mídia, tamanho, duração e associação com uma série.

As migrações do banco de dados estão versionadas no repositório.

Os arquivos de áudio são armazenados localmente no IndexedDB do navegador nesta versão do MVP. Portanto, o armazenamento dos arquivos ainda não é centralizado no servidor.

## Objetivo acadêmico

O meCast foi desenvolvido como projeto acadêmico de Engenharia de Computação, com o objetivo de aplicar conhecimentos de desenvolvimento web, arquitetura cliente-servidor, criação de APIs REST, integração com banco de dados relacional e organização de aplicações.

O projeto também proporciona experiência prática com Vue 3, Node.js, Express, PostgreSQL, Prisma ORM e Docker.

## Autor

Desenvolvido como projeto acadêmico de Engenharia de Computação.

**Repositório:** https://github.com/vmchdoev/mecast
