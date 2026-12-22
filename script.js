const noteForm = document.getElementById("noteForm");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const errorMessage = document.getElementById("errorMessage");
const notesContainer = document.getElementById("notesContainer");
const emptyMessage = document.getElementById("emptyMessage");

const STORAGE_KEY = "notes_app_data";

function loadNotes() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

function saveNotes(notes) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function generateId() {
    return typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function createNoteElement(note) {
    const noteCard = document.createElement("div");
    noteCard.className = "note-card";
    noteCard.dataset.id = note.id;

    const heading = document.createElement("h3");
    heading.textContent = note.title;

    const description = document.createElement("p");
    description.textContent = note.content || "No content";

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.setAttribute("aria-label", `Delete note: ${note.title}`);
    deleteBtn.addEventListener("click", () => deleteNote(note.id));

    noteCard.append(heading, description, deleteBtn);
    return noteCard;
}

function updateEmptyMessage() {
    emptyMessage.style.display = notesContainer.children.length === 0 ? "block" : "none";
}

function renderNotes() {
    const notes = loadNotes();
    notesContainer.innerHTML = "";
    notes.forEach((note) => {
        notesContainer.appendChild(createNoteElement(note));
    });
    updateEmptyMessage();
}

function addNote(event) {
    event.preventDefault();

    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    if (title === "") {
        errorMessage.textContent = "Please enter a note title.";
        noteTitle.focus();
        return;
    }

    errorMessage.textContent = "";

    const notes = loadNotes();
    const newNote = { id: generateId(), title, content };
    notes.push(newNote);
    saveNotes(notes);

    notesContainer.appendChild(createNoteElement(newNote));
    updateEmptyMessage();

    noteForm.reset();
    noteTitle.focus();
}

function deleteNote(noteId) {
    const notes = loadNotes().filter((note) => note.id !== noteId);
    saveNotes(notes);

    const noteCard = document.querySelector(`.note-card[data-id="${CSS.escape(noteId)}"]`);
    if (noteCard) {
        noteCard.remove();
    }
    updateEmptyMessage();
}

noteForm.addEventListener("submit", addNote);
renderNotes();