export function calculateLevelData(totalXp: number) {
  let level = 1;
  let xpForNextLevel = 500;
  let currentTierBaseXp = 0;

  // Enquanto a experiência total for maior ou igual ao XP necessário para passar do nível atual
  while (totalXp >= currentTierBaseXp + xpForNextLevel) {
    currentTierBaseXp += xpForNextLevel;
    level++;
    xpForNextLevel = level * 500; // Cada nível exige mais 500 XP que o nível anterior
  }

  const xpIntoCurrentLevel = totalXp - currentTierBaseXp;
  const progressPercent = Math.min((xpIntoCurrentLevel / xpForNextLevel) * 100, 100);

  return {
    level,
    xpIntoCurrentLevel,
    xpForNextLevel,
    progressPercent
  };
}
