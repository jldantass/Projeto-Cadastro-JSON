document.getElementById('formCadastro').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const usuario = {
        nome: document.getElementById('nome').value,
        telefone: document.getElementById('telefone').value,
        cpf: document.getElementById('cpf').value,
        dataNascimento: document.getElementById('dataNascimento').value,
        email: document.getElementById('email').value,
        senha: document.getElementById('senha').value
    };
    
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    
    const emailExiste = usuarios.find(u => u.email === usuario.email);
    if (emailExiste) {
        alert('Este email já está cadastrado!');
        return;
    }
    
    usuarios.push(usuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    
    alert('Cadastro realizado com sucesso!');
    window.location.href = 'loginPage.html';
});