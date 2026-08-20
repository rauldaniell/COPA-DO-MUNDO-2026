export default async function createGrupos(section) {
    try {
        // Fundo roxo da seção
        section.classList.add('bg-[#2A0A4A]', 'rounded-xl', 'p-6');

        const container = document.createElement('div');
        container.classList.add(
            'grid', 'grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-4',
            'gap-5', 'p-2'
        );

        // Busca os grupos
        const resGrupos = await fetch('/api/grupos');
        const grupos = await resGrupos.json();

        // Busca as seleções
        const resSelecoes = await fetch('/api/copa');
        const selecoes = await resSelecoes.json();

        // Mapa sigla → nome
        const mapa = {};
        selecoes.forEach(s => {
            mapa[s.sigla] = s.nome;
        });

        grupos.forEach(grupo => {
            const card = document.createElement('div');
            card.classList.add(
                'bg-[#3B1A5C]', 'rounded-2xl', 'overflow-hidden',
                'border-2', 'border-[#A3FF12]', 'shadow-lg'
            );

            card.innerHTML = `
                <div class="bg-[#A3FF12] text-[#2A0A4A] text-center py-2">
                    <h3 class="font-bold text-lg uppercase tracking-wide">Grupo ${grupo.grupo}</h3>
                </div>
                <ul class="p-3 space-y-2">
                    ${grupo.selecoes.map(sigla => `
                        <li class="flex items-center gap-2 bg-[#2A0A4A] rounded-lg px-3 py-1.5">
                            <img 
                                src="https://api.fifa.com/api/v3/picture/flags-sq-1/${sigla}" 
                                alt="${sigla}"
                                class="w-7 h-5 object-cover rounded"
                            >
                            <span class="text-white text-sm font-medium truncate">${mapa[sigla] || sigla}</span>
                        </li>
                    `).join('')}
                </ul>
            `;

            container.appendChild(card);
        });

        section.appendChild(container);
    } catch (error) {
        console.error(error);
        section.innerHTML = `<p class="text-red-400 p-4">Erro ao carregar os grupos: ${error.message}</p>`;
    }
}