import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar/Navbar.jsx";
import Sidebar from "./components/Sidebar/Sidebar.jsx";
import Form from "./components/Form/Form.jsx";
import Notes from "./components/Notes/Notes.jsx";
import Modal from "./components/Modal/Modal.jsx";

const App = () => {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeView, setActiveView] = useState("notes");

  // LOAD notes
  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    // 2. Only parse if the item exists and isn't the string "undefined"
    if (savedNotes && savedNotes !== "undefined") {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // SAVE notes
  useEffect(() => {
    // 3. Only save if notes is defined
    if (notes !== undefined) {
      localStorage.setItem("notes", JSON.stringify(notes));
    }
  }, [notes]);
  
  const addNote = (note) => {
  setNotes(prevNotes => [
    ...prevNotes,
    { ...note, id: Date.now() }
  ]);
};
   const editNote = (editedNote) => {
    setNotes(prevNotes =>
      prevNotes.map(note => 
      note.id === editedNote.id ? { ...note, title: editedNote.title, text: editedNote.text } : note
      )
    );
  };
  
  const deleteNote = (id) => {
    setNotes((prevNotes) => 
      prevNotes.filter(note => id !==note.id)
    );
  };
  const toggleModal = () => {
    setIsModalOpen((prev) => !prev);
  };

  return (
    <div>
      <Navbar />
      <Sidebar />
      <Form addNote={addNote} />
      <Notes 
      notes={notes} 
      deleteNote={deleteNote} 
      toggleModal={toggleModal} 
      setSelectedNote={setSelectedNote}/>
      {
        isModalOpen && (
        <Modal 
        isModalOpen={isModalOpen} 
        setSelectedNote={setSelectedNote} 
        toggleModal={toggleModal}
        editNote={editNote}/>
      )}
    </div>
  );
};

export default App;
