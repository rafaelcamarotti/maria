function mostrarMensagem() {

    const frases = [
        "🇧🇷 Rumo ao hexa!",
        "⚽ Brasil acima de tudo!",
        "💚💛 Vai, Brasil!",
        "🏆 A Seleção Brasileira é pura história!",
        "🔥 Que venha a próxima vitória!"
    ];

    const sorteio = Math.floor(Math.random() * frases.length);

    document.getElementById("mensagem").textContent = frases[sorteio];
}