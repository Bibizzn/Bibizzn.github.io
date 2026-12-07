# Linktree da Bibizzn

Página de links própria, feita em um único arquivo `index.html` (sem dependências).

## Arquivos
- `index.html`: a página inteira.
- `avatar.gif`: sua foto de perfil. Troque por uma imagem maior (quadrada, uns 400×400) com o mesmo nome.

## Como editar os links
Abra `index.html` em qualquer editor (até o Bloco de Notas) e procure o bloco **EDITE AQUI**.
Cada botão é uma linha assim:

```js
{ titulo: "TikTok", sub: "@bibizzn · 2K seguidores", url: "https://www.tiktok.com/@bibizzn", icone: "tiktok" },
```

- `titulo`: texto grande do botão
- `sub`: linha pequena embaixo (pode deixar `""`)
- `url`: o link
- `icone`: tiktok, twitch, youtube, instagram, loja, discord, presente ou x
- `imagem`: opcional, um arquivo de imagem no lugar do ícone

Para adicionar um botão, copie uma linha e cole embaixo. Para tirar, apague a linha.
`aoVivo: true` mostra o selo "ao vivo agora na Twitch" em cima do seu nome.

## Como colocar no ar (GitHub Pages, de graça)
1. Crie uma conta em github.com e um repositório público chamado `SEUUSUARIO.github.io`.
2. Em **Add file → Upload files**, envie `index.html` e `avatar.gif`.
3. Em **Settings → Pages**, escolha a branch `main` e salve.
4. Em 1 ou 2 minutos a página fica em `https://SEUUSUARIO.github.io`.

Outras opções igualmente fáceis: Netlify Drop (arraste a pasta em app.netlify.com/drop) ou Vercel.
