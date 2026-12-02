const numero1 = document.querySelector("#n1");
const numero2 = document.querySelector("#n2");

const re = document.querySelector("#resultado");
const calculo = document.querySelector("form");
const reiniciar = document.querySelector("button");

calculo.addEventListener("submit", (e)=>{
    e.preventDefault()
    console.log(`Tipo de datos del numero: ${typeof(numero1.value)}`);
    let total = parseInt(numero1.value) + parseInt(numero2.value);
    re.textContent = `Resultado: ${total}`;
});

reiniciar.addEventListener("click", ()=>{
    form.reset()
    re.textContent = ""
});