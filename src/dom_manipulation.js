const buttons = document.querySelectorAll('button');
const middleMenus = document.querySelectorAll('.middleMenu');
const closeButtons = document.querySelectorAll('.crossBoxPresentation');

// ---- Funzione per chiudere TUTTI i pannelli ----
function closeAll() {
    middleMenus.forEach(menu => {
        menu.style.display = 'none';
    });
}

// ---- Toggle su un pannello specifico ----
function toggleMenu(index) {
    const menu = middleMenus[index];
    const current = getComputedStyle(menu).display;

    // Se è aperto → chiudilo
    if (current === 'grid') {
        menu.style.display = 'none';
        return;
    }

    // Altrimenti chiudi tutti gli altri e apri solo questo
    closeAll();
    menu.style.display = 'grid';
}

// ---- BOTTONI PRINCIPALI ----
buttons.forEach((button) => {
    button.addEventListener('click', (event) => {
        
        const btnClass = event.currentTarget.className;

        switch (btnClass) {

            case 'presentationButton':
                toggleMenu(0);
                break;

            case 'goalsButton':
                toggleMenu(1);
                break;

            case 'projectsButton':
                toggleMenu(2);
                break;
        }
    });
});

// ---- CHIUSURA CON LA X ----
closeButtons.forEach((cross, index) => {
    cross.addEventListener('click', () => {
        middleMenus[index].style.display = 'none';
    });
});
