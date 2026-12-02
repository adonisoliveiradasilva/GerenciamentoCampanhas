# Sistema de Gestão de Doações - Projeto Integrador II

## 📌 Objetivos do Sistema

O sistema tem como objetivo principal gerenciar doações para campanhas beneficentes de uma Igreja Evangélica, solucionando dificuldades logísticas. A plataforma visa rastrear a origem e o destino de cada doação, evitando estoques cheios, itens ociosos e facilitando o entendimento sobre o que ainda é necessário arrecadar, aumentando a efetividade das campanhas e diminuindo a sobrecarga dos responsáveis (Diáconos).

---

## ✨ Funcionalidades e Módulos Implementados (Protótipo Funcional)

- **Autenticação e Segurança:** Login com JWT, fluxo de primeiro acesso com senha temporária e recuperação de senha por e-mail (*Esqueci minha senha* / *Redefinir senha*).
- **Dashboard Gerencial:** Visão consolidada de arrecadações, progresso das campanhas e indicadores rápidos para tomada de decisão.
- **Gestão de Campanhas:** Criação, edição, acompanhamento de metas e status das campanhas beneficentes.
- **Gestão de Doadores:** Cadastro histórico de doadores para rastreabilidade da origem das doações.
- **Controle de Itens e Doações:** Registro de entradas de doações vinculadas a campanhas e doadores, controle de estoque de itens e histórico auditável de movimentações/saídas.
- **Gestão de Usuários e Perfil:** Controle de acesso baseado em perfis (Administrador e Diácono) e atualização de dados/senha pessoal (*Meus Dados*).

---

## 🛠 Tecnologias Utilizadas

### Frontend

- **Framework:** Angular (com suporte a deploy via Vercel em `vercel.json`)
- **Arquitetura Visual:** Atomic Design (`atoms`, `molecules`, `organisms`, `templates`) e organização por domínios (`domains`, `pages`, `core`)
- **UI & Componentes:** PrimeNG
- **Gerenciamento de Estado/Reatividade:** RxJS e Signals
- **Estilização:** SCSS com variáveis globais e suporte a tema escuro (Design System "Lumen")

### Backend

