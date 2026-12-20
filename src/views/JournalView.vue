<template>
    <main class="journal">
        <section class="journal-section new-note-section">
            <h2>новая заметка</h2>

            <p v-if="cropsStore.isLoading" id="crop-catalog-message">
                загрузка каталога...
            </p>

            <p v-else-if="cropsStore.error" id="crop-catalog-message">
                {{ cropsStore.error }} введи название вручную.
            </p>

            <datalist id="crop-options">
                <option
                    v-for="crop in cropsStore.crops"
                    :key="crop.name"
                    :value="crop.name"
                />
            </datalist>

            <NoteForm @submit="addNote" />
        </section>

        <section class="journal-section saved-notes-section">
            <h2>мои подопытные</h2>

            <div class="journal-filters">
                <label class="field">
                    поиск культуры
                    <input
                        v-model.trim="searchQuery"
                        type="search"
                        placeholder="название культуры..."
                    >
                </label>

                <label class="field">
                    сезон
                    <select v-model="selectedSeason">
                        <option value="all">все сезоны</option>
                        <option value="spring">весна</option>
                        <option value="summer">лето</option>
                        <option value="fall">осень</option>
                        <option value="winter">зима</option>
                    </select>
                </label>

                <p class="notes-count">
                    показано: {{ filteredNotes.length }}
                    из {{ notesStore.notes.length }}
                </p>
            </div>

            <div id="notes-container">
                <p v-if="!notesStore.notes.length">
                    пока что нет заметок
                </p>

                <p v-else-if="!filteredNotes.length">
                    ничего не найдено
                </p>

                <NoteCard
                    v-for="note in filteredNotes"
                    :key="note.id"
                    :note="note"
                    :is-editing="editingNoteId === note.id"
                    @edit="editingNoteId = note.id"
                    @delete="deleteNote(note.id)"
                    @update="updateNote(note.id, $event)"
                    @cancel="editingNoteId = null"
                />
            </div>
        </section>
    </main>
</template>

<script setup>
import { ref, computed } from 'vue';
import NoteForm from '../components/NoteForm.vue';
import NoteCard from '../components/NoteCard.vue';
import { useNotesStore } from '../stores/notes.js';
import { useCropsStore } from '../stores/crops.js';

const notesStore = useNotesStore();
const cropsStore = useCropsStore();

const editingNoteId = ref(null);
const searchQuery = ref('');
const selectedSeason = ref('all');

const filteredNotes = computed(() => {
    return notesStore.notes.filter(note => {
        const matchesSearch = note.cropName
            .toLowerCase()
            .includes(searchQuery.value.toLowerCase());

        const matchesSeason = selectedSeason.value === 'all' ||
            note.seasons.includes(selectedSeason.value);

        return matchesSearch && matchesSeason;
    });
});

function addNote(note) {
    notesStore.addNote({
        ...note,
        id: crypto.randomUUID(),
    });
}

function updateNote(id, note) {
    notesStore.updateNote(id, note);
    editingNoteId.value = null;
}

function deleteNote(id) {
    if (!window.confirm('Удалить это наблюдение?')) {
        return;
    }

    notesStore.deleteNote(id);

    if (editingNoteId.value === id) {
        editingNoteId.value = null;
    }
}
</script>

<style scoped>
.journal-filters {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    padding: 14px;
    border-bottom: 1px solid #b89a73;
}

.journal-filters .field {
    margin: 0;
}

.notes-count {
    grid-column: 1 / -1;
    margin: 0;
    color: #786044;
    font-size: 13px;
}

@media (max-width: 500px) {
    .journal-filters {
        grid-template-columns: 1fr;
    }
}
</style>