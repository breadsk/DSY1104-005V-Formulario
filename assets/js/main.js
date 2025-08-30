
console.log("hola");
console.error("esto es un error");
console.warn("esto es una advertencia");
console.info("esto es una informacion");

//const btnGuardar = document.querySelector("#btnGuardar");
const btnGuardar = document.getElementById("btnGuardar");

btnGuardar.addEventListener("click", (e) => {
    e.preventDefault();
    lblEmailError = document.getElementById("lblEmailError");
    lblEmailError.innerText = "";    

    email = document.getElementById("txtEmail").value;
    if(email === "" || !email.includes("@")){        
        lblEmailError.innerText = "El email es obligatorio";
        lblEmailError.style.color = "red";
        lblEmailError.style.fontWeight = "bold";
        return;
    }

    alert("Formulario enviado correctamente");

    let usuario = {
        email
    }

    console.table(usuario)
});

//console.log(saludar("Nicolas"));

// function saludar(nombre){
//     return `Hola ${nombre}, bienvenida al curso de JavaScript`;
// }

// const saludar = (nombre = 'Invitado') => { 
//     return `Hola ${nombre}, bienvenida al curso de JavaScript`;
// }

// console.log(saludar());


// let nombre = "Nicolas"
// const apellido = "Caceres"
// let edad = 41

// console.log(typeof(nombre));
// console.log(typeof(edad));

// console.log(`Mi nombre es: ${nombre} ${apellido}`);


