document.addEventListener('DOMContentLoaded', () => {
    const reportContainer = document.getElementById('report-container');

    // Sample data - in a real application, this would come from a database or API
    const traits = [
        {
            name: 'Lactose Intolerance',
            riskScore: 'High Risk',
            riskCategory: 'Increased likelihood of experiencing symptoms after consuming dairy.',
            genotypes: 'Associated Genotype: CC at rs4988235'
        },
        {
            name: 'Caffeine Metabolism',
            riskScore: 'Slow Metabolizer',
            riskCategory: 'May experience stronger and longer-lasting effects from caffeine.',
            genotypes: 'Associated Genotype: AC at rs762551'
        },
        {
            name: 'Muscle Type',
            riskScore: 'Power/Sprint',
            riskCategory: 'Likely to have a higher proportion of fast-twitch muscle fibers.',
            genotypes: 'Associated Genotype: TT at rs1815739'
        }
    ];

    traits.forEach(trait => {
        const traitBox = document.createElement('div');
        traitBox.className = 'trait-box';

        traitBox.innerHTML = `
            <h2>${trait.name}</h2>
            <p class="risk-score">${trait.riskScore}</p>
            <p class="risk-category">${trait.riskCategory}</p>
            <div class="genotypes">
                <p>${trait.genotypes}</p>
            </div>
        `;

        reportContainer.appendChild(traitBox);

        traitBox.addEventListener('click', () => {
            const genotypes = traitBox.querySelector('.genotypes');
            const isVisible = genotypes.style.display === 'block';
            genotypes.style.display = isVisible ? 'none' : 'block';
        });
    });
});