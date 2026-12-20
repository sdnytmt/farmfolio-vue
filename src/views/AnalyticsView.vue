<template>
    <main class="analytics">
        <section class="journal-section analytics-section">
            <h2>лучшие культуры по сезонам</h2>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>сезон</th>
                            <th>самая прибыльная</th>
                            <th>лучшая за день</th>
                            <th>самая быстрорастущая</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr
                            v-for="result in seasonResults"
                            :key="result.season"
                        >
                            <td>
                                <span
                                    class="note-season"
                                    :data-season="result.season"
                                >
                                    {{ seasons[result.season] }}
                                </span>
                            </td>

                            <td>
                                <template v-if="result.mostProfitable">
                                    <strong>
                                        {{ result.mostProfitable.cropName }}
                                    </strong>
                                    <span class="metric">
                                        {{ result.mostProfitable.profit }} зол.
                                    </span>
                                </template>
                                <span v-else class="empty-value">—</span>
                            </td>

                            <td>
                                <template v-if="result.bestPerDay">
                                    <strong>
                                        {{ result.bestPerDay.cropName }}
                                    </strong>
                                    <span class="metric">
                                        {{ result.bestPerDay.profitPerDay.toFixed(2) }} зол./дн.
                                    </span>
                                </template>
                                <span v-else class="empty-value">—</span>
                            </td>

                            <td>
                                <template v-if="result.fastestGrowing">
                                    <strong>
                                        {{ result.fastestGrowing.cropName }}
                                    </strong>
                                    <span class="metric">
                                        {{ result.fastestGrowing.growthDays }} дн.
                                    </span>
                                </template>
                                <span v-else class="empty-value">—</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <section class="journal-section analytics-section">
            <h2>сравнение культур</h2>

            <div class="analytics-filters">
                <label class="field">
                    сезон
                    <select v-model="selectedSeason">
                        <option value="all">все сезоны</option>
                        <option
                            v-for="(title, season) in seasons"
                            :key="season"
                            :value="season"
                        >
                            {{ title }}
                        </option>
                    </select>
                </label>

                <label class="field">
                    сортировка
                    <select v-model="sortOrder">
                        <option value="profit-desc">
                            сначала наиболее прибыльные
                        </option>
                        <option value="profit-asc">
                            сначала наименее прибыльные
                        </option>
                        <option value="growth-asc">
                            сначала быстрорастущие
                        </option>
                        <option value="growth-desc">
                            сначала медленнорастущие
                        </option>
                        <option value="daily-desc">
                            прибыль за день: по убыванию
                        </option>
                        <option value="daily-asc">
                            прибыль за день: по возрастанию
                        </option>
                    </select>
                </label>
            </div>

            <p v-if="!filteredNotes.length" class="empty-message">
                нет наблюдений за выбранный сезон
            </p>

            <div v-else class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>культура</th>
                            <th>сезоны</th>
                            <th>рост</th>
                            <th>прибыль первого сбора</th>
                            <th>прибыль за день</th>
                            <th>выручка повторного сбора</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr
                            v-for="note in filteredNotes"
                            :key="note.id"
                        >
                            <td>
                                <div class="crop-name">
                                    <img
                                        v-if="note.cropImage"
                                        :src="note.cropImage"
                                        :alt="note.cropName"
                                        class="crop-image"
                                    >
                                    <strong>{{ note.cropName }}</strong>
                                </div>
                            </td>

                            <td>
                                <div class="note-seasons">
                                    <span
                                        v-for="season in note.seasons"
                                        :key="season"
                                        class="note-season"
                                        :data-season="season"
                                    >
                                        {{ seasons[season] }}
                                    </span>

                                    <span
                                        v-if="!note.seasons.length"
                                        class="empty-value"
                                    >
                                        —
                                    </span>
                                </div>
                            </td>

                            <td>
                                {{ note.growthDays !== null
                                    ? `${note.growthDays} дн.`
                                    : '—' }}
                            </td>

                            <td>
                                <span
                                    v-if="note.profit !== null"
                                    :class="{
                                        'positive-profit': note.profit > 0,
                                        'negative-profit': note.profit < 0,
                                    }"
                                >
                                    {{ note.profit }} зол.
                                </span>

                                <span v-else class="empty-value">—</span>
                            </td>

                            <td>
                                {{ note.profitPerDay !== null
                                    ? `${note.profitPerDay.toFixed(2)} зол.`
                                    : '—' }}
                            </td>

                            <td>
                                {{ note.repeatRevenue !== null
                                    ? `${note.repeatRevenue} зол.`
                                    : '—' }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <p class="analytics-footnote">
            * прибыль за день рассчитывается как прибыль первого сбора,
            делённая на количество дней роста.
            неуказанная стоимость семян считается равной нулю,
            а неуказанное количество плодов — единице.
            повторные сборы при расчёте прибыли не учитываются.
        </p>
    </main>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useNotesStore } from '../stores/notes.js';
