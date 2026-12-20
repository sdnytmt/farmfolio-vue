import { defineStore } from 'pinia';
import { ref, watch } from 'vue';

function loadNotes() {
    try {
        const savedNotes = JSON.parse(localStorage.getItem('farmNotes'));
        return Array.isArray(savedNotes) ? savedNotes : [];
    } catch {
        return [];
    }
}

export const useNotesStore = defineStore('notes', () => {
    const notes = ref(loadNotes());

    function addNote(note) {
        notes.value.push(note);
    }

    function deleteNote(id) {
        notes.value = notes.value.filter(note => note.id !== id);
    }

    function updateNote(id, updatedNote) {
        const note = notes.value.find(note => note.id === id);

        if (note) {
            Object.assign(note, updatedNote);
        }
    }

    watch(notes, () => {
        try {
            localStorage.setItem('farmNotes', JSON.stringify(notes.value));
        } catch {
            window.alert('Не удалось сохранить заметки в хранилище браузера.');
        }
    }, { deep: true });

    return {
        notes,
        addNote,
        deleteNote,
        updateNote,
    };
});