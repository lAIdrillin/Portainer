const general = document.getElementById('divGeneral');
general.addEventListener('click', (ev) =>{
    alert('Has pulsado: ' + ev.target.textContent + ' y el id es: ' + ev.target.id);
})