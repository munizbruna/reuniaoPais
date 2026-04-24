import React, { useState, useEffect, useRef } from "react";

// Descomente a linha abaixo no seu projeto local para importar o CSS global:
// import './index.css';

// Ícones SVG nativos para substituir o lucide-react e evitar conflito de hooks
const UsersIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const HeartIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

const MessageCircleIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
  </svg>
);

const Share2Icon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
    <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
  </svg>
);

// Dados de exemplo baseados no snippet fornecido para funcionar imediatamente
const sampleCSV = `Carimbo de data/hora,Endereço de e-mail,Qual assunto você acredita que tenha sido mais interessante dos que viu até agora?,Qual das atividades que fez até agora sentiu mais gratificação ao concluir?,Inclua um print ou vídeo curto da atividade que mencionou acima,Qual a sua expectativa para este final de semestre?
2026-04-23 08:02:30,isabela.carreira@edu.senai.br,Html/Css,"fazer aquele site, com lista de tres e tals",https://drive.google.com/open?id=1uyvG1w-YcFYzcS0_g2MOE9FlAdZcMEph,"mesmo tendo chegado depois, espero conseguir atingir as expectativas dos professores"
2026-04-23 08:03:11,orlando.l.neto@aluno.senai.br,Html/css/c#,html,https://drive.google.com/open?id=1G9u5H7NJv0aYEispSCapoWZhb4qyb52V,Vai ser bom em geral
2026-04-23 08:04:05,joao.p.rodrigues9@edu.senai.br,HTML/CSS,Criação de um Layout de site no HTML/CSS,https://drive.google.com/open?id=1CArGIXzDIDxoQCm8tqMCQu5Kq8j46dOv,Boa
2026-04-23 08:14:45,ana.lemes@edu.senai.br,html,"A atividade de montar um ""folheto"" em html",https://drive.google.com/open?id=1cqgE-xnyfXUVeIpVTk6d7_p2ds4f45c2,"Não sei, acho que não tenho expectativas"
2026-04-23 08:16:09,isabelle.kayano@edu.senai.br,Html?,De fazer o site com alista la,"https://drive.google.com/open?id=1uXjzmPv5YeBISPLv0OIkYGkQpgQ7rf_f, https://drive.google.com/open?id=1GwR3Wmj014S7cAzaOOMBts7Ud_z1B50H",SABER USAR O CSS
2026-04-23 08:18:02,leticia.d.costa@edu.senai.br,o que eu achei mais interessante é HTML,as listas de HTML,https://drive.google.com/open?id=1OlUQeNFuuRzf335kDTM6kRWYImS-S8sF,Estar conseguindo fazer programação sozinha sem ajuda`;

