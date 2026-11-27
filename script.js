
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
const searchInput = document.getElementById("searchInput");
const notesGrid = document.getElementById("notesGrid");
const notesCount = document.getElementById("notesCount");
const emptyState = document.getElementById("emptyState");
const message = document.getElementById("message");
const formTitle = document.getElementById("formTitle");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editingNoteId = null;

// Save Notes to Local Storage
function saveToLocalStorage() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

// Display Notes
function displayNotes(filteredNotes = notes) {
    notesGrid.innerHTML = "";

    notesCount.textContent =
        `${notes.length} ${notes.length === 1 ? "Note" : "Notes"}`;

    if (filteredNotes.length === 0) {
        emptyState.style.display = "block";

        if (notes.length === 0) {
            emptyState.innerHTML = `
                <h3>No notes yet!</h3>
                <p>Create your first note to get started.</p>
            `;
        } else {
            emptyState.innerHTML = `
                <h3>No matching notes!</h3>
                <p>Try searching with a different keyword.</p>
            `;
        }

        return;
    }

    emptyState.style.display = "none";

    filteredNotes.forEach(note => {
        const noteCard = document.createElement("article");
        noteCard.classList.add("note-card");

        const title = document.createElement("h3");
        title.textContent = note.title;

        const content = document.createElement("p");
        content.textContent = note.content;

        const date = document.createElement("span");
        date.classList.add("note-date");
        date.textContent = note.date;

        const actions = document.createElement("div");
        actions.classList.add("note-actions");

        const editButton = document.createElement("button");
        editButton.classList.add("edit-btn");
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => {
            editNote(note.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.classList.add("delete-btn");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
            deleteNote(note.id);
        });

        actions.append(editButton, deleteButton);
        noteCard.append(title, content, date, actions);
        notesGrid.appendChild(noteCard);
    });
}

// Add or Update Note
function addNote() {
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    message.textContent = "";

    if (!title || !content) {
        message.textContent = "Please enter both title and note content.";
        return;
    }

    if (editingNoteId !== null) {
        notes = notes.map(note => {
            if (note.id === editingNoteId) {
                return {
                    ...note,
                    title,
                    content,
                    date: new Date().toLocaleString()
                };
            }

            return note;
        });
    } else {
        const newNote = {
            id: Date.now(),
            title,
            content,
            date: new Date().toLocaleString()
        };

        notes.unshift(newNote);
    }

    saveToLocalStorage();
    resetForm();
    displayNotes();
}

// Edit Note
function editNote(id) {
    const note = notes.find(item => item.id === id);

    if (!note) return;

    noteTitle.value = note.title;
    noteContent.value = note.content;

    editingNoteId = id;

    formTitle.textContent = "Edit Your Note";
    saveBtn.textContent = "Update Note";
    cancelBtn.style.display = "inline-block";

    message.textContent = "";

    document.querySelector(".note-form").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// Delete Note
function deleteNote(id) {
    const confirmed = confirm("Are you sure you want to delete this note?");

    if (!confirmed) return;

    notes = notes.filter(note => note.id !== id);

    if (editingNoteId === id) {
        resetForm();
    }

    saveToLocalStorage();
    filterNotes();
}

// Reset Form
function resetForm() {
    noteTitle.value = "";
    noteContent.value = "";

    editingNoteId = null;

    formTitle.textContent = "Create a New Note";
    saveBtn.textContent = "Add Note";
    cancelBtn.style.display = "none";

    message.textContent = "";
}

// Search Notes
function filterNotes() {
    const searchTerm = searchInput.value.trim().toLowerCase();

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(searchTerm) ||
        note.content.toLowerCase().includes(searchTerm)
    );

    displayNotes(filteredNotes);
}

// Event Listeners
saveBtn.addEventListener("click", addNote);

cancelBtn.addEventListener("click", resetForm);

searchInput.addEventListener("input", filterNotes);

// Initialize App
displayNotes();
