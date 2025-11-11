document.addEventListener('DOMContentLoaded', () => {
    const toggleColorsBtn = document.getElementById('toggleColorsBtn');
    const colorPicker = document.getElementById('colorPicker');
    const notesGrid = document.getElementById('notesGrid');
    
    // Lista de colores y sus clases de fondo
    const colors = [
        { name: 'orange', class: 'orange-bg' },
        { name: 'yellow', class: 'yellow-bg' },
        { name: 'pink', class: 'pink-bg' },
        { name: 'purple', class: 'purple-bg' },
        { name: 'blue', class: 'blue-bg' },
        { name: 'teal', class: 'teal-bg' }
    ];

    // Función para crear la nota completa
    const createNewNote = (colorName, colorClass) => {
        const note = document.createElement('div');
        note.className = `note ${colorClass}`;
        
        // 1. Campo de Contenido
        const contentTextarea = document.createElement('textarea');
        contentTextarea.className = 'note-content';
        contentTextarea.placeholder = 'Escribe tu nota aquí...';
        contentTextarea.rows = '5';
        
        // --- INICIO DE LA MODIFICACIÓN PARA LA FECHA AUTOMÁTICA ---
        
        // ⚡️ Obtener la fecha y hora actual
        const now = new Date();
        
        // Opciones de formato: ej. "Nov 10, 2025" o "10 nov. 2025"
        const options = { month: 'short', day: 'numeric', year: 'numeric' };
        
        // Formatear la fecha para el idioma local (es-ES es español, puedes usar es-MX o dejarlo vacío para el local del navegador)
        const formattedDate = now.toLocaleDateString('es-ES', options);
        
        // 2. Campo de Fecha (Input)
        const dateInput = document.createElement('input');
        dateInput.type = 'text';
        dateInput.className = 'note-date';
        dateInput.placeholder = 'Fecha (ej: Nov 10, 2025)';
        
        // ⭐️ Asignar la fecha formateada al valor del input
        dateInput.value = formattedDate;
        
        // --- FIN DE LA MODIFICACIÓN PARA LA FECHA AUTOMÁTICA ---

        
        // 3. Botón Eliminar
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-note-btn';
        deleteBtn.innerHTML = '<i class="fas fa-times"></i>';
        
        // Evento para eliminar la nota
        deleteBtn.addEventListener('click', () => note.remove());

        // Ensamblar y mostrar
        note.appendChild(contentTextarea);
        note.appendChild(dateInput);
        note.appendChild(deleteBtn);
        
        notesGrid.prepend(note);
        contentTextarea.focus(); 
        colorPicker.style.display = 'none'; // Ocultar selector después de crear
    };

    // Inicializar los botones de color en el picker
    colors.forEach(color => {
        const colorOption = document.createElement('div');
        colorOption.className = `color-option ${color.name}`;
        colorOption.addEventListener('click', () => createNewNote(color.name, color.class));
        colorPicker.appendChild(colorOption);
    });

    // Evento para mostrar/ocultar el selector de colores
    toggleColorsBtn.addEventListener('click', () => {
        colorPicker.style.display = (colorPicker.style.display === 'flex') ? 'none' : 'flex';
    });
});