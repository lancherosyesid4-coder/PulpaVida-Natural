document.addEventListener('DOMContentLoaded', () => {

    const baseDatosFrutas = {
        'mora': {
            icono: '🍓', nombre: 'Mora Silvestre', color: '#ffcccc',
            origen: 'Campesinos de Sumapaz',
            cantidad: 'Bolsas de 250g y 500g.',
            historia: 'Cultivada en clima frío por familias locales. Cada compra reduce el desperdicio del 20% de la cosecha anual.'
        },
        'mango': {
            icono: '🥭', nombre: 'Mango Dulce', color: '#ffe6cc',
            origen: 'Productores del Tolima',
            cantidad: 'Bolsas de 250g y 1kg.',
            historia: 'Seleccionamos mangos en su punto de azúcar natural. Sin agua añadida, pura fibra y sabor tropical.'
        },
        'lulo': {
            icono: '🥝', nombre: 'Lulo Refrescante', color: '#e6ffcc',
            origen: 'Fincas del Eje Cafetero',
            cantidad: 'Bolsas de 250g.',
            historia: 'Procesado el mismo día de la cosecha para mantener la vitamina C y el toque cítrico intacto.'
        },
        'maracuya': {
            icono: '🟡', nombre: 'Maracuyá', color: '#fff4cc',
            origen: 'Cultivos del Valle del Cauca',
            cantidad: 'Bolsas de 250g y 500g.',
            historia: 'La "fruta de la pasión" traída directamente de pequeños productores que usan técnicas de riego sostenible.'
        },
        'guanabana': {
            icono: '🍈', nombre: 'Guanábana', color: '#f2f2f2',
            origen: 'Huertas de los Santanderes',
            cantidad: 'Bolsas de 500g (Pura pulpa blanca).',
            historia: 'Separamos manualmente la semilla para entregarte solo la pulpa cremosa y medicinal de la guanábana fresca.'
        },
        'fresa': {
            icono: '🍎', nombre: 'Fresa Premium', color: '#ffe0e0',
            origen: 'Sabana de Bogotá',
            cantidad: 'Bolsas de 250g.',
            historia: 'Fresas seleccionadas por manos campesinas de Cundinamarca, lavadas y desinfectadas listas para licuar.'
        }
    };

    const modalFruta = document.getElementById('modalProducto');
    const infoContainer = document.getElementById('infoFrutaDetalle');
    
    document.querySelectorAll('.producto-clickable').forEach(card => {
        card.addEventListener('click', () => {
            const f = baseDatosFrutas[card.dataset.fruta];
            infoContainer.innerHTML = `
                <div style="text-align:center;">
                    <div style="font-size:4rem; background:${f.color}; width:80px; height:80px; border-radius:50%; margin:0 auto; display:flex; align-items:center; justify-content:center;">${f.icono}</div>
                    <h2 style="color:var(--primary); margin:10px 0;">${f.nombre}</h2>
                    <p style="color:var(--secondary); font-weight:bold;">📍 ${f.origen}</p>
                </div>
                <p style="margin-top:10px;"><strong>📦 Cantidad:</strong> ${f.cantidad}</p>
                <p style="margin-top:10px;"><strong>🌱 Historia:</strong> ${f.historia}</p>
                <button class="btn-primary" style="width:100%; margin-top:20px;" onclick="alert('Pedido iniciado vía WhatsApp')">Pedir ahora</button>
            `;
            modalFruta.classList.add('show');
        });
    });

    document.querySelector('.close-btn-fruta').onclick = () => modalFruta.classList.remove('show');

    // Modales de Auth
    const modalAuth = document.getElementById('modalAuth');
    document.getElementById('btnLogin').onclick = () => modalAuth.classList.add('show');
    document.querySelector('.close-btn').onclick = () => modalAuth.classList.remove('show');

    // Tabs
    const tabL = document.getElementById('tabLogin');
    const tabR = document.getElementById('tabRegistro');
    tabL.onclick = () => { tabL.classList.add('active'); tabR.classList.remove('active'); document.getElementById('formLogin').classList.remove('hidden'); document.getElementById('formRegistro').classList.add('hidden'); };
    tabR.onclick = () => { tabR.classList.add('active'); tabL.classList.remove('active'); document.getElementById('formRegistro').classList.remove('hidden'); document.getElementById('formLogin').classList.add('hidden'); };

    // Comentarios
    const formCom = document.getElementById('formComentario');
    const lista = document.getElementById('lista-comentarios');
    formCom.onsubmit = (e) => {
        e.preventDefault();
        const div = document.createElement('div');
        div.style.background = "#f9f9f9";
        div.style.padding = "10px";
        div.style.marginBottom = "10px";
        div.style.borderRadius = "5px";
        div.innerHTML = `<strong>${document.getElementById('nombreComentario').value}:</strong> <p>${document.getElementById('textoComentario').value}</p>`;
        lista.prepend(div);
        formCom.reset();
    };

    window.onclick = (e) => { if (e.target == modalAuth) modalAuth.classList.remove('show'); if (e.target == modalFruta) modalFruta.classList.remove('show'); };
});