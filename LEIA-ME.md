# Door Quest — como publicar no GitHub Pages

Esta pasta é o jogo pronto para ficar no seu GitHub, em um endereço como
`https://marckitto.github.io/doorquest/`.

## O que tem aqui

| Arquivo | Para que serve |
|---|---|
| `index.html` | O jogo |
| `manifest.webmanifest` | Faz o celular tratar o jogo como app (nome, ícone, tela cheia) |
| `sw.js` | Guarda o jogo no celular para funcionar sem internet |
| `icons/` | Ícones da tela inicial |
| `vendor/three.min.js` | Motor 3D (licença MIT, em `vendor/three-LICENSE.txt`) |

## Publicar (uma vez só, ~5 minutos)

1. Entre em github.com com a sua conta e clique em **New repository**.
2. Nome: `doorquest`. Deixe **Public**. Clique em **Create repository**.
3. Na página do repositório, clique em **uploading an existing file**
   (ou **Add file → Upload files**).
4. Arraste **todo o conteúdo desta pasta** (os arquivos e as pastas `icons` e `vendor`)
   para a área de upload. Clique em **Commit changes**.
5. Vá em **Settings → Pages**. Em *Build and deployment*, escolha
   **Deploy from a branch**, branch **main**, pasta **/ (root)**, e clique em **Save**.
6. Espere 1–2 minutos. O jogo fica em `https://marckitto.github.io/doorquest/`.

## Instalar no celular dele

- **Android (Chrome):** abra o endereço, toque no menu ⋮ → **Instalar app**
  (ou **Adicionar à tela inicial**).
- **iPhone (Safari):** abra o endereço, toque em **Compartilhar** →
  **Adicionar à Tela de Início**.

O ícone da porta com olhos aparece na tela e o jogo abre em tela cheia.
Depois de abrir uma vez com internet, ele funciona offline.

## Atualizar o jogo depois

1. No repositório, abra `index.html` → ícone de lápis, ou faça **Upload files**
   de novo com o arquivo novo (ele substitui).
2. Na próxima vez que o celular abrir o jogo com internet, ele já pega a versão nova.
3. Se algum dia mudar outros arquivos (ícones, `three.min.js`), troque também
   `doorquest-v1` por `doorquest-v2` dentro de `sw.js`.

## Observações

- O progresso (diamantes, níveis, roupas, recorde) fica salvo no navegador do celular.
  Ele não passa do link do Claude para este endereço, nem de um celular para outro.
- A voz em inglês vem do próprio celular. Se ela não sair, veja o aviso na Área do pai.
