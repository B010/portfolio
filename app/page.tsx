// Importando bibliotecas
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

type Projeto = {
  nome: string;
  descricao: string;
  tags: string[];
  imagem?: string;
  github?: string;
  demo?: string;
};

const projetos: Projeto[] = [
  {
    nome: 'Riff Rush',
    demo: 'https://riffrush.com.br',
    imagem: '/projetos/riffrush.png',
    descricao: 'Jogo de ritmo para desktop com multijogador local e online para até 4 pessoas, em que o celular vira controle.',
    tags: ['Tauri 2', 'React 19', 'TypeScript', 'Rust', 'WASM'],
  },
  {
    nome: 'Aluga',
    imagem: '/projetos/aluga.png',
    descricao: 'Mapa de aluguéis pintado pelo preço para descobrir quais regiões cabem no bolso, com coleta e análise de anúncios.',
    tags: ['Python', 'SQLite', 'Mapas', 'Web scraping'],
    github: 'https://github.com/B010/aluga',
    demo: 'https://b010.github.io/aluga/',
  },
  {
    nome: 'Assistent',
    demo: 'https://d13r9t5jtn8u15.cloudfront.net/',
    descricao: 'Assistente de desktop no estilo dos clássicos do Windows: um personagem animado que conversa por LLM e, com sua permissão, executa comandos, lê arquivos e busca na web.',
    tags: ['Node.js', 'LLM', 'Desktop'],
  },
  {
    nome: 'SmartSale PDV',
    descricao: 'PDV em nuvem, multi-tenant e offline-first para varejo e franquias: a venda não para quando a internet cai.',
    tags: ['React', 'TypeScript', '.NET 10', 'SQL Server', 'PWA'],
  },
  {
    nome: 'Freedom',
    demo: 'https://controlefinanceiro-a280c-hub.web.app/',
    imagem: '/projetos/freedom.png',
    descricao: 'Hub de SaaS gratuitos com login único (Google): monorepo com um backend .NET modular servindo vários apps.',
    tags: ['.NET', 'Firebase', 'Docker', 'Monorepo'],
  },
  {
    nome: 'A Lot of Damage',
    imagem: '/projetos/a-lot-of-damage.jpg',
    descricao: 'Jogo em Unity com arquitetura modular: combate, rede, mundo, UI e testes automatizados.',
    tags: ['Unity', 'C#', 'Multiplayer'],
  },
  {
    nome: 'Restos do Mar',
    descricao: 'Jogo 2D de sobrevivência, gestão e automação: náufragos numa ilha que mais tarde constroem robôs com sucata. Simulação em C# puro testada com xUnit.',
    tags: ['Godot 4', 'C#', 'xUnit'],
  },
  {
    nome: 'Controle Financeiro',
    descricao: 'App de controle financeiro para casais, em HTML puro sem build e com login Google e dados no Firestore.',
    tags: ['JavaScript', 'Firebase'],
  },
  {
    nome: 'Scratcher',
    imagem: '/projetos/scratcher.png',
    descricao: 'Agregador pessoal de blogs técnicos: lê feeds RSS/Atom, guarda o histórico e gera uma página estática com busca e filtros.',
    tags: ['Python', 'RSS'],
  },
  {
    nome: 'Apex Análise',
    descricao: 'Interface local para analisar as últimas partidas de Apex Legends usando a API da Tracker Network.',
    tags: ['Node.js', 'API REST'],
  },
  {
    nome: 'Mapa Indoors',
    imagem: '/projeto1.png',
    descricao: 'Mapas internos (indoors) para navegação e localização em ambientes fechados, usando plantas baixas.',
    tags: ['JavaScript', 'Leaflet'],
    github: 'https://github.com/B010/MapaHtml',
  },
];

function VideoBackground() {
  return (
    <video
      autoPlay
      loop
      muted
      playsInline
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        objectFit: 'cover',
        zIndex: -1,
        pointerEvents: 'none',
      }}
    >
      <source src="/background.mp4" type="video/mp4" />
      Seu navegador não suporta vídeo em background.
    </video>
  );
}

function CodersRankWidget() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Carrega o script do CodersRank apenas uma vez
    if (!document.getElementById('codersrank-summary-script')) {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/@codersrank/summary@0.9.13/codersrank-summary.min.js';
      script.async = true;
      script.id = 'codersrank-summary-script';
      document.body.appendChild(script);
    }
    // Adiciona o elemento customizado
    if (ref.current && !ref.current.querySelector('codersrank-summary')) {
      const el = document.createElement('codersrank-summary');
      el.setAttribute('username', 'b010');
      el.setAttribute('show-avatar', '');
      el.setAttribute('show-location', '');
      el.setAttribute('show-badges', '');
      el.setAttribute('badges-size', 'medium');
      el.style.width = '100%';
      el.style.maxWidth = '600px';
      ref.current.appendChild(el);
    }
  }, []);

  return <div ref={ref} className="flex justify-center my-8 w-full" />;
}


