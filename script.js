function abrirModal(paquete) {
    const modal = document.getElementById("modalReserva");
    const titulo = document.getElementById("tituloPaquete");
    
    if (modal && titulo) {
        modal.style.display = "flex";
        titulo.innerText = `Reservar ${paquete}`;
    }
}

function cerrarModal() {
    const modal = document.getElementById("modalReserva");
    if (modal) {
        modal.style.display = "none";
    }
}

function confirmarReserva(e) {
    e.preventDefault();
    alert("¡Reserva confirmada! Nos pondremos en contacto contigo pronto.");
    cerrarModal();
}

function enviarFormulario(e) {
    e.preventDefault();
    const nombre = e.target.querySelector('input[name="nombre"]').value;
    alert(`Gracias por tu mensaje, ${nombre}. Te responderemos pronto.`);
    e.target.reset();
}