const btn = document.getElementById('btn_guardar');
btn.addEventListener('click', function(){
    btn.value='Datos almacenados';
    document.getElementById('nombre').disabled = true;
});

const b = document.getElementById('b');

const p =  document.createElement('p');
p.textContent = 'Se guardó la información correctamente';
b.appendChild(p);

const btnNuevo = document.createElement('button');
btnNuevo.textContent = 'Borrar elemento';
b.appendChild(btnNuevo);
btnNuevo.addEventListener('click',function(){
        document.getElementById('nombre').disabled = false;

});

btnNuevo.style.color='white';
btnNuevo.style.backgroundColor ='blue';
btnNuevo.style.font = '20px';


const formulario = document.getElementById('formulario');
formulario.removeChild(document.getElementById('sexo1'));
formulario.removeChild(document.getElementById('sexo2'));

document.addEventListener('keydown', function(e){
    console.log('Tecla presionada:',e.key);

    if(e.key == 'Escape'){
        console.log('Modal cerrado');
    }

    if(e.ctrlKey && e.key === 'k'){
        console.log('CTRL + K');
    }

});

//const s1 = document.getElementById('sexo1');
//s1.remove();
//const s2 = document.getElementById('sexo2');
//s2.remove();