function CodersRankLanguages() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (!document.getElementById('codersrank-languages-script')) {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/@codersrank/languages-chart@0.9.16/codersrank-languages-chart.min.js';
      script.async = true;
      script.id = 'codersrank-languages-script';
      document.body.appendChild(script);
    }
    timeout = setTimeout(() => {
      if (ref.current && !ref.current.querySelector('codersrank-languages-chart')) {
        const el = document.createElement('codersrank-languages-chart');
        el.setAttribute('username', 'b010');
        el.setAttribute('labels', 'true');
        el.style.width = '100%';
        el.style.maxWidth = '600px';
        ref.current.appendChild(el);
      }
    }, 400);
    return () => clearTimeout(timeout);
  }, []);
  return <div ref={ref} className="flex justify-center my-8 w-full"><noscript>Widget CodersRank Languages não suportado.</noscript></div>;
}


function CodersRankTechnologies() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (!document.getElementById('codersrank-technologies-script')) {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/@codersrank/technologies-chart@0.9.13/codersrank-technologies-chart.min.js';
      script.async = true;
      script.id = 'codersrank-technologies-script';
      document.body.appendChild(script);
    }
    timeout = setTimeout(() => {
      if (ref.current && !ref.current.querySelector('codersrank-technologies-chart')) {
        const el = document.createElement('codersrank-technologies-chart');
        el.setAttribute('username', 'b010');
        el.style.width = '100%';
        el.style.maxWidth = '600px';
        ref.current.appendChild(el);
      }
    }, 400);
    return () => clearTimeout(timeout);
  }, []);
  return <div ref={ref} className="flex justify-center my-8 w-full"><noscript>Widget CodersRank Technologies não suportado.</noscript></div>;
}


function CodersRankWorkExperience() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (!document.getElementById('codersrank-workexp-script')) {
      const script = document.createElement('script');
      script.src = '<script src="https://unpkg.com/@codersrank/work-experience@0.9.8/codersrank-work-experience.min.js"></script>';
      script.async = true;
      script.id = 'codersrank-workexp-script';
      document.body.appendChild(script);
    }
    timeout = setTimeout(() => {
      if (ref.current && !ref.current.querySelector('codersrank-work-experience')) {
        const el = document.createElement('codersrank-work-experience');
        el.setAttribute('username', 'b010');
        el.style.width = '100%';
        el.style.maxWidth = '600px';
        ref.current.appendChild(el);
      }
    }, 400);
    return () => clearTimeout(timeout);
  }, []);
  return <div ref={ref} className="flex justify-center my-8 w-full"><noscript>Widget CodersRank Work Experience não suportado.</noscript></div>;
}

export default function Home() {
  return (
    <>
      <VideoBackground />
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: 'rgba(20, 20, 40, 0.85)',
        zIndex: 0,
        pointerEvents: 'none',
      }} />
      <div className="text-white min-h-[80vh] font-sans" style={{ position: 'relative' }}>
      {/* Header - Apresentação */}
      <header className="h-[50vh] flex flex-col justify-start items-center text-center pt-20">
        <motion.h1 
          className="text-6xl font-bold"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className='bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent'>Bruno Rodrigues da Silva</span>
        </motion.h1>
        <motion.p 
          className="text-xl text-gray-400 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          Desenvolvedor Full Stack | Tech Lead
        </motion.p>
        <div className="mt-6 flex gap-4">
          <a href="#contato" className="bg-green-500 px-6 py-3 rounded-lg text-white">Contato</a>
          <a href="#projetos" className="bg-blue-500 px-6 py-3 rounded-lg text-white">Ver Projetos</a>
        </div>
      </header>
      
      {/* Layout Principal */}
      <div className="max-w-7xl mx-auto px-10 grid grid-cols-3 gap-16 py-10">
        {/* Coluna Esquerda - 70% */}
        <div className="col-span-2 space-y-16">
          {/* Sobre */}
          <section id="sobre" className="text-center">
            <h2 className="text-4xl font-bold">Sobre Mim</h2>
            <p className="text-gray-400 mt-4">Desde jovem eu já demonstrava interesse por tecnologia e sempre gostei de criar aplicações automatizadas e complexas. Com 5 anos de experiência na área, já me encontro como desenvolvedor Full Stack, com especialidade em linguagem C#, SQL, framework Angular e js.

