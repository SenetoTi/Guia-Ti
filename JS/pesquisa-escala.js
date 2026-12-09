// Pesquisa do guia do Escala: ignora acentos e exige que todas as palavras digitadas apareçam (texto do botão + tags + frases de busca).
document.addEventListener('DOMContentLoaded', function () {
    const campo = document.getElementById('barra-pesquisa');
    const botoes = document.querySelectorAll('.btn-topico');
    const grupos = document.querySelectorAll('.grupo-escala');
    const limpa = t => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

    function filtrar() {
        const termos = limpa(campo.value).split(/\s+/).filter(Boolean);
        botoes.forEach(b => {
            const texto = limpa(b.textContent);
            b.style.display = termos.every(t => texto.includes(t)) ? 'flex' : 'none';
        });
        grupos.forEach(g => {
            const algum = Array.from(g.nextElementSibling.children).some(b => b.style.display !== 'none');
            g.style.display = algum ? '' : 'none';
        });
    }

    campo.addEventListener('input', filtrar);
    document.querySelectorAll('[data-tag]').forEach(chip => chip.addEventListener('click', e => {
        e.preventDefault();
        campo.value = chip.dataset.tag;
        filtrar();
        campo.focus();
    }));
});