import { useCropsStore } from '../stores/crops.js';
import { getCropImage } from '../api/crops.js';
import { calculateHarvest } from '../utils/calculations.js';

const notesStore = useNotesStore();
const cropsStore = useCropsStore();

const selectedSeason = ref('all');
const sortOrder = ref('profit-desc');

const seasons = {
    spring: 'весна',
    summer: 'лето',
    fall: 'осень',
    winter: 'зима',
};

const sortOptions = {
    'profit-desc': ['profit', -1],
    'profit-asc': ['profit', 1],
    'growth-asc': ['growthDays', 1],
    'growth-desc': ['growthDays', -1],
    'daily-desc': ['profitPerDay', -1],
    'daily-asc': ['profitPerDay', 1],
};

const analytics = computed(() => {
    return notesStore.notes.map(note => {
        const { revenue, profit } = calculateHarvest(note);

        const growthDays = Number.isFinite(note.growthDays) && note.growthDays > 0
            ? note.growthDays
            : null;

        const profitPerDay = profit !== null && growthDays !== null
            ? profit / growthDays
            : null;

        const crop = cropsStore.crops.find(crop =>
            crop.name.toLowerCase() === note.cropName.toLowerCase()
        );

        return {
            ...note,
            growthDays,
            profit,
            profitPerDay,
            repeatRevenue: note.isRepeatable ? revenue : null,
            cropImage: crop?.image ? getCropImage(crop) : null,
        };
    });
});

const filteredNotes = computed(() => {
    const results = analytics.value.filter(note =>
        selectedSeason.value === 'all' ||
        note.seasons.includes(selectedSeason.value)
    );

    const [field, direction] = sortOptions[sortOrder.value];

    return results.sort((a, b) => {
        const aValue = a[field];
        const bValue = b[field];

        if (!Number.isFinite(aValue) && !Number.isFinite(bValue)) return 0;
        if (!Number.isFinite(aValue)) return 1;
        if (!Number.isFinite(bValue)) return -1;

        return (aValue - bValue) * direction;
    });
});

const seasonResults = computed(() => {
    return Object.keys(seasons).map(season => {
        const notes = analytics.value.filter(note =>
            note.seasons.includes(season)
        );

        const mostProfitable = notes
            .filter(note => note.profit !== null)
            .sort((a, b) => b.profit - a.profit)[0] ?? null;

        const bestPerDay = notes
            .filter(note => note.profitPerDay !== null)
            .sort((a, b) => b.profitPerDay - a.profitPerDay)[0] ?? null;

        const fastestGrowing = notes
            .filter(note => note.growthDays !== null)
            .sort((a, b) => a.growthDays - b.growthDays)[0] ?? null;

        return {
            season,
            mostProfitable,
            bestPerDay,
            fastestGrowing,
        };
    });
});
</script>

<style scoped>
.analytics {
    display: flex;
    flex-direction: column;
    gap: 32px;
    max-width: 1150px;
    margin: 0 auto;
    padding: 30px 24px 40px;
}

.analytics-section {
    min-width: 0;
    background-color: #faebce;
}

.analytics-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    padding: 16px;
    border-bottom: 1px solid #b89a73;
}

.analytics-filters .field {
    flex: 1;
    min-width: 180px;
    margin: 0;
}

.table-container {
    overflow-x: auto;
    padding: 16px;
}

table {
    width: 100%;
    border-collapse: collapse;
    background-color: #fff6dd;
    font-size: 14px;
}

th,
td {
    padding: 12px;
    border: 1px solid #b89a73;
    text-align: left;
    vertical-align: middle;
}

th {
    background-color: #e8d3ad;
    color: #51391f;
    font-weight: bold;
}

tbody tr:nth-child(even) {
    background-color: #f5e8ca;
}

tbody tr:hover {
    background-color: #eddfb9;
}

.metric {
    display: block;
    margin-top: 5px;
    color: #786044;
    font-size: 13px;
}

.crop-name {
    display: flex;
    align-items: center;
    gap: 8px;
}

.crop-image {
    width: 32px;
    height: 32px;
    object-fit: contain;
    image-rendering: pixelated;
}

.positive-profit {
    color: #465e32;
    font-weight: bold;
}

.negative-profit {
    color: #a34838;
    font-weight: bold;
}

.empty-value {
    color: #a18b70;
}

.empty-message {
    padding: 16px;
}

.analytics-footnote {
    margin: 0;
    color: #786044;
    font-size: 12px;
    line-height: 1.6;
}

@media (max-width: 700px) {
    .analytics {
        padding: 20px 12px;
        gap: 24px;
    }

    table {
        min-width: 650px;
    }
}
</style>