Quando não me encontro trabalhando, gosto de passar o tempo livre com amigos, imerso em jogos eletrônicos e explorando novas tecnologias..</p>
          </section>
          {/* CodersRank Widget */}
          <CodersRankWidget />
          <CodersRankLanguages />
          <CodersRankTechnologies />
          <CodersRankWorkExperience />
          {/* <CodersRankLanguages />
          <CodersRankTechnologies />
          <CodersRankWorkExperience /> */}
          
          {/* Skills */}
          <section id="skills" className="text-center">
            <h2 className="text-4xl font-bold">Skills & Technologies</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
              <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold">JavaScript</h3>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold">TypeScript</h3>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold">React.js</h3>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold">Next.js</h3>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold">Node.js</h3>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold">.NET</h3>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold">SQL</h3>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold">Docker</h3>
              </div>
            </div>
          </section>
          
        </div>

        {/* Coluna Direita - 30% */}
        <div className="space-y-16">
          {/* Idiomas */}
          <section id="idiomas" className="text-center">
            <h2 className="text-4xl font-bold">Idiomas</h2>
            <div className="grid gap-6 mt-10">
              <div className="relative bg-gray-800 p-4 rounded-lg shadow-lg overflow-hidden">
                <Image src="/bandeiras/br.png" alt="Bandeira do Brasil" width={200} height={120} className="opacity-30 absolute top-0 left-0 w-full h-full object-cover" />
                <h3 className="text-2xl font-bold relative">Português</h3>
                <p className="text-gray-400 relative">Nativo</p>
              </div>
              <div className="relative bg-gray-800 p-4 rounded-lg shadow-lg overflow-hidden">
                <Image src="/bandeiras/uk.png" alt="Bandeira do Reino Unido" width={200} height={120} className="opacity-30 absolute top-0 left-0 w-full h-full object-cover" />
                <h3 className="text-2xl font-bold relative">Inglês</h3>
                <p className="text-gray-400 relative">B2 (Intermediário-Avançado)</p>
              </div>
              <div className="relative bg-gray-800 p-4 rounded-lg shadow-lg overflow-hidden">
                <Image src="/bandeiras/es.png" alt="Bandeira da Espanha" width={200} height={120} className="opacity-30 absolute top-0 left-0 w-full h-full object-cover" />
                <h3 className="text-2xl font-bold relative">Espanhol</h3>
                <p className="text-gray-400 relative">B1 (Intermediário)</p>
              </div>
            </div>
          </section>
        </div>
      </div>
      {/* Projetos */}
      <section id="projetos" className="text-center px-6 md:px-10 pb-20 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold">Projetos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {projetos.map((p) => (
            <motion.div
              key={p.nome}
              className="bg-gray-800 p-4 rounded-lg shadow-lg flex flex-col"
              whileHover={{ scale: 1.03 }}
            >
              {p.imagem ? (
                <Image src={p.imagem} alt={p.nome} width={640} height={360} className="rounded w-full h-48 object-cover object-top" />
              ) : (
                <div className="rounded h-48 flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-gray-900 to-black border border-gray-700">
                  <span className="text-3xl font-extrabold tracking-tight">{p.nome}</span>
                  <span className="text-xs text-gray-400 mt-2 font-mono">{p.tags.slice(0, 3).join(' · ')}</span>
                </div>
              )}
              <h3 className="text-2xl font-bold mt-4">{p.nome}</h3>
              <p className="text-gray-400 mt-2 flex-1">{p.descricao}</p>
              <div className="flex flex-wrap justify-center gap-2 mt-3">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs bg-gray-700 text-gray-200 px-2 py-1 rounded">{t}</span>
                ))}
              </div>
              <div className="flex justify-center gap-4 mt-3">
                {p.demo && <a href={p.demo} target="_blank" className="text-blue-400 underline">Ver online</a>}
                {p.github && <a href={p.github} target="_blank" className="text-blue-400 underline">Ver no GitHub</a>}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      {/* Contato */}
      <section id="contato" className="py-32 text-center bg-gray-800" >
        <h2 className="text-4xl font-bold">Entre em Contato</h2>
        <p className="text-gray-400 mt-4">Me envie um e-mail ou me chame nas redes sociais!</p>
        <a href="mailto:daityrater@gmail.com" className="bg-blue-500 px-6 py-3 rounded-lg mt-6 inline-block">Enviar Email</a>
      </section>
    </div>
    </>
  );
}
