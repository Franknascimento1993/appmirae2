# Mirae – Ultra Simples

Siga só 3 passos:

## 1) Subir para o GitHub
- Acesse github.com → New Repository → **mirae-ultra-simples** (público ou privado).
- Clique **Add file → Upload files** e envie **tudo desta pasta** (descompacte o .zip antes).

## 2) Configurar variáveis (apenas 4 campos)
No GitHub: **Settings → Secrets and variables → Actions → New repository secret**
- `NEXT_PUBLIC_SUPABASE_URL` = URL do seu projeto Supabase
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` = anon key do Supabase
- `NEXTAUTH_URL` = http://localhost:3000 (para rodar local) ou sua URL quando publicar
- `NEXTAUTH_SECRET` = qualquer string segura (ex.: gerada em https://generate-secret.vercel.app/32)

## 3) Rodar localmente
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```
Abra **http://localhost:3000**.

---

### Deploy fácil (Vercel)
- Vá em **vercel.com → New Project → Import Git Repository** (seu repo do GitHub)
- Em “Environment Variables”, cole as mesmas 4 variáveis acima
- Clique **Deploy**

Pronto. Depois a gente incrementa o feed, oportunidades e trabalhos conectando no Supabase.
