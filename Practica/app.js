// constantes de notas

const formulario = document.querySelector("form")
const nota1 = document.querySelector("#nt1")
const nota2 = document.querySelector("#nt2")
const nota3 = document.querySelector("#nt3")
const nota4 = document.querySelector("#nt4")


// constantes de porcentajes 


const por1 = document.querySelector("#por1")
const por2 = document.querySelector("#por2")
const por3 = document.querySelector("#por3")
const por4 = document.querySelector("#por4")

// constantes de botones

const calcular = document.querySelector("#cal1")
const reiniciar = document.querySelector("#rei")
const resultado = document.querySelector("#h3")
const alumno = document.querySelector("#nom")
const asigna = document.querySelector("#asig")

// eventos

formulario.addEventListener("submit", (e)=>{
    e.preventDefault()

    // constante de las notas y porcentaje para calcular 

    let n1 = parseFloat(nota1.value);
    let n2 = parseFloat(nota2.value);
    let n3 = parseFloat(nota3.value);
    let n4 = parseFloat(nota4.value);

    let p1 = parseInt(por1.value);
    let p2 = parseInt(por2.value);
    let p3 = parseInt(por3.value);
    let p4 = parseInt(por4.value);

    let promedio_final = ( n1 * p1 / 100) + ( n2 * p2 / 100) + ( n3 * p3 / 100) + ( n4 * p4 / 100) 

    if(n1 < 1.0 || n1 > 7.0 || n2 < 1.0 || n2 > 7.0 || n3 < 1.0 || n3 > 7.0 || n4 < 1.0 || n4 > 7.0 ){
        window.alert("Debes ingresar notas entre 1.0 y 7.0")
    }else if(p1 + p2 + p3 + p4 ==! 100){
        window.alert("Los porcentajes deben sumar un 100%")

    }else if(promedio_final >= 4.0){
        resultado.textContent = (`Nombre: ${alumno.value} | Asignatura: ${asigna.value} | Promedio: ${promedio_final} | Estado: Aprobado`)
    }else{
        resultado.textContent = (`Nombre: ${alumno.value} | Asignatura: ${asigna.value} | Promedio: ${promedio_final} | Estado: Reprobado`)
    }

    
})

reiniciar.addEventListener("click",()=>{
    formulario.reset()
    resultado.textContent = ""
})