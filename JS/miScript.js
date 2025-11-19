/*
document.getElementById('uno').addEventListener("click", meterDinero);
document.getElementById('dos').addEventListener("click", meterDinero);
document.getElementById('cinco').addEventListener("click", meterDinero);
document.getElementById('diez').addEventListener("click", meterDinero);
document.getElementById('veinte').addEventListener("click", meterDinero);
document.getElementById('cincuenta').addEventListener("click", meterDinero);
document.getElementById('cien').addEventListener("click", meterDinero);
document.getElementById('doscientos').addEventListener("click", meterDinero);
document.getElementById('quinientos').addEventListener("click", meterDinero);
*/

document.getElementById('btnRetirar').addEventListener("click", retirarDinero);

let saldo=0;
let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

function meterDinero(dinero){
   const m = dinero;

    let mov={tipo:"pal chancho", cantidad:m};
    movimientos.push(mov);
    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    mostrarMov();
    
}

function retirarDinero(){
    const canti = parseInt(document.getElementById('cantidadRetiro').value);

    if(isNaN(canti) || canti<=0){
        alert("Esa no vale");
        return;
    }

    let total = calcTotal();

    if(canti > total){
        alert("Eres pobre, no puedes sacar eso bobo");
        return;
    }

    let mov={tipo:"sin chancho", cantidad:canti};
    movimientos.push(mov);
    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    mostrarMov();
}

function calcTotal(){
    let t=0;
    
    movimientos.forEach(u=>{
        if(u.tipo=="pal chancho"){
            t+=parseInt(u.cantidad);
        } else {
            t-=parseInt(u.cantidad);
        }
    });

    return t;
}

function mostrarMov(){
    const lista = document.getElementById('listaMov');
    let tabla;

    tabla = `<table border="1">
        <tr>
            <th>Tipo</th>
            <th>Cantidad</th>
        </tr>`;

    movimientos.forEach((u)=>{
        tabla+=`<tr>
            <td>${u.tipo}</td>
            <td>${u.cantidad}</td>
        </tr>`;
    });

    tabla+=`</table>`;

    lista.innerHTML = tabla;

    document.getElementById('total').innerHTML = "$"+calcTotal();
}

document.addEventListener('DOMContentLoaded',mostrarMov);

