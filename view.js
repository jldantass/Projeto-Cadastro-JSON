function atualizarDisplay() {
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const jsonFormatado = JSON.stringify(usuarios, null, 2);
    document.getElementById('jsonDisplay').textContent = jsonFormatado;
}

function limparDados() {
    if (confirm('Tem certeza que deseja limpar todos os dados?')) {
        localStorage.removeItem('usuarios');
        atualizarDisplay();
        alert('Dados limpos com sucesso!');
    }
}

atualizarDisplay();