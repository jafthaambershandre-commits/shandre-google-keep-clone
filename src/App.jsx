import Navbar from "./components/Navbar/Navbar.jsx";
import Sidebar from "./components/Sidebar/Sidebar.jsx";
import Form from "./components/Form/Form.jsx";
import Notes from "./components/Notes/Notes.jsx";
import Modal from "./components/Modal/Modal.jsx";

const App = () => {
  return (
    <div>
      <Navbar />
      <Sidebar />
      <Form />
      <Notes />
      <Modal />
    </div>
  );
}

export default App;
