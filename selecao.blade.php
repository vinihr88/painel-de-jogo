<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mortal Extreme Combat</title>
    
    <link rel="stylesheet" href="{{ asset('css/estilos.css') }}">
</head>
<body>
    <main>
        <header class="cabecalho">
            <h1 class="titulo">Mortal Extreme Combat</h1>
        </header>

        <div class="selecao-de-personagens">
            <div class="personagem-grande personagem-jogador-1">
                <img src="{{ asset('images/p-diddy-full.jpg') }}" id="personagem-jogador-1" alt="Personagem Selecionado">
                <div class="nome">
                    <h2 id="nome-jogador-1">P1: P Diddy</h2>
                    <div class="nome">
    <h2 id="nome-jogador-1">P1: P Diddy</h2>
</div>

<div class="info-personagem" id="info-jogador-1">
    <p>Força: 90</p>
    <p>Velocidade: 70</p>
    <p>Especial: Golpe Supremo</p>
</div>
                </div>
            </div>

            <section class="painel-selecao">
                <div class="controles-selecao">
                    <button id="btn-jogador-1" class="btn-seletor ativo" type="button">Selecionar P1</button>
                    <button id="btn-jogador-2" class="btn-seletor" type="button">Selecionar P2</button>
                </div>
                <div class="acoes-selecao">
                    <button id="btn-sortear" class="btn-acao" type="button">Sortear Dupla</button>
                    <button id="btn-trocar" class="btn-acao" type="button">Trocar P1/P2</button>
                    <button id="btn-sortear-vencedor" class="btn-acao" type="button">Sortear Vencedor</button>
                    <button id="btn-limpar" class="btn-acao btn-limpar-centro" type="button">Limpar</button>
                </div>

                <ul class="lista-de-personagens">
                    <li class="personagem selecionado" id="p-diddy" data-name="P Diddy">
                        <img src="{{ asset('images/p-diddy-icon.png') }}" alt="P Diddy">
                        <span class="nome-icon">P Diddy</span>
                    </li>
                    <li class="personagem" id="epstein" data-name="Epstein">
                        <img src="{{ asset('images/epstein-icon.jpg') }}" alt="Epstein">
                        <span class="nome-icon">Epstein</span>
                    </li>
                    <li class="personagem" id="jojo-todinho" data-name="Jojo Todinho">
                        <img src="{{ asset('images/jojo-todinho-icon.jpg') }}" alt="Jojo Todinho">
                        <span class="nome-icon">Jojo Todinho</span>
                    </li>
                    <li class="personagem" id="lazaro" data-name="Lázaro">
                        <img src="{{ asset('images/lazaro-icon.jpg') }}" alt="Lázaro">
                        <span class="nome-icon">Lazaro</span>
                    </li>
                    <li class="personagem" id="robinho" data-name="Robinho">
                        <img src="{{ asset('images/robinho-icon.jpg') }}" alt="Robinho">
                        <span class="nome-icon">Robinho</span>
                    </li>
                    <li class="personagem" id="hytalo-santos" data-name="Hytalo Santos">
                        <img src="{{ asset('images/hytalo-santos-icon.jpg') }}" alt="Hytalo Santos">
                        <span class="nome-icon">Hytalo Santos</span>
                    </li>
                    <li class="personagem" id="felca" data-name="Felca">
                        <img src="{{ asset('images/felca-icon.jpg') }}" alt="Felca">
                        <span class="nome-icon">Felca</span>
                    </li>
                    <li class="personagem" id="vini-jr" data-name="Vini Jr">
                        <img src="{{ asset('images/vinijr-icon.jpg') }}" alt="Vini Jr">
                        <span class="nome-icon">Vini Jr</span>
                    </li>
                    <li class="personagem" id="lula" data-name="Lula">
                        <img src="{{ asset('images/lula-icon.png') }}" alt="Lula">
                        <span class="nome-icon">Lula</span>
                    </li>
                    <li class="personagem" id="michael-jackson" data-name="Michael Jackson">
                        <img src="{{ asset('images/michael-jackson-icon.png') }}" alt="Michael Jackson">
                        <span class="nome-icon">Michael Jackson</span>
                    </li>
                    <li class="personagem" id="leandrinha" data-name="Leandrinha">
                        <img src="{{ asset('images/leandrinha.jpg') }}" alt="Leandrinha">
                        <span class="nome-icon">Leandrinha</span>
                    </li>
                    <li class="personagem" id="kingkong" data-name="King Kong">
                        <img src="{{ asset('images/kingkong-jpg.jpg') }}" alt="King Kong">
                        <span class="nome-icon">King Kong</span>
                    </li>
                    <li class="personagem" id="menina-de-bota" data-name="Menina de Bota">
                        <img src="{{ asset('images/menina-de-bota.jpg') }}" alt="Menina de Bota">
                        <span class="nome-icon">Nalda</span>
                    </li>
                </ul>

                <button id="btn-lutar" class="btn-lutar" type="button" disabled>Lutar</button>

                <p id="status-luta" class="status-luta">Escolha os 2 lutadores.</p>
            </section>

            <div class="personagem-grande personagem-jogador-2">
                <img src="{{ asset('images/epstein.png') }}" id="personagem-jogador-2" alt="Segundo Personagem Selecionado">
                <div class="nome">
                    <h2 id="nome-jogador-2">P2: Epstein</h2>
                </div>
            </div>
        </div>
    </main>

    <script src="{{ asset('js/index.js') }}"></script>
</body>
</html>