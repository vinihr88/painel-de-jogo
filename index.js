const personagens = document.querySelectorAll('.personagem');
const imagemJogador1 = document.getElementById('personagem-jogador-1');
const nomeJogador1 = document.getElementById('nome-jogador-1');
const imagemJogador2 = document.getElementById('personagem-jogador-2');
const nomeJogador2 = document.getElementById('nome-jogador-2');
const painelJogador1 = document.querySelector('.personagem-jogador-1');
const painelJogador2 = document.querySelector('.personagem-jogador-2');
const botaoSelecionarJ1 = document.getElementById('btn-jogador-1');
const botaoSelecionarJ2 = document.getElementById('btn-jogador-2');
const botaoLutar = document.getElementById('btn-lutar');
const botaoSortear = document.getElementById('btn-sortear');
const botaoTrocar = document.getElementById('btn-trocar');
const botaoSortearVencedor = document.getElementById('btn-sortear-vencedor');
const botaoLimpar = document.getElementById('btn-limpar');
const inputFiltro = document.getElementById('filtro-personagem');
const placarLutas = document.getElementById('placar-lutas');
const statusLuta = document.getElementById('status-luta');
const imagemFallback = '/images/mk-bg.png';
const imagensGrandes = {
    'p-diddy': '/images/p-diddy-full.jpg',
    epstein: '/images/epstein.png',
    'jojo-todinho': '/images/jojo-todinho.png',
    lazaro: '/images/lazaro.png',
    robinho: '/images/robinho.png',
    'hytalo-santos': '/images/hytalo-santos.png',
    felca: '/images/felca.png',
    'vini-jr': '/images/vini-jr.png',
    lula: '/images/lula.jpg',
    'michael-jackson': '/images/michael-jackson.jpg',
    leandrinha: '/images/leandrinha.png',
    kingkong: '/images/kingkong.png',
    'menina-de-bota': '/images/menina-da-bota.png',
    'albert-einstein': '/images/albert-einstein.jpg',
    'barack-obama': '/images/barack-obama.jpg',
    'donald-trump': '/images/donald-trump.jpg',
    'cristiano-ronaldo': '/images/cristiano-ronaldo.jpg',
    'lionel-messi': '/images/lionel-messi.jpg',
};

let jogador1 = 'p-diddy';
let jogador2 = 'epstein';
let jogadorAtivo = 1;
let vitoriasP1 = 0;
let vitoriasP2 = 0;
let totalLutas = 0;

function aplicarFallbackImagem(img) {
    img.onerror = () => {
        img.onerror = null;
        img.src = imagemFallback;
    };

    if (img.complete && img.naturalWidth === 0) {
        img.src = imagemFallback;
    }
}

aplicarFallbackImagem(imagemJogador1);
aplicarFallbackImagem(imagemJogador2);
document.querySelectorAll('.personagem img').forEach(aplicarFallbackImagem);

function atualizarPainelJogadores() {
    const cardJogador1 = document.getElementById(jogador1);
    const cardJogador2 = document.getElementById(jogador2);

    personagens.forEach((card) => {
        card.classList.remove('selecionado', 'selecionado-jogador-1', 'selecionado-jogador-2');
    });

    if (cardJogador1) {
        painelJogador1.classList.remove('vazio');
        cardJogador1.classList.add('selecionado', 'selecionado-jogador-1');
        imagemJogador1.src = imagensGrandes[jogador1] || imagemFallback;
        nomeJogador1.innerHTML = `P1: ${cardJogador1.getAttribute('data-name')}`;
        aplicarFallbackImagem(imagemJogador1);
    } else {
        painelJogador1.classList.add('vazio');
        imagemJogador1.src = '';
        nomeJogador1.innerHTML = 'P1: ---';
    }

    if (cardJogador2) {
        painelJogador2.classList.remove('vazio');
        cardJogador2.classList.add('selecionado', 'selecionado-jogador-2');
        imagemJogador2.src = imagensGrandes[jogador2] || imagemFallback;
        nomeJogador2.innerHTML = `P2: ${cardJogador2.getAttribute('data-name')}`;
        aplicarFallbackImagem(imagemJogador2);
    } else {
        painelJogador2.classList.add('vazio');
        imagemJogador2.src = '';
        nomeJogador2.innerHTML = 'P2: ---';
    }

    botaoLutar.disabled = !(jogador1 && jogador2);
    placarLutas.textContent = `Placar: ${vitoriasP1} x ${vitoriasP2} | Lutas: ${totalLutas}`;
    statusLuta.textContent = botaoLutar.disabled
        ? 'Escolha os 2 lutadores.'
        : 'Pronto para a luta!';
}

