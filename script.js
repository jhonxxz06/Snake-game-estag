const canvas = document.querySelector("canvas")

const contexto = canvas.getContext('2d')

const pontuacaoElemento = document.querySelector("h1")

const menuFimJogo = document.querySelector(".menu-fim-de-jogo")

const menuFimPontuacaoFinal = document.querySelector(".pontuacao-final")

const botaoJogarDeNovo = document.querySelector(".btn-jogar-novamente")

const tamanhoGeral = 20

let pontuacao = 0

const gerarNumeroAleatorio = (min, max) => {
    return Math.round(Math.random() * (max - min) + min)
}

const gerarPosicaoAleatoria = () => {
    const posicao = gerarNumeroAleatorio(0, canvas.width - tamanhoGeral)
    return Math.round(posicao / 20) * 20
}

const fruta = {
    eixoX: gerarPosicaoAleatoria(),
    eixoY: gerarPosicaoAleatoria(),
    cor: "red"
}

let direcaoCobra

let cobra = [
    {eixoX: 200, eixoY: 200}, // valores iniciais
    {eixoX: 220, eixoY: 200},
    {eixoX: 240, eixoY: 200} // cabeça
]

const gerarFrutas = () => {
    contexto.fillStyle = fruta.cor
    contexto.fillRect(fruta.eixoX, fruta.eixoY, tamanhoGeral, tamanhoGeral)
}

const desenharCobra = () => {
    contexto.fillStyle = "#ddd"

    cobra.forEach((cobraValores, indice) => {
        // Define cor da cabeça da
        if(indice == cobra.length - 1) {
            contexto.fillStyle = '#FF0000'
        }
        contexto.fillRect(cobraValores.eixoX, cobraValores.eixoY, tamanhoGeral, tamanhoGeral)
    })
}

const moverCobra = () => {
    if(!direcaoCobra) return

    const cobraCabeca = cobra[cobra.length - 1]

    if(direcaoCobra == "direita") {
        cobra.push({eixoX: cobraCabeca.eixoX + tamanhoGeral, eixoY: cobraCabeca.eixoY})
    }

    if(direcaoCobra == "esquerda") {
        cobra.push({eixoX: cobraCabeca.eixoX - tamanhoGeral, eixoY: cobraCabeca.eixoY})
    }

    if(direcaoCobra == "baixo") {
        cobra.push({eixoX: cobraCabeca.eixoX, eixoY: cobraCabeca.eixoY + tamanhoGeral})
    }

    if(direcaoCobra == "cima") {
        cobra.push({eixoX: cobraCabeca.eixoX, eixoY: cobraCabeca.eixoY - tamanhoGeral})
    }

    cobra.shift() // remove o primeiro elemento (eixoX : 200, eixoY : 200) antes de qualquer coisa
}

const comerFruta = () => {
    const cobraCabeca = cobra[cobra.length - 1]

    if(cobraCabeca.eixoX == fruta.eixoX && cobraCabeca.eixoY == fruta.eixoY) {
        cobra.push(cobraCabeca)
        pontuacao += 1
        pontuacaoElemento.innerText = `Pontos: ${pontuacao}`
        // gerarFrutas() --> não funciona, buscar a razão de isso não funcionar ( se possível criar uma função para excluir os itens de baixo e deixar mais limpo)
        // garantir que não gere uma fruta em cima da cobra

        let eixoX = gerarPosicaoAleatoria()
        let eixoY = gerarPosicaoAleatoria()

        while (cobra.find((posicao) => posicao.eixoX == eixoX && posicao.eixoY == eixoY)) {
            eixoX = gerarPosicaoAleatoria()
            eixoY = gerarPosicaoAleatoria()
        }

        fruta.eixoX = eixoX
        fruta.eixoY = eixoY
        fruta.cor = "red"
    }
}

const verificarColisoes = () => {
    const cobraCabeca = cobra[cobra.length - 1]
    const cobraPescoco = cobra.length - 2

    // colisão nela mesma
    const autoColisao = cobra.find((posicao, indice) => {
        return indice < cobraPescoco && posicao.eixoX == cobraCabeca.eixoX && posicao.eixoY == cobraCabeca.eixoY
    })

    // colisão parede
    if(cobraCabeca.eixoX < 0 || cobraCabeca.eixoX > 380
       || cobraCabeca.eixoY < 0 || cobraCabeca.eixoY > 380 || autoColisao) {
        fimDeJogo()
    }
}

const fimDeJogo = () => {
    direcaoCobra = undefined
    menuFimJogo.style.display = "flex"
    menuFimPontuacaoFinal.innerText = `Pontuação final: ${pontuacao}`
}

const jogoEmLoop = () => {
    contexto.clearRect(0, 0, 400, 400)

    gerarFrutas()
    moverCobra()
    desenharCobra()
    comerFruta()
    verificarColisoes()
    setTimeout(() => {
        jogoEmLoop()
    }, 300)
}

jogoEmLoop()

document.addEventListener('keydown', (evento) => {
    if(menuFimJogo.style.display == "flex") return

    if(evento.key === 'ArrowLeft' && direcaoCobra && direcaoCobra != "direita") {
        direcaoCobra = "esquerda"
    }
    if(evento.key === 'ArrowRight' && direcaoCobra != "esquerda") {
        direcaoCobra = "direita"
    }
    if(evento.key === 'ArrowUp' && direcaoCobra != "baixo") {
        direcaoCobra = "cima"
    }
    if(evento.key === 'ArrowDown' && direcaoCobra != "cima") {
        direcaoCobra = "baixo"
    }
})

botaoJogarDeNovo.addEventListener("click", () => {
    pontuacao = 0
    pontuacaoElemento.innerText = `Pontos: ${pontuacao}`
    menuFimJogo.style.display = "none"
    cobra = [
        {eixoX: 200, eixoY: 200},
        {eixoX: 220, eixoY: 200},
        {eixoX: 240, eixoY: 200}
    ]
    direcaoCobra = undefined
})
