const cidadesMap= {
    "1"   :{ nome: "São Paulo(Brasil)",       fuso: "America/Sao_Paulo" },
    "2"   :{ nome: "Buenos Aires(Argentina)", fuso: "America/Argentina/Buenos_Aires" },
    "3"   :{ nome: "Cidade do México",        fuso: "America/Mexico_City" },
    "4"   :{ nome: "Nova York (EUA)",         fuso: "America/New_York" },
    "5"   :{ nome: "Vancouver(Canadá)",       fuso: "America/Vancouver" },
    "6"   :{ nome: "Lisboa (Portugal)",       fuso: "Europe/Lisbon" },
    "7"   :{ nome: "Londres (Reino Unido)",   fuso: "Europe/London" },
    "8"   :{ nome: "Berlim (Alemanha)",       fuso: "Europe/Berlin" },
    "9"   :{ nome: "Viena (Austria)",         fuso: "Europe/Vienna" },
    "10"  :{ nome: "Paris (França)",          fuso: "Europe/Paris" },
    "11"  :{ nome: "Nova Deli (Índia)",       fuso: "Asia/Kolkata" },
    "12"  :{ nome: "Tóquio (Japão)",          fuso: "Asia/Tokyo" },
    "13"  :{ nome: "Sydney (Austrália)",      fuso: "Australia/Sydney" },
    "14"  :{ nome: "Pequim (China)",          fuso: "Asia/Shanghai" },
};
const cidadesAtivas = new Set();
const selectCidade = document.getElementById("select-cidade");
const btnAdicionar = document.getElementById("btn-adicionar");
const btnLimpar = document.getElementById("btn-limpar");
const cardsContainer = document.getElementById("cards-container");
const aviso = document.getElementById("aviso");

function formatarData(data, fuso){
    return new Intl.DateTimeFormat("pt-BR",{
        timeZone:fuso,
        weekday: "long",
        day:"2-digit",
        month:"long",
        year:"numeric"
    }).format(data);
}
function formatarHora(data, fuso){
    return new Intl.DateTimeFormat("pt-BR",{
        timeZone:fuso,
        hour:"2-digit",
        minute:"2-digit",
        second:"2-digit"
    }).format(data);
}

function criarCard(id){
    const cidade = cidadesMap[id];
    const col = document.createElement("div");
    col.className = "col";
    col.id = `card-cidade-${id}`;
    col.innerHTML = `
        <div class="card h-100 shadow-sm">
            <div class="card-header d-flex justify-content-between align-items-center bg-white">
                <strong class="text-truncate" title="${cidade.nome}">${cidade.nome}</strong>
                <button type="button" class="btn-close btn-sm" aria-lable="Remover" onclick="removerCard('${id}')">
            </div>
            <div class="card-body text-center">
                <div class="display-6 fw-bold relogio-card" data-fuso="${cidade.fuso}">--:--:--</div>
                <div class="small text-muted mt-1 data-card" data-fuso="${cidade.fuso}">--:--:--</div>
            </div>
            <div class="card-footer bo-light text-muted small text-end">
                ${cidade.fuso}
            </div>
        </div>
    `;
    cardsContainer.appendChild(col);
    atualizarRelogios();
}

window.removerCard = function(id){
    cidadesAtivas.delete(id);
    const elemento = document.getElementById(`card-cidade-${id}`);
    if (elemento) elemento.remove();
    aviso.classList.add("d-none");
};

btnAdicionar.addEventListener("click",() => {
    const id = selectCidade.value;
    
    if (!id || !cidadesMap[id]) return;

    if (cidadesAtivas.has(id)){
        aviso.classList.remove("d-none");
        return;
    }
    aviso.classList.add(id);
    cidadesAtivas.add(id)
    criarCard(id);
    selectCidade.value = "";
});

btnLimpar.addEventListener("click", () => {
    cidadesAtivas.clear();
    cardsContainer.innerHTML = "";
    aviso.classList.add("d-none");
});
function atualizarRelogios(){
    const agora = new Date();
    document.getElementById("hora-brasil").textContent = formatarHora(agora, "America/Sao_Paulo");
    document.getElementById("data-brasil").textContent = formatarData(agora, "America/Sao_Paulo");

    document.querySelectorAll(".relogio-card").forEach(relogio => {
        relogio.textContent = formatarHora(agora, relogio.dataset.fuso);
    });
    document.querySelectorAll(".data-card").forEach(data => {
        data.textContent = formatarData(agora, data.dataset.fuso);
    });
};

setInterval(atualizarRelogios, 1000);
atualizarRelogios();