document.addEventListener('DOMContentLoaded', () => {

    const baseDatosFrutas = {
        'mora': { icono: '🍓', nombre: 'Mora Silvestre', color: '#ffcccc', origen: 'Campesinos de Sumapaz', cantidad: '250g y 500g', historia: 'Cultivada en altura para máximo sabor. Ayudamos a 15 familias recolectoras.' },
        'mango': { icono: '🥭', nombre: 'Mango Dulce', color: '#ffe6cc', origen: 'Productores del Tolima', cantidad: '250g y 1kg', historia: 'Seleccionado en su punto de azúcar. Pura pulpa sin agua añadida.' },
        'lulo': { icono: '🥝', nombre: 'Lulo Refrescante', color: '#e6ffcc', origen: 'Fincas del Eje Cafetero', cantidad: '250g', historia: 'Procesado al instante para mantener la vitamina C intacta.' },
        'maracuya': { icono: '🟡', nombre: 'Maracuyá', color: '#fff4cc', origen: 'Valle del Cauca', cantidad: '250g y 500g', historia: 'Sostenibilidad hídrica en cada cultivo. Aroma y acidez perfectos.' },
        'guanabana': { icono: '🍈', nombre: 'Guanábana', color: '#f2f2f2', origen: 'Santanderes', cantidad: '500g', historia: 'Separada manualmente para darte solo la carne cremosa de la fruta.' },
        'fresa': { icono: '🍎', nombre: 'Fresa Premium', color: '#ffe0e0', origen: 'Sabana de Bogotá', cantidad: '250g', historia: 'Lavada y desinfectada. Lista para licuar con leche o agua.' }
    };

    // Modal Frutas
    const modalFruta = document.getElementById('modalProducto');
    const infoContainer = document.getElementById('infoFrutaDetalle');
    
    document.querySelectorAll('.producto-clickable').forEach(card => {
        card.addEventListener('click', () => {
            const f = baseDatosFrutas[card.dataset.fruta];
            infoContainer.innerHTML = `
                <div style="text-align:center;">
                    <div style="font-size:3.5rem; background:${f.color}; width:80px; height:80px; border-radius:50%; margin:0 auto; display:flex; align-items:center; justify-content:center;">${f.icono}</div>
                    <h2 style="color:var(--primary); margin:10px 0;">${f.nombre}</h2>
                    <p style="color:var(--secondary); font-weight:bold;">📍 ${f.origen}</p>
                </div>
                <p style="margin-top:15px;"><strong>📦 Presentación:</strong> ${f.cantidad}</p>
                <p style="margin-top:10px;"><strong>🌱 El impacto:</strong> ${f.historia}</p>
                <button class="btn-primary" style="width:100%; margin-top:20px;" onclick="window.open('https://wa.me/1234567890')">Pedir por WhatsApp</button>
            `;
            modalFruta.classList.add('show');
        });
    });

    document.querySelector('.close-btn-fruta').onclick = () => modalFruta.classList.remove('show');

    // Comentarios
    const formCom = document.getElementById('formComentario');
    const lista = document.getElementById('lista-comentarios');
    formCom.onsubmit = (e) => {
        e.preventDefault();
        const n = document.getElementById('nombreComentario').value;
        const t = document.getElementById('textoComentario').value;
        const ini = n.split(' ').map(x => x[0]).join('').toUpperCase().substring(0, 2);

        const card = document.createElement('div');
        card.className = 'comentario-card fade-in';
        card.innerHTML = `<div class="stars">⭐⭐⭐⭐⭐</div><p>"${t}"</p>
            <div class="usuario"><div class="avatar" style="background:#444;">${ini}</div>
            <div class="usuario-info"><strong>${n}</strong><span>Cliente Verificado</span></div></div>`;
        lista.prepend(card);
        formCom.reset();
    };

    // Cerrar al clic fuera
    window.onclick = (e) => {
        if (e.target.classList.contains('modal')) e.target.classList.remove('show');
    };
});