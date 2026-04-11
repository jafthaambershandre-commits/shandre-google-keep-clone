import Note from "./Note.jsx";

const Notes = ({ notes = [], deleteNote, toggleModal, setSelectedNote }) => {
  return (
    <div className="notes">
      {notes.length === 0 ? <p>Notes that you add appear here</p> : (
          notes.map((note, index) => 
          <Note key = {index} 
          note= {note} 
          title = {note.title} 
          text = {note.text} 
          deleteNote={deleteNote} 
          toggleModal={toggleModal} 
          setSelectedNote={setSelectedNote}/>
        )
      )}
    </div>
  );
}

export default Notes;
