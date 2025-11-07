document.addEventListener('DOMContentLoaded', function() {
    // Manejo de la página de documento
    const documentInput = document.getElementById('documentInput');
    const btnNext = document.getElementById('btnNext');

    if (documentInput && btnNext) {
        // Función para validar si el input tiene un valor numérico
        function validateInput() {
            const value = documentInput.value.trim();
            const isValid = value.length > 0 && /^\d+$/.test(value);
            btnNext.disabled = !isValid;
        }

        // Escuchar cambios en el input
        documentInput.addEventListener('input', validateInput);
        documentInput.addEventListener('keyup', validateInput);
        documentInput.addEventListener('change', validateInput);

        // Prevenir caracteres no numéricos
        documentInput.addEventListener('keypress', function(e) {
            if (!/\d/.test(e.key)) {
                e.preventDefault();
            }
        });

        // Redirigir a la página de contraseña
        btnNext.addEventListener('click', function() {
            window.location.href = 'password.html';
        });
    }

    // Manejo de la página de contraseña
    const passwordInput = document.getElementById('passwordInput');
    const btnIngresar = document.getElementById('btnIngresar');
    const togglePassword = document.getElementById('togglePassword');

    if (passwordInput && btnIngresar && togglePassword) {
        let lastChar = '';
        let timeoutId = null;

        // Función para validar la contraseña
        function validatePassword() {
            btnIngresar.disabled = passwordInput.value.length < 4;
        }

        // Función para manejar la visibilidad del último carácter
        function handleLastCharacter(e) {
            if (passwordInput.type === 'password' && e.inputType === 'insertText') {
                lastChar = e.data;
                const currentValue = passwordInput.value;
                passwordInput.value = currentValue.slice(0, -1) + lastChar;
                
                // Limpiar el timeout anterior si existe
                if (timeoutId) clearTimeout(timeoutId);
                
                // Establecer nuevo timeout para ocultar el último carácter
                timeoutId = setTimeout(() => {
                    passwordInput.value = currentValue.slice(0, -1) + '*';
                    lastChar = '';
                }, 5000);
            }
            validatePassword();
        }

        // Toggle de visibilidad de contraseña
        togglePassword.addEventListener('click', function() {
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';
            togglePassword.querySelector('.visibility-icon').style.backgroundImage = 
                isPassword ? 'url("http://localhost:3845/assets/2de09576ced3b9fde435ab32662ab40919f1053a.svg")' :
                           'url("http://localhost:3845/assets/5b7533c407d526be6b81566c36fbbdfa9c8c6fee.svg")';
        });

        // Escuchar cambios en el input de contraseña
        passwordInput.addEventListener('input', handleLastCharacter);
        passwordInput.addEventListener('keyup', validatePassword);
        passwordInput.addEventListener('change', validatePassword);
    }
});