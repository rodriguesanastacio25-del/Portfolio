// Array de objetos contendo os projetos
const projetos = [
    {
        titulo: "Sistema de controle de vendas e compras",
        descricao: "Um sistema completo para gerenciar transações comerciais de forma eficiente.",
        link: "#"
    }
];

// Função para renderizar os projetos no HTML
function renderizarProjetos() {
    const grid = document.getElementById('projects-grid');
    
    projetos.forEach(projeto => {
        const card = document.createElement('div');
        card.className = 'project-card';
        
        card.innerHTML = `
            <h3>${projeto.titulo}</h3>
            <p>${projeto.descricao}</p>
            <div style="margin-top: 1.5rem;">
                <a href="${projeto.link}" class="button project-link">Visitar Projeto</a>
            </div>
        `;
        
        grid.appendChild(card);
    });

    // Adicionar evento de clique para o popup "projeto em andamento"
    const links = document.querySelectorAll('.project-link');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            alert('projeto em andamento');
        });
    });
}

// Executar a renderização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', renderizarProjetos);
