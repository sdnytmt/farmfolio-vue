export function calculateHarvest(note) {
    if (!Number.isFinite(note.fruitPrice)) {
        return {
            revenue: null,
            profit: null,
        };
    }

    const seedCost = Number.isFinite(note.seedCost) ? note.seedCost : 0;
    const quantity = Number.isFinite(note.harvestQuantity) ? note.harvestQuantity : 1;
    const revenue = note.fruitPrice * quantity;

    return {
        revenue,
        profit: revenue - seedCost,
    };
}