const BASE_URL = 'https://cdn.jsdelivr.net/npm/stardew-valley-data';

export async function fetchCrops() {
    const response = await fetch(`${BASE_URL}/data/crops.json`);

    if (!response.ok) {
        throw new Error('не удалось загрузить каталог культур');
    }

    return await response.json();
}

export function getCropImage(crop) {
    return `${BASE_URL}/${crop.image}`;
}