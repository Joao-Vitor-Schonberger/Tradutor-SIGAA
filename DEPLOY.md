# Guia de Publicação: GitHub & Vercel

Este guia descreve de forma direta os passos para hospedar o código no GitHub e publicar a aplicação na Vercel (100% gratuito).

---

## Passo 1: Subir o projeto para o GitHub

1. **Crie um repositório no GitHub:**
   * Acesse [github.com](https://github.com/) e crie um novo repositório público ou privado (ex: `sigaa-schedules-translator`).
   * Não inicialize com README, `.gitignore` ou licença (deixe em branco).

2. **Inicialize e envie o código localmente:**
   Abra o terminal no diretório da sua aplicação (`SAAS`) e execute os comandos:
   ```bash
   # Inicializar o repositório git
   git init

   # Adicionar todos os arquivos
   git add .

   # Salvar as alterações
   git commit -m "feat: versao inicial do tradutor"

   # Definir a branch principal como main
   git branch -M main

   # Conectar ao repositório do GitHub (Substitua pela sua URL)
   git remote add origin https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git

   # Enviar o código
   git push -u origin main
   ```

---

## Passo 2: Deixar a aplicação online na Vercel

1. **Conecte sua conta:**
   * Acesse [vercel.com](https://vercel.com/) e crie uma conta gratuita conectada com o seu GitHub.

2. **Importe o projeto:**
   * No painel da Vercel, clique em **Add New...** > **Project**.
   * Autorize a leitura de repositórios (se necessário) e clique em **Import** ao lado do repositório que você acabou de criar.

3. **Deploy:**
   * Como a aplicação é estática (`index.html` puro), você **não precisa configurar nada**.
   * Deixe as configurações padrões e clique em **Deploy**.
   * Em menos de 1 minuto, a Vercel gerará um link público (`https://seu-projeto.vercel.app`) para você usar e compartilhar.

---
*ponytail: Deploy simplificado sem necessidade de build-steps ou configurações de framework.*
