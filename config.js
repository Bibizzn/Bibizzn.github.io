/* ==========================================================
   EDITE AQUI: é só trocar os textos e links abaixo
   Link com url "#" fica escondido até você colocar o endereço.
   Só aparecem links que começam com https://
   Este arquivo é público: nunca coloque senha, token ou webhook aqui.
   ========================================================== */
const CONFIG = {
  nome: "Bibizzn",
  tags: ["Streamer", "Criadora de conteúdo", "Short & Long form"],
  email: { usuario: "bibizzn.jubiz", dominio: "gmail.com" },   // separado pra dificultar robôs de spam
  frase: "obrigada por estar aqui",
  aoVivo: false,                          // true = mostra o selo "ao vivo agora"
  linkLive: "https://www.twitch.tv/bibizzn",

  // Card grande com imagem
  destaque: { titulo: "Lives na Twitch", sub: "Vem assistir e bater papo no chat", url: "https://www.twitch.tv/bibizzn", icone: "twitch",
              imagem: "live.jpg", descricaoImagem: "Arte da Bibizzn de vestido branco, sentada numa varanda com girassóis, segurando um sino de vento",
              etiqueta: "1 ano de live" },

  // Grupos de botões (ícones: tiktok, twitch, youtube, instagram, loja, discord, presente, x, email)
  grupos: [
    { titulo: "Vídeos", links: [
      { titulo: "YouTube", sub: "Bibizznn · 1,4K inscritos", url: "https://www.youtube.com/@Bibizznn", icone: "youtube" },
      { titulo: "TikTok",  sub: "@bibizzn · 2K seguidores",  url: "https://www.tiktok.com/@bibizzn", icone: "tiktok" }
    ]},
    { titulo: "Comunidade", links: [
      { titulo: "Servidor do Discord", sub: "Entrada gratuita", url: "https://discord.gg/bibizzn", icone: "discord" },
      { titulo: "Instagram", sub: "@bibiz.zn", url: "https://www.instagram.com/bibiz.zn", icone: "instagram" }
    ]},
    { titulo: "Apoie a Bibi", links: [
      { titulo: "Stream Store", sub: "Lojinha oficial", url: "https://streamelements.com/bibizzn/store", icone: "loja" },
      { titulo: "Wishlist no Throne", sub: "Mimos para a live", url: "https://throne.com/bibizzn", icone: "presente" }
    ]}
  ],

  // Ícones pequenos embaixo da bio
  sociais: [
    { icone: "twitch",    url: "https://www.twitch.tv/bibizzn" },
    { icone: "youtube",   url: "https://www.youtube.com/@Bibizznn" },
    { icone: "tiktok",    url: "https://www.tiktok.com/@bibizzn" },
    { icone: "instagram", url: "https://www.instagram.com/bibiz.zn" },
    { icone: "discord",   url: "https://discord.gg/bibizzn" },
    { icone: "x",         url: "https://x.com/bibizznn" }
  ],

  rodape: "bibizzn.com.br"
};