- **Framework:** .NET 10.0 (C# / ASP.NET Core Web API)
- **Arquitetura:** Clean Architecture (`Domain`, `Application`, `Infrastructure`, `Api` e `Tests`)
- **ORM & Banco de Dados:** Entity Framework Core + PostgreSQL (via Docker)
- **Segurança:** Autenticação via JWT (JSON Web Tokens) e hash de senhas com BCrypt (`BCrypt.Net-Next`)
- **E-mails:** Disparos via SMTP utilizando a biblioteca `MailKit`
- **Gerenciamento de Variáveis:** `DotNetEnv` (compartilhando o `.env` entre a API e o Docker)

---

## 📁 Estrutura do Repositório

```text
GerenciamentoCampanhas/
├── backend/
│   ├── Api/             # Controllers, Program.cs, configurações e endpoints REST
│   ├── Application/     # Services, DTOs e Interfaces de casos de uso
│   ├── Domain/          # Entidades, Enums, Models e Interfaces de repositório
│   ├── Infrastructure/  # AppDbContext, Migrations, Repositórios, IoC e Serviço de E-mail
│   ├── Tests/           # Testes unitários (xUnit, Moq, Coverlet) por camada
│   ├── Dockerfile       # Imagem de build/execução da API
│   ├── docker-compose.yml # Orquestração do banco PostgreSQL
│   └── SistemaDoacoes.slnx
├── frontend/
│   ├── public/          # Imagens e ativos estáticos
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/  # Atomic Design (atoms, molecules, organisms, templates)
│   │   │   ├── core/        # Interceptors HTTP e mocks
│   │   │   ├── domains/     # Serviços, modelos e formulários por domínio
│   │   │   └── pages/       # Páginas e rotas da aplicação
│   │   ├── environments/    # Configurações de ambiente (dev/prod)
│   │   └── styles/          # Arquitetura SCSS global, temas e overrides PrimeNG
│   ├── angular.json
│   └── package.json
└── readme.md
```

---

## ⚙️ Regras de Negócio (Core)

1. **Vínculo Obrigatório:** Todas as doações devem ser obrigatoriamente vinculadas a uma campanha específica no momento do registro.
2. **Logística de Recolhimento:** O recolhimento físico das doações fica estritamente condicionado aos horários previamente disponibilizados na plataforma (exigindo a presença de diáconos).
3. **Privacidade e Histórico:** O cadastro de doadores serve exclusivamente para registro histórico e rastreabilidade de origem.
4. **Destino Documentado:** Toda saída ou distribuição de produtos deve ter seu destino final devidamente documentado no sistema.

---

## 👥 Perfis de Acesso e Usuários

O sistema trabalha com dois perfis distintos para garantir a segurança e a delegação correta de tarefas:

- **Administrador:** Possui acesso total à plataforma. É o único com permissão para criar, editar ou desativar outros usuários (Administradores ou Diáconos), além de ter visão gerencial sobre todas as configurações do sistema.
- **Diácono:** Focado na operação logística. Tem permissão para registrar novas doações, vincular itens às campanhas e documentar a saída de produtos, mas não possui acesso à tela de gerenciamento de usuários.

### 🔐 Fluxo de Criação e Primeiro Acesso

O sistema utiliza um fluxo de **Senha Temporária** para garantir a segurança no onboard de novos membros:

1. **Criação:** Um Administrador cadastra o novo usuário informando apenas Nome, E-mail e Perfil. O formulário não solicita senha.
2. **Geração Segura:** O backend (.NET) gera automaticamente uma senha temporária forte (8 caracteres) e aplica o hash (BCrypt) no banco de dados.
3. **Notificação (E-mail):** O sistema envia um e-mail de boas-vindas real para o usuário contendo sua senha temporária.
4. **Primeiro Acesso:** O usuário faz o login com a senha recebida.
5. **Atualização de Segurança:** Através da tela "Meus Dados", o usuário deve cadastrar uma nova senha definitiva que cumpra os critérios rígidos (mínimo de 8 caracteres, contendo letra maiúscula, número e caractere especial).

---

## 🚀 Configuração, Build e Execução do Projeto

### Pré-requisitos

Certifique-se de ter as seguintes ferramentas instaladas na sua máquina:

- [Node.js](https://nodejs.org/) (v18+) e Angular CLI (`npm install -g @angular/cli`)
- [.NET SDK 10.0+](https://dotnet.microsoft.com/download)
- [Docker Desktop](https://www.docker.com/products/docker-desktop) (para rodar o banco de dados PostgreSQL)
- [Visual Studio Code](https://code.visualstudio.com/) (recomendado)

### 🛠️ Configuração Inicial (Primeira Vez)

Siga os passos abaixo na primeira vez que clonar o repositório na sua máquina:

1. **Configurar as Variáveis de Ambiente (Banco de Dados e E-mail):**
   - Navegue até a pasta `backend/` (onde está o arquivo `.env.example`).
   - Crie uma cópia chamada `.env` (não suba esse arquivo para o GitHub, ele já está protegido no `.gitignore`).
   - Preencha os dados do PostgreSQL, chave JWT e as configurações do servidor SMTP (para envio de e-mails):

     ```env
     # Configurações do Banco
     DB_USER=postgres
     DB_PASSWORD=sua_senha_secreta_aqui
     DB_NAME=DoacoesDb
     JWT_SECRET=ChaveSuperSecretaDoProjetoAqui

     # Configurações de E-mail (SMTP)
     SmtpSettings__Servidor=smtp.gmail.com
     SmtpSettings__Porta=587
     SmtpSettings__RemetenteNome=Sistema de Doacoes
     SmtpSettings__RemetenteEmail=seu-email@gmail.com
     SmtpSettings__Usuario=seu-email@gmail.com
     SmtpSettings__Senha=sua-senha-de-app
     ```

   - *Nota: Tanto o Docker Compose quanto a API .NET leem este arquivo.*

2. **Restaurar Pacotes e Compilar o Backend:**

   ```bash
   cd backend
   dotnet restore
   dotnet build SistemaDoacoes.slnx
   ```

3. **Instalar Dependências e Validar Build do Frontend:**

   ```bash
   cd frontend
   npm install
   npm run build
   ```

---

### ⚡ Como Rodar o Projeto (Recomendado via VS Code)

Configuramos um arquivo `.vscode/tasks.json` para automatizar a inicialização de todo o ecossistema:

1. Abra a pasta raiz do projeto no **VS Code**.
2. Pressione o atalho **`Ctrl + Shift + B`** (ou `Cmd + Shift + B` no Mac).
3. O VS Code fará o seguinte automaticamente:
   - Subirá o container do PostgreSQL em background (na porta `5433`).
   - Dividirá o terminal inferior ao meio.
   - Iniciará a API .NET de um lado (aplicando as *migrations* pendentes automaticamente, caso configurado, ou prontas para uso).
   - Iniciará o Frontend Angular do outro.

- **Frontend:** `http://localhost:4200`
- **Backend (API / OpenAPI):** `http://localhost:5000` *(ou porta exibida no terminal da API)*

---

### 🖥️ Como Rodar Manualmente (Via Terminal)

Caso não esteja utilizando o VS Code, siga os passos abaixo em 3 abas de terminal:

**1. Subir o Banco de Dados (Docker):**

```bash
cd backend
docker-compose up -d
```

*(O banco rodará na porta `5433` local para evitar conflitos com outras instalações do PostgreSQL).*

**2. Aplicar as Migrations (caso não sejam aplicadas automaticamente na inicialização):**

```bash
cd backend
dotnet ef database update --project Infrastructure --startup-project Api
```

**3. Rodar a API (.NET):**

```bash
cd backend
dotnet run --project Api/Api.csproj
```

**4. Rodar o Frontend (Angular):**

```bash
cd frontend
npm start
```

---

## 🧪 Testes Unitários e Cobertura

O projeto possui suítes automatizadas de testes unitários no frontend e no backend, garantindo a qualidade do código e a estabilidade das regras de negócio.

### 1. Frontend (Angular — Jasmine + Karma)

Execute os testes unitários com coleta de cobertura na pasta `frontend`:

```bash
cd frontend
ng test --code-coverage
```

*(Para execução única em modo CI/headless sem watch, utilize `ng test --watch=false --code-coverage --browsers=ChromeHeadless`.)*

**Evidências de cobertura (394 testes executados · 100% aprovados):**

| Métrica | Cobertura | Detalhe |
| :--- | :---: | :---: |
| **Statements** | **95,80%** | 1187 / 1239 |
| **Branches** | **90,11%** | 310 / 344 |
| **Functions** | **92,10%** | 280 / 304 |
| **Lines** | **95,57%** | 1080 / 1130 |

### 2. Backend (.NET — xUnit + Moq + Coverlet)

Execute os testes unitários com coleta de cobertura na pasta `backend`:

```bash
cd backend
dotnet test Tests/Tests.csproj --settings Tests/coverlet.runsettings --collect:"XPlat Code Coverage" -c Release
```

*(O arquivo `Tests/coverlet.runsettings` exclui da métrica as migrations e códigos gerados automaticamente, e o parâmetro `-c Release` evita conflito caso a API já esteja rodando em `Debug`.)*

**Evidências de cobertura (46 testes executados · 100% aprovados):**

| Camada | Linhas | Branches |
| :--- | :---: | :---: |
| **Api (Controllers)** | **100,0%** | **100,0%** |
| **Application (Services + DTOs)** | **100,0%** | **90,2%** |
| **Domain (Entities + Models)** | **99,4%** | **100,0%** |
| **Infrastructure (Repositories, DbContext, DI, Email)** | **89,5%** | **50,0%** |
| **Total Geral** | **96,7%** *(1041 / 1077)* | **90,0%** *(180 / 200)* |

---

## 🔒 Dados de Login (Ambiente de Avaliação)

As migrations iniciais já realizam o *seed* dos usuários administradores para teste imediato da plataforma:

**1. Adonis:**

```text
E-mail: adonis.silva@aluno.ufop.edu.br
Senha:  123456
```

**2. Caique:**

```text
E-mail: caique.leite@aluno.ufop.edu.br
Senha:  123456
```

---

## 👨‍💻 Autores

- **Adonis Oliveira da Silva**
- **Caique Leite**

*Desenvolvido para a disciplina de Projeto Integrador II — UFOP (2026).*