// Parser simples para CSV
function parseCSVLine(text) {
  let value = "",
    inQuotes = false,
    result = [];
  for (let i = 0; i < text.length; i++) {
    let char = text[i];
    if (inQuotes) {
      if (char === '"') {
        if (i < text.length - 1 && text[i + 1] === '"') {
          value += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        value += char;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
      } else if (char === ",") {
        result.push(value.trim());
        value = "";
      } else {
        value += char;
      }
    }
  }
  result.push(value.trim());
  return result;
}

const extractDriveImageUrls = (urlsString) => {
  if (!urlsString) return [];
  const links = urlsString.split(",").map((l) => l.trim());
  return links
    .map((link) => {
      const match = link.match(/id=([a-zA-Z0-9_-]+)/);
      if (match && match[1]) {
        return `https://drive.google.com/uc?export=view&id=${match[1]}`;
      }
      return null;
    })
    .filter(Boolean);
};

const extractPseudoUser = (email) => {
  if (!email) return "@aluno.anonimo";
  return `@${email.split("@")[0]}`;
};

// Paleta de gradientes para os avatares
const avatarGradients = [
  "from-purple-500 to-blue-500",
  "from-pink-500 to-rose-500",
  "from-green-400 to-cyan-500",
  "from-yellow-400 to-orange-500",
  "from-indigo-500 to-purple-500",
  "from-red-500 to-pink-500",
  "from-teal-400 to-emerald-500",
  "from-blue-400 to-indigo-500",
];

// Gera uma cor consistente baseada no nome do utilizador
const getAvatarStyle = (username) => {
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % avatarGradients.length;
  return avatarGradients[index];
};

// Transforma os inputs secos em frases naturais
const naturalizeComment = (type, rawText) => {
  if (!rawText || rawText.trim() === "") return null;
  const text = rawText.trim();

  const assuntoTemplates = [
    `Curti muito aprender sobre ${text}!`,
    `Acho que ${text} foi a melhor parte até agora.`,
    `Achei ${text} super interessante 💡`,
    `O que mais gostei foi: ${text}.`,
  ];

  const gratificacaoTemplates = [
    `Foi muito gratificante conseguir fazer ${text}!`,
    `${text} deu trabalho, mas valeu a pena 🚀`,
    `Maior satisfação foi terminar ${text}.`,
    `Fiquei feliz quando concluí: ${text}.`,
  ];

  const expectativaTemplates = [
    `Para o fim do semestre: ${text}.`,
    `Minha expectativa? ${text} 🙏`,
    `Espero que dê certo: ${text}!`,
    `Sobre minhas expectativas: ${text}.`,
  ];

  let templates = [];
  if (type === "assunto") templates = assuntoTemplates;
  else if (type === "gratificacao") templates = gratificacaoTemplates;
  else if (type === "expectativa") templates = expectativaTemplates;

  return templates[Math.floor(Math.random() * templates.length)];
};

const emojis = ['👍', '🚀', '💡', '🔥', '👏', '💯', '🤩', '👀', '⚡️', '🙌', '✨', '👌', '♥️', '✅', '👨‍💻', '😎', '🫠'];

// Imagens da pasta local
const localFolderImages = [
  '/assets/foto1.jpg',
  '/assets/foto2.jpg',
  '/assets/foto3.jpg',
  '/assets/foto4.jpg',
  '/assets/foto5.jpg', 
  '/assets/foto6.jpg',
  '/assets/foto7.jpg',
  '/assets/foto8.jpg',
  '/assets/foto9.jpg',
  '/assets/foto10.jpg',
  '/assets/foto11.jpg',
  '/assets/foto12.jpg',
  '/assets/foto13.jpg',
  '/assets/foto14.jpg',
  '/assets/foto15.jpg',
  '/assets/foto16.jpg',
  '/assets/foto17.jpg',
  '/assets/foto18.jpg',
  '/assets/foto19.jpg',
  '/assets/foto20.jpg',
  '/assets/foto21.jpg',
  '/assets/foto22.jpg',
  '/assets/foto23.jpg',
  '/assets/foto24.jpg',
  '/assets/foto25.jpg',
  '/assets/foto26.jpg',
  '/assets/foto27.jpg',
  '/assets/foto28.jpg',
  '/assets/foto29.jpg',
  '/assets/foto30.jpg',
  '/assets/foto31.jpg',
  '/assets/foto32.jpg',
  '/assets/foto33.jpg',
  '/assets/foto34.jpg',
  '/assets/foto35.jpg'
];

export default function App() {
  const [csvImages, setCsvImages] = useState([]);
  const [allComments, setAllComments] = useState([]);
  const [visibleComments, setVisibleComments] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [reactions, setReactions] = useState([]);

  const commentsEndRef = useRef(null);

  // Prioriza as imagens "locais". Se o array estiver vazio, usa as que vieram do CSV.
  const activeImages =
    localFolderImages.length > 0 ? localFolderImages : csvImages;

  const processCSV = (csvString) => {
    const lines = csvString.split("\n").filter((l) => l.trim() !== "");
    if (lines.length < 2) return;

    const parsedData = lines.slice(1).map(parseCSVLine);

    let extractedImages = [];
    let extractedComments = [];

    parsedData.forEach((row) => {
      if (row.length >= 6) {
        const user = extractPseudoUser(row[1]);

        // Mantém a extração de imagens do CSV caso decida usar como fallback
        const rowImages = extractDriveImageUrls(row[4]);
        extractedImages = [...extractedImages, ...rowImages];

        const assuntoMsg = naturalizeComment("assunto", row[2]);
        const gratificacaoMsg = naturalizeComment("gratificacao", row[3]);
        const expectativaMsg = naturalizeComment("expectativa", row[5]);

        if (assuntoMsg)
          extractedComments.push({
            id: crypto.randomUUID(),
            user,
            text: assuntoMsg,
          });
        if (gratificacaoMsg)
          extractedComments.push({
            id: crypto.randomUUID(),
            user,
            text: gratificacaoMsg,
          });
        if (expectativaMsg)
          extractedComments.push({
            id: crypto.randomUUID(),
            user,
            text: expectativaMsg,
          });
      }
    });

    extractedComments.sort(() => Math.random() - 0.5);

    // Salva imagens do CSV apenas para fallback, caso não existam imagens locais.
    setCsvImages(
      extractedImages.length > 0
        ? extractedImages
        : [
            "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
          ],
    );
    setAllComments(extractedComments);
    setVisibleComments([]);
    setCurrentImageIndex(0);
  };

  useEffect(() => {
    processCSV(sampleCSV);
  }, []);

  // Slide Show
  useEffect(() => {
    if (activeImages.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % activeImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [activeImages]);

  // Live Comments
  useEffect(() => {
    if (allComments.length === 0) return;
    let commentIndex = 0;
    const interval = setInterval(() => {
      const newComment = allComments[commentIndex];
      setVisibleComments((prev) => {
        const updated = [...prev, newComment];
        if (updated.length > 15) return updated.slice(updated.length - 15);
        return updated;
      });
      commentIndex = (commentIndex + 1) % allComments.length;
    }, 3000);

    return () => clearInterval(interval);
  }, [allComments]);

  // Auto-scroll comentários
  useEffect(() => {
    commentsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [visibleComments]);

  // Gerador randômico de reações (emojis flutuantes)
  useEffect(() => {
    const generateReaction = () => {
      const newReaction = {
        id: crypto.randomUUID(),
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        rightOffset: Math.floor(Math.random() * 80) + 20, // Distância da borda direita em px
        duration: Math.random() * 2 + 3, // Duração da animação entre 3s e 5s
      };

      setReactions((prev) => [...prev, newReaction]);

      setTimeout(() => {
        setReactions((prev) => prev.filter((r) => r.id !== newReaction.id));
      }, newReaction.duration * 1000);
    };

    // Gera reações em intervalos aleatórios entre 600ms e 2000ms
    const loop = () => {
      generateReaction();
      timeoutId = setTimeout(loop, 600 + Math.random() * 1400);
    };

    let timeoutId = setTimeout(loop, 1000);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden font-sans">
      {/* Background Slideshow */}
      {activeImages.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
            index === currentImageIndex ? "opacity-60" : "opacity-0"
          }`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}

      {/* Overlay Escuro */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />

      {/* Header */}
      <div className="absolute top-6 left-6 z-20 flex items-center gap-3 bg-black/40 backdrop-blur-md px-5 py-3 rounded-full border border-white/10 shadow-lg">
        <UsersIcon className="text-white w-6 h-6" />
        <div className="text-white">
          <h1 className="font-bold text-lg leading-tight tracking-wide">
            1DTM 2026
          </h1>
          <p className="text-xs text-gray-300 font-medium">
            Reunião de Pais - 1º Semestre
          </p>
        </div>
      </div>

      {/* Reações Flutuantes (Emojis) */}
      <div className="absolute inset-y-0 right-0 w-32 pointer-events-none overflow-hidden z-10">
        {reactions.map((r) => (
          <div
            key={r.id}
            className="absolute bottom-0 text-3xl animate-float-up drop-shadow-lg"
            style={{
              right: `${r.rightOffset}px`,
              animationDuration: `${r.duration}s`,
            }}
          >
            {r.emoji}
          </div>
        ))}
      </div>

      {/* Interações na Direita */}
      <div className="absolute bottom-10 right-6 z-20 flex flex-col items-center gap-6 text-white">
        <div className="flex flex-col items-center gap-1 cursor-pointer hover:scale-110 transition">
          <div className="bg-black/40 p-3 rounded-full backdrop-blur-md border border-white/10">
            <HeartIcon className="w-7 h-7 fill-red-500 text-red-500" />
          </div>
          <span className="text-xs font-semibold">Reacts</span>
        </div>
        <div className="flex flex-col items-center gap-1 cursor-pointer hover:scale-110 transition">
          <div className="bg-black/40 p-3 rounded-full backdrop-blur-md border border-white/10">
            <MessageCircleIcon className="w-7 h-7" />
          </div>
          <span className="text-xs font-semibold">{allComments.length}</span>
        </div>
        <div className="flex flex-col items-center gap-1 cursor-pointer hover:scale-110 transition">
          <div className="bg-black/40 p-3 rounded-full backdrop-blur-md border border-white/10">
            <Share2Icon className="w-7 h-7" />
          </div>
          <span className="text-xs font-semibold">Share</span>
        </div>
      </div>

      {/* Comentários */}
      <div className="absolute bottom-0 left-0 w-full max-w-md h-2/3 p-6 flex flex-col justify-end z-20 pointer-events-none">
        <div
          className="flex flex-col gap-4 overflow-hidden h-full mask-image-b"
          style={{
            WebkitMaskImage:
              "linear-gradient(to top, black 80%, transparent 100%)",
          }}
        >
          <div className="flex flex-col gap-4 justify-end min-h-full pb-4">
            {visibleComments.map((comment) => (
              <div
                key={comment.id}
                className="flex items-start gap-3 animate-fade-in-up"
              >
                <div
                  className={`w-9 h-9 rounded-full bg-gradient-to-tr ${getAvatarStyle(comment.user)} flex items-center justify-center flex-shrink-0 shadow-lg border border-white/20`}
                >
                  <span className="text-white font-bold text-sm uppercase">
                    {comment.user.charAt(1)}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-white/80 font-bold text-sm drop-shadow-md">
                    {comment.user}
                  </span>
                  <p className="text-white text-[15px] leading-snug drop-shadow-lg break-words">
                    {comment.text}
                  </p>
                </div>
              </div>
            ))}
            <div ref={commentsEndRef} />
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.4s ease-out forwards;
        }

        @keyframes floatUp {
          0% { transform: translateY(0) scale(0.8); opacity: 0; }
          10% { opacity: 1; transform: translateY(-10vh) scale(1); }
          80% { opacity: 0.8; }
          100% { transform: translateY(-80vh) scale(1.3); opacity: 0; }
        }
        .animate-float-up {
          animation-name: floatUp;
          animation-timing-function: ease-in;
          animation-fill-mode: forwards;
        }
      `}} />
    </div>
  );
}