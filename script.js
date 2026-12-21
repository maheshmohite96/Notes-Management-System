// Get HTML elements

const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesContainer = document.getElementById("notesContainer");
const emptyMessage = document.getElementById("emptyMessage");


// Member 3 - Add Note Function

function addNote() {

    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    // Validate note title

    if (title === "") {
        alert("Please enter a note title!");
        noteTitle.focus();
        return;
    }

    // Create unique note ID

    const note = {
        id: Date.now(),
        title: title,
        content: content
    };

    // Create note card

    const noteCard = document.createElement("div");

    noteCard.className = "note-card";
    noteCard.dataset.id = note.id;

    const heading = document.createElement("h3");
    heading.textContent = note.title;

    const description = document.createElement("p");
    description.textContent = note.content;

    // Create Delete button

    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function () {
        deleteNote(note.id);
    });

    // Add elements to note card

    noteCard.appendChild(heading);
    noteCard.appendChild(description);
    noteCard.appendChild(deleteBtn);

    // Display note

    notesContainer.appendChild(noteCard);

    // Hide empty message

    updateEmptyMessage();

    // Clear input fields

    noteTitle.value = "";
    noteContent.value = "";

    noteTitle.focus();
}
// Member 4 - Delete Note Function

function deleteNote(noteId) {

    // Find the note using its unique ID
    const noteCard = document.querySelector(
        `.note-card[data-id="${noteId}"]`
    );

    // Remove the selected note
    if (noteCard) {
        noteCard.remove();
    }

    // Update empty message
    updateEmptyMessage();
}


// Function to display empty message
function updateEmptyMessage() {

    if (notesContainer.children.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }
}