function idsVisiveis() {
    return Array.from(personagens)
        .filter((card) => card.style.display !== 'none')
        .map((card) => card.id);
}

personagens.forEach((personagem) => {
    personagem.addEventListener('click', () => {
        const idSelecionado = personagem.id;

        if (jogadorAtivo === 1) jogador1 = idSelecionado;
        if (jogadorAtivo === 2) jogador2 = idSelecionado;
        atualizarPainelJogadores();
    });
});

botaoSelecionarJ1.addEventListener('click', () => {
    jogadorAtivo = 1;
    botaoSelecionarJ1.classList.add('ativo');
    botaoSelecionarJ2.classList.remove('ativo');
});

botaoSelecionarJ2.addEventListener('click', () => {
    jogadorAtivo = 2;
    botaoSelecionarJ2.classList.add('ativo');
    botaoSelecionarJ1.classList.remove('ativo');
});

botaoSortear.addEventListener('click', () => {
    const ids = idsVisiveis();
    if (ids.length < 2) {
        statusLuta.textContent = 'Precisa de pelo menos 2 personagens visiveis.';
        return;
    }

    const primeiro = ids[Math.floor(Math.random() * ids.length)];
    let segundo = primeiro;
    while (segundo === primeiro) {
        segundo = ids[Math.floor(Math.random() * ids.length)];
    }

    jogador1 = primeiro;
    jogador2 = segundo;
    atualizarPainelJogadores();
});

botaoTrocar.addEventListener('click', () => {
    if (!jogador1 || !jogador2) {
        statusLuta.textContent = 'Selecione dois lutadores para trocar.';
        return;
    }

    const tmp = jogador1;
    jogador1 = jogador2;
    jogador2 = tmp;
    atualizarPainelJogadores();
});

botaoSortearVencedor.addEventListener('click', () => {
    if (!jogador1 || !jogador2) {
        statusLuta.textContent = 'Selecione dois lutadores antes de sortear vencedor.';
        return;
    }

    const vencedorP1 = Math.random() < 0.5;
    if (vencedorP1) vitoriasP1 += 1;
    if (!vencedorP1) vitoriasP2 += 1;
    totalLutas += 1;

    const nomeVencedor = document
        .getElementById(vencedorP1 ? jogador1 : jogador2)
        ?.getAttribute('data-name') || 'Desconhecido';
    statusLuta.textContent = `Vencedor sorteado: ${nomeVencedor}`;
    atualizarPainelJogadores();
});

botaoLimpar.addEventListener('click', () => {
    jogador1 = null;
    jogador2 = null;
    atualizarPainelJogadores();
});

inputFiltro.addEventListener('input', () => {
    const termo = inputFiltro.value.trim().toLowerCase();
    personagens.forEach((card) => {
        const nome = card.getAttribute('data-name').toLowerCase();
        card.style.display = nome.includes(termo) ? '' : 'none';
    });
});

botaoLutar.addEventListener('click', () => {
    const nome1 = document.getElementById(jogador1)?.getAttribute('data-name') || 'Jogador 1';
    const nome2 = document.getElementById(jogador2)?.getAttribute('data-name') || 'Jogador 2';
    alert(`Luta iniciada: ${nome1} vs ${nome2}`);
});

document.addEventListener('keydown', (event) => {
    if (event.key === '1') botaoSelecionarJ1.click();
    if (event.key === '2') botaoSelecionarJ2.click();
    if (event.key === 'Enter' && !botaoLutar.disabled) botaoLutar.click();
    if (event.key.toLowerCase() === 'r') botaoSortear.click();
});

atualizarPainelJogadores();