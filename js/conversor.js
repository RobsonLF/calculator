const cardDimension = document.querySelector('#dimensoes');
const cbbDimension = cardDimension.querySelector('#cbbDimensoes');
const bttInverter = document.querySelector('#inverter');
const unidadesMedidaLinear = [
    {valor: 'pm', texto: 'Picômetro(pm)'},
    {valor: 'nm', texto: 'Nanômetro(nm)'},
    {valor: 'µm', texto: 'Micrômetro(µm)'},
    {valor: 'mm', texto: 'Milímetro(mm)'},
    {valor: 'cm', texto: 'Centímetro(cm)'},
    {valor: 'dm', texto: 'Decímetro(dm)'},
    {valor: 'm', texto: 'Metro(m)'},
    {valor: 'km', texto: 'Quilômetro(km)'},
    {valor: 'in', texto: 'Polegada(in)'},
    {valor: 'ft', texto: 'Pé(ft)'},
    {valor: 'yd', texto: 'Jarda(yd)'},
    {valor: 'mi', texto: 'Milha(mi)'},
    {valor: 'nmi', texto: 'Milha náutica(nmi)'},
    {valor: 'au', texto: 'Un. astronômica(au)'},
    {valor: 'ly', texto: 'Ano Luz'},
];

bttInverter.addEventListener('click', inverterUnidade);

cbbDimension.addEventListener('change',(eve) =>{
    const valueSelect = eve.currentTarget;
    switch (valueSelect.value){
        case "linear":
            clearFields();
            console.log('Linear');
            createLinearOption();
            break;
        case "area":
            clearFields();
            console.log('Área');
            break;
        case "volume":
            clearFields();
            console.log('Volume');
            break;
    }
});
function clearFields(){
    
};
function createLinearOption(){
    const formSelectDe = document.querySelector("#inputUnidadeDe");
    const formSelectPara = document.querySelector("#inputUnidadePara");

    for (const select of [formSelectDe, formSelectPara]){
        select.replaceChildren(new Option('Selecione...',''));
        for (const unidade of unidadesMedidaLinear){
            const optionTag = document.createElement('option');
            optionTag.value = unidade.valor;
            optionTag.textContent = unidade.texto;
            select.appendChild(optionTag);
        }
    }
};

function inverterUnidade(){
    const formSelectDe = document.querySelector("#inputUnidadeDe");
    const formSelectPara = document.querySelector("#inputUnidadePara");
    const txtFormDe = formSelectDe.selectedOptions[0]?.textContent;
    const vlFormDe = formSelectDe.value
    const txtFormPara = formSelectPara.selectedOptions[0]?.textContent;
    const vlFormPara = formSelectPara.value
    if (txtFormDe === 'Selecione...') {
        formSelectDe.focus();     
    }else if(txtFormPara === 'Selecione...'){
        formSelectPara.focus();
    }else{
        formSelectDe.value = vlFormPara;
        formSelectPara.value = vlFormDe;
    };
};
/*
   for (const unidade of unidadesMedida){
        const optionTag = document.createElement('option');
        optionTag.value = unidade.valor;
        optionTag.textContent = unidade.texto;
        formSelectDe.appendChild(optionTag);
        formSelectPara.appendChild(optionTag);
    };





                                                Picômetro(pm)
                                                Nanômetro(nm)
                                                Micrômetro(µm)
                                                Milímetro(mm)
                                                Centímetro(cm)
                                                Decímetro(dm)
                                                Metro(m)
                                                Quilômetro(km)
                                                Polegada(in)
                                                Pé(ft)
                                                Jarda(yd)
                                                Milha(mi)
                                                Milha náutica(nmi)
                                                Un astronômica(au)
                                                Ano Luz
*/








