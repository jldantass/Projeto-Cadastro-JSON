document.getElementById('formLogin').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    
    const usuarioEncontrado = usuarios.find(u => u.email === email && u.senha === senha);
    
    if (usuarioEncontrado) {
        alert('Logado com sucesso!');
    } else {
        alert('Login não encontrado. Verifique seu email e senha.');
    }
});