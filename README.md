# Hub de Projetos & Portfólio 🚀

Este é o meu hub de projetos e portfólio pessoal. A aplicação foi desenvolvida em **React** com **Vite** e **Tailwind CSS**, e está totalmente preparada para ser containerizada e hospedada em uma **VPS** utilizando **Docker** e **Docker Compose**.

---

## 🛠️ Tecnologias Utilizadas

- **Frontend**: [React 19](https://react.dev/), [Vite](https://vitejs.dev/), [Tailwind CSS](https://tailwindcss.com/)
- **Animações**: [Framer Motion](https://www.framer.com/motion/)
- **Servidor Web**: [Nginx](https://www.nginx.com/) (imagem Alpine estável para produção)
- **Containerização**: [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/)

---

## 📦 Estrutura do Projeto Docker

A infraestrutura do Docker está dividida em 3 arquivos principais:
1. **[Dockerfile](file:///c:/Projetos/Hub%20Portifolio/Dockerfile)**: Configuração multi-estágio (*multi-stage build*).
   - **Estágio 1 (Build)**: Utiliza Node.js 20-alpine para instalar as dependências de forma limpa (`npm ci`) e compilar os arquivos estáticos de produção (`npm run build`).
   - **Estágio 2 (Produção)**: Utiliza uma imagem leve do Nginx para servir a pasta `dist` gerada e expor na porta `80`.
2. **[nginx.conf](file:///c:/Projetos/Hub%20Portifolio/nginx.conf)**: Configuração customizada do Nginx com suporte a SPA (*Single Page Application*), compressão Gzip e cache automático de arquivos estáticos.
3. **[docker-compose.yml](file:///c:/Projetos/Hub%20Portifolio/docker-compose.yml)**: Define o serviço do container do portfólio, configurando reinicialização automática (`restart: always`), mapeamento de portas dinâmico por variáveis de ambiente e configurações de build locais.

---

## ⚙️ Variáveis de Ambiente

Antes de rodar a aplicação, crie um arquivo `.env` baseado no modelo existente:

```bash
cp .env.example .env
```

O arquivo `.env` possui as seguintes variáveis configuráveis:
- `PORT`: A porta do host na VPS/máquina local que será mapeada para o container do portfólio (por padrão: `8080`).

> [!IMPORTANT]
> **Aviso sobre Vite + Docker**: Como o Vite compila o código React em arquivos estáticos (HTML/JS/CSS) durante o build da imagem Docker, quaisquer variáveis de ambiente que comecem com `VITE_` precisam ser definidas no `.env` **antes** de construir a imagem. Se você alterar alguma variável frontend, deverá reconstruir a imagem usando `docker compose up --build`.

---

## 💻 Desenvolvimento Local

### 1. Sem Docker (Node.js local)

Para rodar o projeto diretamente em sua máquina de desenvolvimento com Node:

```bash
# Instalar dependências
npm install

# Rodar o servidor de desenvolvimento
npm run dev
```

Acesse em: `http://localhost:5173`

### 2. Com Docker (Simulação de Produção)

Para testar o container Nginx localmente:

1. Garanta que o arquivo `.env` existe (copiado de `.env.example`).
2. Execute o comando:

```bash
docker compose up -d --build
```

Acesse em: `http://localhost:8080` (ou na porta que você configurou no `.env`).

---

## 🌐 Guia de Implantação na VPS

Siga os passos abaixo para implantar este portfólio na sua VPS:

### 1. Instalar o Docker e Docker Compose na VPS
Se a sua VPS for Ubuntu/Debian, instale o Docker rodando:

```bash
sudo apt update
sudo apt install -y docker.io docker-compose-plugin
sudo systemctl enable --now docker
```

### 2. Clonar o Repositório
Faça o clone diretamente para a VPS:

```bash
git clone https://github.com/MicaelTek/portfolio.git hub-portfolio
cd hub-portfolio
```

### 3. Configurar Ambiente
Crie o arquivo `.env` para produção:

```bash
cp .env.example .env
```
*(Opcional)* Edite o arquivo `.env` usando `nano .env` para ajustar a porta de exposição se necessário (ex: `PORT=8080`).

### 4. Iniciar o Container
Suba a aplicação em segundo plano:

```bash
sudo docker compose up -d --build
```

### 5. Configurar proxy reverso com SSL (Recomendado)
Para apontar seu domínio (ex: `seu-dominio.com`) para o portfólio de forma segura com HTTPS, você pode usar o **Nginx** instalado diretamente na VPS como proxy reverso:

1. Instale o Nginx na VPS: `sudo apt install nginx -y`
2. Crie uma configuração para seu domínio em `/etc/nginx/sites-available/seu-dominio.com`:

```nginx
server {
    listen 80;
    server_name seu-dominio.com www.seu-dominio.com;

    location / {
        proxy_pass http://localhost:8080; # Substitua pela porta definida no seu .env
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

3. Habilite o site e reinicie o Nginx:
```bash
sudo ln -s /etc/nginx/sites-available/seu-dominio.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

4. Adicione SSL grátis com o Certbot (Let's Encrypt):
```bash
sudo apt install python3-certbot-nginx -y
sudo certbot --nginx -d seu-dominio.com -d www.seu-dominio.com
```

---

## 📁 Estrutura de Pastas

```text
├── public/             # Arquivos públicos e estáticos
├── src/
│   ├── assets/         # Imagens, mídias e vetores
│   ├── components/     # Componentes da interface do Portfólio
│   ├── contexts/       # Contextos (Ex: LanguageContext para Multi-idioma)
│   ├── hooks/          # Custom hooks do React
│   ├── App.jsx         # Componente raiz da aplicação
│   ├── index.css       # Configuração global de estilos e Tailwind
│   └── main.jsx        # Ponto de entrada do React
├── Dockerfile          # Instruções de build da imagem
├── docker-compose.yml  # Configuração dos serviços do Docker Compose
├── nginx.conf          # Servidor Nginx estático para o build
├── package.json        # Dependências e scripts npm
└── tailwind.config.js  # Definições do design system do Tailwind
```

---

Feito por [Micael Santos](https://github.com/MicaelTek). 🚀
