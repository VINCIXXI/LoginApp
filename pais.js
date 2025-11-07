document.addEventListener('DOMContentLoaded', function() {
    const selectPais = document.getElementById('selectPais');
    const flagPais = document.getElementById('flagPais');
    const banderas = {
        colombia: 'http://localhost:3845/assets/971d590aeb62bc28688dab274c4a6290fb7b3a0b.svg',
        peru: 'http://localhost:3845/assets/flag-peru.svg',
        ecuador: 'http://localhost:3845/assets/flag-ecuador.svg',
        chile: 'http://localhost:3845/assets/flag-chile.svg',
        guatemala: 'http://localhost:3845/assets/flag-guatemala.svg',
        costarica: 'http://localhost:3845/assets/flag-costarica.svg'
    };
    const btnLogin = document.getElementById('btnLogin');
    const btnRegister = document.getElementById('btnRegister');
    function updateButtons() {
        const value = selectPais.value;
        const hasPais = !!banderas[value];
        if (btnLogin) btnLogin.disabled = !hasPais;
        if (btnRegister) btnRegister.disabled = !hasPais;
    }
    selectPais.addEventListener('change', function() {
        const value = selectPais.value;
        if (banderas[value]) {
            flagPais.style.backgroundImage = `url('${banderas[value]}')`;
            flagPais.style.display = 'inline-block';
        } else {
            flagPais.style.backgroundImage = '';
            flagPais.style.display = 'none';
        }
        updateButtons();
    });
    // Estado inicial: sin bandera y botones deshabilitados
    flagPais.style.display = 'none';
    updateButtons();
});