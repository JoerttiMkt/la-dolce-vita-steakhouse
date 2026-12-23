/* ==========================================================================
   LA DOLCE VITA STEAKHOUSE — INTERACTIVE APP & REAL-TIME VFX ENGINE
   ========================================================================== */

(() => {
  'use strict';

  const WA_STEAKHOUSE = '5584994148763';
  const WA_RISTORANTE = '5584991736020';

  /* ------------------------------------------------------------------------
     1. CARDÁPIO OFICIAL COMPLETO (Dezembro 2026)
     ------------------------------------------------------------------------ */
  const MENU_DATA = [
    {
      id: 'entradas',
      label: 'Entradas',
      subtitle: 'Para abrir o apetite com sabores artesanais',
      items: [
        { id: 'bruschetta-parma', name: 'Bruschetta Parma e Manga', desc: 'Duas fatias do nosso pão artesanal, presunto de Parma, manga fresca, rúcula, lascas de Parmesão e um toque de mel.', price: 46 },
        { id: 'carpaccio', name: 'Carpaccio', desc: 'Finíssimas fatias de filé bovino cru, folhas de rúcula, alcaparras, azeite extravirgem, suco de limão, pimenta-do-reino e Parmesão.', price: 59 },
        { id: 'linguica-artesanal', name: 'Linguiça artesanal da casa', desc: 'Preparada com receita exclusiva, grelhada na brasa e servida com nosso molho especial e pão artesanal da casa.', price: 37, tag: 'Brasa' },
        { id: 'pao-de-alho', name: 'Pão de Alho', desc: 'Pão artesanal de fermentação natural, levemente tostado, com manteiga de alho preparada na própria casa.', price: 26 },
        { id: 'salada-tropical', name: 'Salada Tropical', desc: 'Mix de folhas frescas, manga, kiwi, tomates-cereja e cebola roxa, finalizado com castanhas e molho cítrico de mel e limão.', price: 48 },
        { id: 'burrata', name: 'Burrata (para 2 pessoas)', desc: 'Servida com presunto de Parma, tomates-cereja, folhas de rúcula e acompanhada do nosso pão caseiro.', price: 90, tag: 'Compartilhar' },
        { id: 'tabua-queijos', name: 'Tábua Quatro Queijos (para 2 pessoas)', desc: 'Parmesão, Emmental, Gruyère e Gorgonzola, figos secos, damascos secos, mel, uvas e pão caseiro.', price: 110, tag: 'Compartilhar' }
      ]
    },
    {
      id: 'tradicional',
      label: 'Tradicional',
      subtitle: 'Cortes clássicos na brasa com arroz, farofa, vinagrete e chimichurri',
      items: [
        { id: 'fraldinha', name: 'Fraldinha', desc: 'Servida com arroz, farofa, vinagrete e chimichurri.', price: 72 },
        { id: 'contrafile', name: 'Contrafilé', desc: 'Servido com arroz, farofa, vinagrete e chimichurri.', price: 79 },
        { id: 'picanha-nacional', name: 'Picanha Nacional', desc: 'Servida com arroz, farofa, vinagrete e chimichurri.', price: 85, tag: 'Clássico' },
        { id: 'costela-suina', name: 'Costela suína (aprox. 480 g)', desc: 'Servida com arroz, farofa, vinagrete e chimichurri.', price: 65 },
        { id: 'coxa-sobrecoxa', name: 'Coxa e Sobrecoxa desossadas', desc: 'Servidas com arroz, farofa, vinagrete e chimichurri.', price: 56 },
        { id: 'prato-kids', name: 'Prato Kids', desc: 'Filé de peito de frango grelhado. Servido com arroz, farofa, vinagrete e chimichurri.', price: 46, tag: 'Kids' },
        { id: 'extra-arroz', name: 'Acomp. Extra: Arroz', desc: 'Porção adicional.', price: 20 },
        { id: 'extra-batatas', name: 'Acomp. Extra: Batatas fritas', desc: 'Porção adicional crocante.', price: 28 },
        { id: 'extra-pure', name: 'Acomp. Extra: Purê de batata', desc: 'Porção adicional cremosa.', price: 29 },
        { id: 'extra-legumes', name: 'Acomp. Extra: Legumes grelhados', desc: 'Na brasa.', price: 37 },
        { id: 'extra-pao', name: 'Acomp. Extra: Pão caseiro', desc: 'Porção extra de pão de fermentação natural.', price: 10 }
      ]
    },
    {
      id: 'premium',
      label: 'Premium',
      subtitle: 'Cortes nobres servidos com molhos da casa, arroz e batatas fritas',
      items: [
        { id: 'bife-ancho', name: 'Bife Ancho Angus — 300 g', desc: 'Corte marmorizado e suculento na parrilla. Acompanha molhos da casa, arroz e batatas fritas.', price: 125, tag: 'Angus' },
        { id: 'bife-chorizo', name: 'Bife de Chorizo Angus — 300 g', desc: 'Sabor marcante e capa de gordura dourada na brasa. Molhos da casa, arroz e batatas fritas.', price: 119, tag: 'Angus' },
        { id: 'picanha-argentina', name: 'Picanha Argentina — 300 g', desc: 'Maciez excepcional preparada na parrilla. Molhos da casa, arroz e batatas fritas.', price: 125, tag: 'Nobre' },
        { id: 'picanha-uruguaia', name: 'Picanha Uruguaia — 300 g', desc: 'Tradição platina na brasa viva. Molhos da casa, arroz e batatas fritas.', price: 119, tag: 'Nobre' },
        { id: 'file-mignon', name: 'Filé Mignon — 300 g', desc: 'Corte extremamente macio e delicado. Molhos da casa, arroz e batatas fritas.', price: 105 },
        { id: 'parrillada-1kg', name: 'PARRILLADA DOLCE VITA — 1 kg', desc: 'Para 3–4 pessoas: Bife de chorizo Angus, bife ancho Angus, picanha argentina e linguiça caseira, molhos da casa, arroz e batatas fritas.', price: 400, tag: 'Destaque' }
      ]
    },
    {
      id: 'fondues',
      label: 'Fondues',
      subtitle: 'Exclusividade da Casa · Mediante reserva antecipada',
      items: [
        { id: 'fondue-queijo', name: 'Fondue de Queijo (2 pessoas)', desc: '600 g de Emmental e Gruyère importados premium, acompanhada do nosso pão artesanal.', price: 229, tag: 'Reserva' },
        { id: 'fondue-chinoise', name: 'Fondue Chinoise (2 pessoas)', desc: '600 g de finas fatias de carne bovina em caldo artesanal fumegante, molhos selecionados e cubos de batata dourados.', price: 229, tag: 'Reserva' }
      ]
    },
    {
      id: 'massas',
      label: 'Massas & Sobremesa',
      tabLabel: 'Massas',
      subtitle: 'Tradição italiana desde 2019 · Opção sem glúten (+R$ 7)',
      items: [
        { id: 'spaghetti-pomodoro', name: 'Spaghetti al Pomodoro', desc: 'Clássico molho de tomate italiano fresco e manjericão.', price: 59 },
        { id: 'spaghetti-aglio', name: 'Spaghetti Aglio e Olio', desc: 'Azeite extravirgem, alho dourado e toque de pimenta dedo-de-moça.', price: 59 },
        { id: 'spaghetti-carbonara', name: 'Spaghetti alla Carbonara', desc: 'Autêntica receita italiana cremosa e equilibrada.', price: 67, tag: 'Clássico' },
        { id: 'penne-pesto', name: 'Penne al Pesto caseiro', desc: 'Pesto artesanal preparado na casa com manjericão fresco.', price: 69 },
        { id: 'gnocchi-chef', name: 'Gnocchi caseiros do Chef', desc: 'Massa artesanal leve e delicada feita na casa.', price: 75, tag: 'Chef' },
        { id: 'penne-4-queijos', name: 'Penne aos Quatro Queijos', desc: 'Combinação rica e aveludada de queijos selecionados.', price: 76 },
        { id: 'tiramisu', name: 'Tiramisù della casa', desc: 'Nossa sobremesa clássica italiana preparada com café e mascarpone.', price: 30, tag: 'Sobremesa' }
      ]
    },
    {
      id: 'drinques',
      label: 'Drinques',
      subtitle: 'Coquetelaria clássica e mocktails refrescantes',
      items: [
        { id: 'caipirinha', name: 'Caipirinha', desc: 'Clássica brasileira.', price: 21 },
        { id: 'caipiroska', name: 'Caipiroska', desc: 'Vodka e fruta fresca.', price: 23 },
        { id: 'aperol-spritz', name: 'Aperol Spritz', desc: 'O ícone do aperitivo italiano.', price: 36, tag: 'Italiano' },
        { id: 'negroni', name: 'Negroni', desc: 'Equilíbrio intenso entre gin, vermute e bitter.', price: 37, tag: 'Clássico' },
        { id: 'sex-on-the-beach', name: 'Sex on the Beach', desc: 'Frutado e vibrante.', price: 34 },
        { id: 'whisky-sour', name: 'Whisky Sour', desc: 'Cítrico, aveludado e aromático.', price: 45 },
        { id: 'mojito', name: 'Mojito', desc: 'Hortelã fresca, limão e rum.', price: 29 },
        { id: 'gin-tonica', name: 'Gin tônica', desc: 'Refrescante e aromática.', price: 32 },
        { id: 'soda-italiana', name: 'Soda italiana', desc: 'Mocktail sem álcool.', price: 29, tag: 'Zero álcool' },
        { id: 'redfruit', name: 'Redfruit', desc: 'Mocktail sem álcool de frutas vermelhas.', price: 32, tag: 'Zero álcool' },
        { id: 'limonada-dv', name: 'Limonada Dolce Vita', desc: 'Especialidade sem álcool da casa.', price: 32, tag: 'Zero álcool' }
      ]
    },
    {
      id: 'bebidas',
      label: 'Bebidas',
      subtitle: 'Águas, refrigerantes, cervejas artesanais e especiais',
      items: [
        { id: 'agua-sem-gas', name: 'Água sem gás 500 ml', desc: '', price: 6 },
        { id: 'agua-com-gas', name: 'Água com gás 500 ml', desc: '', price: 8 },
        { id: 'refrigerantes', name: 'Refrigerantes', desc: 'Coca-Cola, Coca Zero, Guaraná, Guaraná Zero ou Soda de limão.', price: 9 },
        { id: 'heineken', name: 'Heineken Long Neck', desc: '', price: 18 },
        { id: 'stella', name: 'Stella Artois Long Neck', desc: '', price: 18 },
        { id: 'corona', name: 'Corona Long Neck', desc: '', price: 18 },
        { id: 'original', name: 'Original 600 ml', desc: '', price: 20 },
        { id: 'pilsen-art', name: 'Cerveja Artesanal Pilsen LN', desc: 'Long Neck artesanal.', price: 20, tag: 'Artesanal' },
        { id: 'pipa-ipa', name: 'Session P-IPA Long Neck', desc: 'Artesanal.', price: 20, tag: 'Artesanal' },
        { id: 'ipa-patagonica', name: 'IPA Patagônica 600 ml', desc: 'Artesanal.', price: 32, tag: 'Artesanal' },
        { id: 'sucos', name: 'Sucos Naturais', desc: 'Limão, maracujá, abacaxi ou goiaba.', price: 15 },
        { id: 'limoncello', name: 'Limoncello da casa', desc: 'Digestivo artesanal italiano.', price: 19, tag: 'Especial' },
        { id: 'uisque', name: 'Uísque', desc: 'Dose.', price: 30 },
        { id: 'lavazza', name: 'Caffè espresso Lavazza', desc: 'Espresso italiano autêntico.', price: 8 }
      ]
    },
    {
      id: 'vinhos',
      label: 'Vinhos',
      subtitle: 'Carta selecionada · Tintos, Brancos, Rosé e Taças',
      items: [
        { id: 'vinho-casa', name: 'Vinho da casa Dolce Vita', desc: 'Tinto selecionado da casa.', price: 99, tag: 'Tinto' },
        { id: 'la-silla', name: 'La Silla Pinot Noir', desc: 'Chile · Leve, elegante e frutado.', price: 125, tag: 'Tinto' },
        { id: 'stallone-cab', name: 'Stallone Cabernet Sauvignon', desc: 'Itália · Estruturado e versátil.', price: 145, tag: 'Tinto' },
        { id: 'montepulciano', name: "Montepulciano d'Abruzzo", desc: 'Itália · Taninos macios e notas de frutas maduras.', price: 170, tag: 'Tinto' },
        { id: 'negroamaro', name: 'Negroamaro del Salento', desc: 'Itália · Intenso e aveludado.', price: 170, tag: 'Tinto' },
        { id: 'nero-davola', name: "Nero D'Avola", desc: 'Itália · Siciliano encorpado e especiado.', price: 179, tag: 'Tinto' },
        { id: 'defuk-merlot', name: 'Defuk Merlot', desc: 'Itália · Redondo e equilibrado.', price: 185, tag: 'Tinto' },
        { id: 'pinot-tacoli', name: 'Pinot Nero Tacoli Asquini', desc: 'Itália · Sofisticado e aromático.', price: 199, tag: 'Tinto' },
        { id: 'chianti', name: 'Chianti', desc: 'Itália · Clássico toscano para carnes e massas.', price: 199, tag: 'Tinto' },
        { id: 'nero-di-lava', name: 'Nero di Lava', desc: 'Itália · Mineral e marcante.', price: 199, tag: 'Tinto' },
        { id: 'alcina-syrah', name: 'Alcina Syrah', desc: 'Itália · Especiarias e final persistente.', price: 199, tag: 'Tinto' },
        { id: 'tribunus-malbec', name: 'Tribunus Reserva Malbec', desc: 'Argentina · Potente, ideal para parrilla Angus.', price: 215, tag: 'Tinto' },
        { id: 'bianco-benev', name: 'Bianco Beneventano', desc: 'Itália · Fresco e aromático.', price: 140, tag: 'Branco' },
        { id: 'rocca-chard', name: 'Rocca del Nibbio Chardonnay', desc: 'Itália · Cremoso e equilibrado.', price: 140, tag: 'Branco' },
        { id: 'stallone-rose', name: 'Stallone Primitivo Rosato', desc: 'Itália · Delicado e refrescante.', price: 149, tag: 'Rosé' },
        { id: 'taca-tinto', name: 'Taça: Vinho da casa tinto', desc: 'Servido em taça de cristal.', price: 28, tag: 'Taça' },
        { id: 'taca-branco', name: 'Taça: Vinho da casa branco', desc: 'Servido em taça de cristal.', price: 28, tag: 'Taça' },
        { id: 'taca-chard', name: 'Taça: Chardonnay Stallone', desc: 'Itália · Servido em taça.', price: 32, tag: 'Taça' }
      ]
    }
  ];

  // Lookup map by id
  const ALL_ITEMS = {};
  MENU_DATA.forEach(cat => {
    cat.items.forEach(it => { ALL_ITEMS[it.id] = it; });
  });

  /* ------------------------------------------------------------------------
     2. SOMMELIER PAIRING DATA
     ------------------------------------------------------------------------ */
  const PAIRINGS = [
    {
      dish: 'Bife Ancho Angus',
      wineId: 'tribunus-malbec',
      wineName: 'Tribunus Reserva Malbec',
      origin: 'Argentina · Tinto Encorpado',
      note: 'O marmoreio generoso do Ancho Angus pede um tinto de taninos firmes e notas de frutas negras e carvalho. O Malbec Reserva realça o sabor defumado da brasa e deixa o final longo e aveludado.',
      alt: 'Ou em taça: Negroni clássico (R$ 37)',
      price: 'R$ 215'
    },
    {
      dish: 'Parrillada Dolce Vita',
      wineId: 'alcina-syrah',
      wineName: 'Alcina Syrah',
      origin: 'Itália · Tinto Especiado',
      note: 'Para a diversidade de cortes da tábua de 1 kg — do chorizo à linguiça artesanal — um Syrah italiano com notas de pimenta preta e frutas escuras abraça cada mordida sem sobrepor os molhos da casa.',
      alt: 'Alternativa: Nero D’Avola Itália (R$ 179)',
      price: 'R$ 199'
    },
    {
      dish: 'Picanha Argentina',
      wineId: 'nero-di-lava',
      wineName: 'Nero di Lava',
      origin: 'Itália · Tinto Mineral & Intenso',
      note: 'A capa dourada da picanha argentina brilha junto à acidez vibrante e mineralidade vulcânica do Nero di Lava, equilibrando a suculência da carne a cada gole.',
      alt: 'Alternativa: Stallone Cabernet Sauvignon (R$ 145)',
      price: 'R$ 199'
    },
    {
      dish: 'Fondue de Queijo',
      wineId: 'rocca-chard',
      wineName: 'Rocca del Nibbio Chardonnay',
      origin: 'Itália · Branco Elegante',
      note: 'A cremosidade dos queijos Emmental e Gruyère importados pede frescor e untuosidade na medida certa. Este Chardonnay italiano harmoniza com a delicadeza do pão artesanal recém-saído do forno.',
      alt: 'Em taça: Chardonnay Stallone (R$ 32)',
      price: 'R$ 140'
    },
    {
      dish: 'Fondue Chinoise',
      wineId: 'pinot-tacoli',
      wineName: 'Pinot Nero Tacoli Asquini',
      origin: 'Itália · Tinto Sofisticado',
      note: 'Finas fatias de carne bovina cozidas no caldo aromático pedem um tinto elegante, de taninos sedosos e grande perfume. O Pinot Nero italiano é o par impecável para essa tradição suíça.',
      alt: 'Alternativa: La Silla Pinot Noir Chile (R$ 125)',
      price: 'R$ 199'
    },
    {
      dish: 'Massas & Carbonara',
      wineId: 'chianti',
      wineName: 'Chianti',
      origin: 'Itália · Clássico Toscano',
      note: 'Tradição com tradição: um Chianti autêntico limpa o paladar com acidez fresca e notas cereja, elevando tanto o Spaghetti alla Carbonara quanto o Gnocchi caseiro do Chef.',
      alt: 'Para abrir a noite: Aperol Spritz (R$ 36)',
      price: 'R$ 199'
    }
  ];

  /* ------------------------------------------------------------------------
     3. REAL-TIME INTERACTIVE CANVAS VFX ENGINE (Embers + Smoke + Click Bursts)
     ------------------------------------------------------------------------ */
  class EmberEngine {
    constructor(canvas, options = {}) {
      this.canvas = canvas;
      if (!canvas) return;
      this.ctx = canvas.getContext('2d');
      this.density = options.density || 56;
      this.withSmoke = options.withSmoke !== false;
      this.interactive = options.interactive !== false;
      this.particles = [];
      this.sparks = [];
      this.smoke = [];
      this.mouse = { x: -999, y: -999, vx: 0, vy: 0, active: false };
      this.width = 0;
      this.height = 0;
      this.rafId = null;

      this.resize = this.resize.bind(this);
      this.animate = this.animate.bind(this);
      this.resize();
      this.seed();
      this.bindEvents();
      this.animate();
    }

    resize() {
      const parent = this.canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = parent.offsetWidth || window.innerWidth;
      this.height = parent.offsetHeight || window.innerHeight;
      this.canvas.width = this.width * dpr;
      this.canvas.height = this.height * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    seed() {
      this.particles = [];
      for (let i = 0; i < this.density; i++) {
        this.particles.push(this.createEmber(true));
      }
      this.smoke = [];
      if (this.withSmoke) {
        const smokeCount = Math.max(8, Math.floor(this.width / 150));
        for (let i = 0; i < smokeCount; i++) {
          this.smoke.push(this.createSmoke(true));
        }
      }
    }

    createEmber(randomY = false) {
      const colors = [
        { r: 255, g: 224, b: 130 }, // warm gold core
        { r: 243, g: 167, b: 18 },  // amber flame
        { r: 232, g: 112, b: 26 },  // glowing orange ember
        { r: 212, g: 175, b: 55 }   // antique gold
      ];
      const c = colors[Math.floor(Math.random() * colors.length)];
      return {
        x: Math.random() * this.width,
        y: randomY ? Math.random() * this.height : this.height + Math.random() * 40,
        r: Math.random() * 2.5 + 0.7,
        vx: (Math.random() - 0.5) * 0.45,
        vy: Math.random() * 1.15 + 0.35,
        life: Math.random() * Math.PI * 2,
        wobble: Math.random() * 0.8 + 0.25,
        alpha: Math.random() * 0.65 + 0.28,
        color: c
      };
    }

    createSmoke(randomY = false) {
      return {
        x: Math.random() * this.width,
        y: randomY ? Math.random() * this.height : this.height + 120,
        r: Math.random() * 140 + 90,
        vx: (Math.random() - 0.5) * 0.18,
        vy: Math.random() * 0.22 + 0.08,
        alpha: Math.random() * 0.04 + 0.015
      };
    }

    burst(x, y, count = 20) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4.5 + 1.2;
        this.sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          r: Math.random() * 2.4 + 0.9,
          life: 1,
          decay: Math.random() * 0.022 + 0.016,
          hot: Math.random() > 0.35
        });
      }
    }

    bindEvents() {
      window.addEventListener('resize', this.resize, { passive: true });
      if (!this.interactive) return;
      const host = this.canvas.parentElement;

      host.addEventListener('pointermove', (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const nx = e.clientX - rect.left;
        const ny = e.clientY - rect.top;
        this.mouse.vx = (nx - this.mouse.x) * 0.15;
        this.mouse.vy = (ny - this.mouse.y) * 0.15;
        this.mouse.x = nx;
        this.mouse.y = ny;
        this.mouse.active = true;
      }, { passive: true });

      host.addEventListener('pointerleave', () => {
        this.mouse.active = false;
      }, { passive: true });

      host.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button, a, input, select')) return;
        const rect = this.canvas.getBoundingClientRect();
        this.burst(e.clientX - rect.left, e.clientY - rect.top, 24);
      }, { passive: true });
    }

    animate() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      // Soft drifting aromatic smoke
      if (this.withSmoke) {
        for (const s of this.smoke) {
          s.y -= s.vy;
          s.x += s.vx;
          if (s.y + s.r < -40) {
            Object.assign(s, this.createSmoke(false));
          }
          const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
          grad.addColorStop(0, `rgba(212, 175, 55, ${s.alpha * 0.4})`);
          grad.addColorStop(0.55, `rgba(92, 10, 14, ${s.alpha})`);
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Rising glowing embers
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        p.life += 0.03;
        p.y -= p.vy;
        p.x += p.vx + Math.sin(p.life) * p.wobble * 0.45;

        // Pointer wind turbulence
        if (this.mouse.active) {
          const dx = p.x - this.mouse.x;
          const dy = p.y - this.mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150 && dist > 1) {
            const force = (1 - dist / 150) * 1.1;
            p.x += (dx / dist) * force * 0.8 + this.mouse.vx * 0.25;
            p.y += (dy / dist) * force * 0.4 - 0.5;
          }
        }

        if (p.y < -15 || p.x < -30 || p.x > this.width + 30) {
          this.particles[i] = this.createEmber(false);
          continue;
        }

        const flicker = 0.72 + Math.sin(p.life * 2.2) * 0.28;
        const a = Math.min(1, p.alpha * flicker);

        // Soft halo
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4.2);
        glow.addColorStop(0, `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${a})`);
        glow.addColorStop(0.4, `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${a * 0.35})`);
        glow.addColorStop(1, 'rgba(243, 167, 18, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4.2, 0, Math.PI * 2);
        ctx.fill();

        // Bright core
        ctx.fillStyle = `rgba(255, 244, 204, ${a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }

      // Click / Tap burst sparks
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const sp = this.sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.06; // subtle gravity after upward pop
        sp.vx *= 0.985;
        sp.life -= sp.decay;

        if (sp.life <= 0) {
          this.sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = sp.life;
        ctx.strokeStyle = sp.hot ? '#FFE082' : '#F3A712';
        ctx.lineWidth = sp.r;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sp.x, sp.y);
        ctx.lineTo(sp.x - sp.vx * 2.2, sp.y - sp.vy * 2.2);
        ctx.stroke();
        ctx.restore();
      }

      this.rafId = requestAnimationFrame(this.animate);
    }
  }

  /* ------------------------------------------------------------------------
     4. UTILITIES
     ------------------------------------------------------------------------ */
  const formatBRL = (val) => `R$ ${val.toLocaleString('pt-BR')}`;

  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2500);
  }

  /* ------------------------------------------------------------------------
     5. SELECTION / FAVORITES CART (PERSISTED)
     ------------------------------------------------------------------------ */
  let selection = {};
  try {
    selection = JSON.parse(localStorage.getItem('ldv_selection') || '{}') || {};
  } catch {
    selection = {};
  }

  function saveSelection() {
    try {
      localStorage.setItem('ldv_selection', JSON.stringify(selection));
    } catch { /* ignore storage errors */ }
  }

  function addToSelection(id) {
    if (!ALL_ITEMS[id]) return;
    selection[id] = (selection[id] || 0) + 1;
    saveSelection();
    renderSelectionUI();
    showToast(`${ALL_ITEMS[id].name} adicionado à sua seleção`);
  }

  function changeQty(id, delta) {
    if (!selection[id]) return;
    selection[id] += delta;
    if (selection[id] <= 0) delete selection[id];
    saveSelection();
    renderSelectionUI();
  }

  function renderSelectionUI() {
    const countEl = document.getElementById('selection-count');
    const bodyEl = document.getElementById('selection-body');
    const totalEl = document.getElementById('selection-total');

    const entries = Object.entries(selection).filter(([id]) => ALL_ITEMS[id]);
    const totalQty = entries.reduce((sum, [, qty]) => sum + qty, 0);
    const totalPrice = entries.reduce((sum, [id, qty]) => sum + ALL_ITEMS[id].price * qty, 0);

    countEl.textContent = String(totalQty);
    totalEl.textContent = formatBRL(totalPrice);

    if (entries.length === 0) {
      bodyEl.innerHTML = `<div class="drawer-empty">Sua seleção está vazia.<br><br>Toque no botão <strong>+</strong> em qualquer prato, vinho ou drinque para montar sua noite ideal.</div>`;
    } else {
      bodyEl.innerHTML = entries.map(([id, qty]) => {
        const it = ALL_ITEMS[id];
        return `
          <div class="sel-item">
            <div class="sel-item-info">
              <strong>${it.name}</strong>
              <span>${formatBRL(it.price)} cada · Subtotal ${formatBRL(it.price * qty)}</span>
            </div>
            <div class="qty-ctrl">
              <button type="button" class="qty-btn" data-qty-id="${id}" data-qty-delta="-1" aria-label="Remover um">−</button>
              <span style="min-width:18px;text-align:center;font-weight:700;font-size:0.86rem;">${qty}</span>
              <button type="button" class="qty-btn" data-qty-id="${id}" data-qty-delta="1" aria-label="Adicionar um">+</button>
            </div>
          </div>`;
      }).join('');
    }

    // Update menu card "+" button states
    document.querySelectorAll('.add-btn[data-item-id]').forEach(btn => {
      const id = btn.dataset.itemId;
      if (selection[id]) {
        btn.classList.add('added');
        btn.textContent = selection[id];
        btn.title = `${selection[id]} na seleção — clique para adicionar mais`;
      } else {
        btn.classList.remove('added');
        btn.textContent = '+';
        btn.title = 'Adicionar à minha seleção';
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. INTERACTIVE MENU RENDERING & FILTERING
     ------------------------------------------------------------------------ */
  let activeCategory = 'todos';
  let searchQuery = '';

  function renderMenuTabs() {
    const tabsEl = document.getElementById('menu-tabs');
    const allTabs = [{ id: 'todos', label: 'Todos' }, ...MENU_DATA.map(c => ({ id: c.id, label: c.tabLabel || c.label }))];
    tabsEl.innerHTML = allTabs.map(t => `
      <button type="button" class="menu-tab ${t.id === activeCategory ? 'active' : ''}" data-cat="${t.id}" role="tab" aria-selected="${t.id === activeCategory}">
        ${t.label}
      </button>
    `).join('');
  }

  function renderMenu() {
    const container = document.getElementById('menu-container');
    const q = searchQuery.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    const filteredCats = MENU_DATA.filter(cat => activeCategory === 'todos' || cat.id === activeCategory)
      .map(cat => {
        const items = cat.items.filter(it => {
          if (!q) return true;
          const hay = `${it.name} ${it.desc} ${it.tag || ''} ${cat.label}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
          return hay.includes(q);
        });
        return { ...cat, items };
      })
      .filter(cat => cat.items.length > 0);

    if (filteredCats.length === 0) {
      container.innerHTML = `<div class="menu-empty">Nenhum item encontrado para “${searchQuery}”. Tente buscar por “Angus”, “Fondue”, “Malbec” ou “Carbonara”.</div>`;
      return;
    }

    container.innerHTML = filteredCats.map(cat => `
      <div class="menu-category-block">
        <div class="menu-cat-header">
          <h3>${cat.label}</h3>
          <span class="menu-cat-sub">${cat.subtitle}</span>
        </div>
        <div class="menu-grid">
          ${cat.items.map(it => {
            const qty = selection[it.id] || 0;
            return `
              <article class="dish-card">
                <div class="dish-info">
                  <div class="dish-title-row">
                    <h4 class="dish-name">${it.name}</h4>
                    ${it.tag ? `<span class="dish-tag">${it.tag}</span>` : ''}
                  </div>
                  ${it.desc ? `<p class="dish-desc">${it.desc}</p>` : ''}
                </div>
                <div class="dish-actions">
                  <span class="dish-price">${formatBRL(it.price)}</span>
                  <button type="button" class="add-btn ${qty ? 'added' : ''}" data-item-id="${it.id}" aria-label="Adicionar ${it.name} à seleção">
                    ${qty ? qty : '+'}
                  </button>
                </div>
              </article>`;
          }).join('')}
        </div>
      </div>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     7. INTERACTIVE SOMMELIER PAIRING
     ------------------------------------------------------------------------ */
  function initSommelier() {
    const selEl = document.getElementById('pairing-selector');
    const resEl = document.getElementById('pairing-result');
    if (!selEl || !resEl) return;

    let currentIdx = 0;

    function showPairing(idx, animate = true) {
      const p = PAIRINGS[idx];
      selEl.querySelectorAll('.pairing-btn').forEach((b, i) => {
        b.classList.toggle('active', i === idx);
        b.setAttribute('aria-selected', String(i === idx));
      });

      const fill = () => {
        resEl.innerHTML = `
          <span class="pairing-result-label">Sugestão do Sommelier para ${p.dish}</span>
          <h3>${p.wineName}</h3>
          <span class="pairing-origin">${p.origin}</span>
          <p class="pairing-note">${p.note}</p>
          <div class="pairing-alt">
            <div>
              <span class="pairing-price">${p.price}</span>
              <span style="display:block;font-size:0.75rem;color:var(--ink-muted);margin-top:2px;">${p.alt}</span>
            </div>
            <button type="button" class="btn btn-bordo btn-sm" data-add-item="${p.wineId}">
              + Adicionar Vinho
            </button>
          </div>`;
      };

      if (!animate) {
        fill();
        return;
      }
      resEl.classList.add('swapping');
      setTimeout(() => {
        fill();
        resEl.classList.remove('swapping');
      }, 190);
    }

    selEl.innerHTML = PAIRINGS.map((p, i) => `
      <button type="button" class="pairing-btn ${i === 0 ? 'active' : ''}" data-pair-idx="${i}" role="tab" aria-selected="${i === 0}">
        ${p.dish}
      </button>
    `).join('');

    selEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.pairing-btn');
      if (!btn) return;
      const idx = Number(btn.dataset.pairIdx);
      if (idx === currentIdx) return;
      currentIdx = idx;
      showPairing(idx, true);
    });

    showPairing(0, false);
  }

  /* ------------------------------------------------------------------------
     8. 3D TILT + GOLDEN SPOTLIGHT HOVER
     ------------------------------------------------------------------------ */
  function initTiltCards() {
    if (window.matchMedia('(hover: none)').matches) return;
    document.querySelectorAll('.tilt-card').forEach(card => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 5.5;
        const ry = (px - 0.5) * 5.5;
        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. MODALS, DRAWER & MOBILE NAV
     ------------------------------------------------------------------------ */
  const backdrop = document.getElementById('backdrop');
  const reserveModal = document.getElementById('reserve-modal');
  const selDrawer = document.getElementById('selection-drawer');
  const mobileMenu = document.getElementById('mobile-menu');
  const resExp = document.getElementById('res-exp');
  const resDate = document.getElementById('res-date');

  // Set default date to today (or local ISO date)
  if (resDate) {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    resDate.value = `${y}-${m}-${d}`;
    resDate.min = `${y}-${m}-${d}`;
  }

  function closeAllOverlays() {
    backdrop.classList.remove('open');
    reserveModal.classList.remove('open');
    selDrawer.classList.remove('open');
    selDrawer.setAttribute('aria-hidden', 'true');
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openReserveModal(experience) {
    closeAllOverlays();
    if (experience && resExp) {
      for (const opt of resExp.options) {
        if (opt.value === experience) { resExp.value = experience; break; }
      }
    }
    backdrop.classList.add('open');
    reserveModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function openSelectionDrawer() {
    closeAllOverlays();
    renderSelectionUI();
    backdrop.classList.add('open');
    selDrawer.classList.add('open');
    selDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  /* ------------------------------------------------------------------------
     10. BOOTSTRAP ON DOM READY
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    // Preloader swift dismiss
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
      setTimeout(() => preloader && preloader.classList.add('hidden'), 480);
    });
    setTimeout(() => preloader && preloader.classList.add('hidden'), 1800);

    // VFX Canvases
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      new EmberEngine(document.getElementById('hero-embers'), {
        density: window.innerWidth < 640 ? 34 : 62,
        withSmoke: true,
        interactive: true
      });
      new EmberEngine(document.getElementById('experiencias-embers'), {
        density: window.innerWidth < 640 ? 18 : 30,
        withSmoke: false,
        interactive: false
      });
    }

    // Cursor Glow on desktop
    const cursorGlow = document.getElementById('cursor-glow');
    if (cursorGlow && !window.matchMedia('(hover: none)').matches) {
      window.addEventListener('pointermove', (e) => {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
        cursorGlow.style.opacity = '1';
      }, { passive: true });
      document.addEventListener('pointerleave', () => {
        cursorGlow.style.opacity = '0';
      });
    }

    // Scroll Progress + Sticky Header + Parallax Hero
    const header = document.getElementById('site-header');
    const progressBar = document.getElementById('scroll-progress');
    const heroBg = document.getElementById('hero-bg');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section[id]');

    function onScroll() {
      const y = window.scrollY;
      header.classList.toggle('scrolled', y > 40);

      const docH = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = docH > 0 ? `${(y / docH) * 100}%` : '0%';

      if (heroBg && !prefersReduced && y < window.innerHeight * 1.2) {
        heroBg.style.transform = `scale(1.06) translate3d(0, ${y * 0.18}px, 0)`;
      }

      let current = '';
      sections.forEach(sec => {
        if (y >= sec.offsetTop - 160) current = sec.id;
      });
      navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // IntersectionObserver Reveal
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // Render Menu, Sommelier, Selection, Tilt
    renderMenuTabs();
    renderMenu();
    initSommelier();
    renderSelectionUI();
    initTiltCards();

    // Delegated Click Handlers
    document.addEventListener('click', (e) => {
      const resBtn = e.target.closest('[data-open-reserve]');
      if (resBtn) {
        openReserveModal(resBtn.dataset.openReserve);
        return;
      }

      const addBtn = e.target.closest('[data-item-id]');
      if (addBtn) {
        addToSelection(addBtn.dataset.itemId);
        return;
      }

      const extAdd = e.target.closest('[data-add-item]');
      if (extAdd) {
        addToSelection(extAdd.dataset.addItem);
        return;
      }

      const tabBtn = e.target.closest('.menu-tab');
      if (tabBtn) {
        activeCategory = tabBtn.dataset.cat;
        renderMenuTabs();
        renderMenu();
        return;
      }

      const qtyBtn = e.target.closest('[data-qty-id]');
      if (qtyBtn) {
        changeQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.qtyDelta));
        return;
      }

      const jumpBtn = e.target.closest('[data-filter-jump]');
      if (jumpBtn) {
        activeCategory = jumpBtn.dataset.filterJump;
        searchQuery = '';
        document.getElementById('menu-search').value = '';
        renderMenuTabs();
        renderMenu();
      }
    });

    // Search
    document.getElementById('menu-search').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderMenu();
    });

    // Overlays
    document.getElementById('open-selection-btn').addEventListener('click', openSelectionDrawer);
    document.getElementById('close-selection-btn').addEventListener('click', closeAllOverlays);
    document.getElementById('reserve-close').addEventListener('click', closeAllOverlays);
    backdrop.addEventListener('click', closeAllOverlays);

    document.getElementById('mobile-menu-open').addEventListener('click', () => {
      mobileMenu.classList.add('open');
      mobileMenu.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
    document.getElementById('mobile-menu-close').addEventListener('click', closeAllOverlays);
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', closeAllOverlays);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
    });

    // Clear Selection
    document.getElementById('clear-selection-btn').addEventListener('click', () => {
      selection = {};
      saveSelection();
      renderSelectionUI();
      showToast('Lista limpa');
    });

    // Send Selection to WhatsApp
    document.getElementById('send-selection-wa').addEventListener('click', () => {
      const entries = Object.entries(selection).filter(([id]) => ALL_ITEMS[id]);
      if (entries.length === 0) {
        showToast('Adicione pelo menos um item à seleção');
        return;
      }
      const total = entries.reduce((sum, [id, qty]) => sum + ALL_ITEMS[id].price * qty, 0);
      const lines = entries.map(([id, qty]) => `• ${qty}x ${ALL_ITEMS[id].name} (${formatBRL(ALL_ITEMS[id].price * qty)})`);
      const text = [
        'Olá, La Dolce Vita Steakhouse! 🔥',
        'Montei minha seleção pelo site:',
        '',
        ...lines,
        '',
        `*Total estimado: ${formatBRL(total)}*`,
        'Gostaria de confirmar disponibilidade / reservar mesa.'
      ].join('\n');
      window.open(`https://wa.me/${WA_STEAKHOUSE}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    });

    // Reservation Form Submit -> WhatsApp
    document.getElementById('reserve-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const exp = resExp.value;
      const name = document.getElementById('res-name').value.trim();
      const guests = document.getElementById('res-guests').value;
      const dateRaw = resDate.value;
      const time = document.getElementById('res-time').value;
      const notes = document.getElementById('res-notes').value.trim();

      const dateBR = dateRaw ? dateRaw.split('-').reverse().join('/') : '';
      const targetPhone = exp === 'Ristorante e Pizzeria' ? WA_RISTORANTE : WA_STEAKHOUSE;

      const msg = [
        `Olá! Gostaria de solicitar uma reserva no *La Dolce Vita*.`,
        '',
        `• *Experiência:* ${exp}`,
        `• *Nome:* ${name}`,
        `• *Data:* ${dateBR}`,
        `• *Horário:* ${time}`,
        `• *Pessoas:* ${guests}`,
        notes ? `• *Observações:* ${notes}` : ''
      ].filter(Boolean).join('\n');

      window.open(`https://wa.me/${targetPhone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      closeAllOverlays();
      showToast('Abrindo WhatsApp para confirmar sua reserva...');
    });
  });
})();
