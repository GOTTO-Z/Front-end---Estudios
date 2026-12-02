const nombre = document.querySelector("#nombre")
const boton = document.querySelector("button")
const formulario = document.querySelector("form")

formulario.addEventListener("sudmit", (e)=>{
    //No se ejecuta por de fecto (No envia datos de forma automatica)
    e.preventDefault()
    
    if(nombre.value == "Gotoh"){
        console.log(`Tienes permitido pasar`)
        
    }else{
        console.log(`Nah`)
    }

})