

function atualizarRelogios(){
    const agora = new Date();
    document.getElementById("").textContent = formatarHora(agora, "America/Sao_Paulo");
    document.getElementById("").textContent = formatarData(agora, "America/Sao_Paulo");
};