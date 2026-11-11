const skills = [
    { name: 'JavaScript', level: 7 },
    { name: 'React', level: 6 },
    { name: 'Node', level: 6 },
    { name: 'MongoDB', level: 5 },
    { name: 'Tailwind', level: 8 },
    { name: 'Git', level: 6 },
];

const list = document.getElementById('skills-list');

skills.forEach(skill => {
    let leds = '';
    for (let i = 0; i < 10; i++) {
        const color = i < skill.level ? 'bg-[#3DDC97]' : 'bg-[#1C2B4D]';
        leds += `<div class="w-4 h-4 rounded-sm ${color}"></div>`;
    }

    const row = document.createElement('div');
    row.className = 'flex items-center justify-between gap-6';
    row.innerHTML = `
        <p class="font-[Bricolage_Grotesque] font-bold text-xl">${skill.name}</p>
        <div class="flex gap-1">${leds}</div>
        <div>${skill.level}/10</div>
  `;
    list.appendChild(row);
});