# Linktree da Bibizzn

Página de links própria, estática e sem dependências externas.

## Arquivos
- `config.js`: seus textos e links. **É o único que você precisa editar no dia a dia.**
- `index.html`: a estrutura da página.
- `estilo.css`: o visual.
- `tema.js` e `app.js`: tema claro/escuro e montagem dos botões.
- `fontes/`: DM Sans e Unbounded (licença SIL Open Font), servidas daqui para não enviar dados ao Google.
- `_headers`: headers de segurança. Funciona na Netlify e no Cloudflare Pages; o GitHub Pages ignora.
- `avatar.gif`: sua foto de perfil. Troque por uma imagem maior (quadrada, uns 400×400) com o mesmo nome.

## Como editar os links
Abra `config.js` em qualquer editor (até o Bloco de Notas).
Cada botão é uma linha assim:

```js
{ titulo: "TikTok", sub: "@bibizzn · 2K seguidores", url: "https://www.tiktok.com/@bibizzn", icone: "tiktok" },
```

- `titulo`: texto grande do botão
- `sub`: linha pequena embaixo (pode deixar `""`)
- `url`: o link, sempre começando com `https://` (os outros ficam escondidos)
- `icone`: tiktok, twitch, youtube, instagram, loja, discord, presente, x ou email

Para adicionar um botão, copie uma linha e cole embaixo. Para tirar, apague a linha.
`aoVivo: true` mostra o selo "ao vivo agora na Twitch" embaixo da bio.

## Segurança
- Tudo aqui é público, inclusive o histórico do Git. Nunca coloque senha, token ou webhook.
- A página só carrega arquivos do próprio site. Para usar um embed (player da Twitch, por exemplo)
  ou um script de fora, é preciso liberar o domínio na `Content-Security-Policy`, que fica em
  **dois lugares**: `index.html` e `_headers`.
- Não use `style="..."`, `onclick="..."` nem `<script>` com código dentro do HTML: a política bloqueia.

## Como publicar
Envie **todos** os arquivos e a pasta `fontes/`. Só o `index.html` não basta.
