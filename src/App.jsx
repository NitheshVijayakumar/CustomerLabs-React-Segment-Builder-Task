import { useState } from "react";
import Modal from "./components/Modal";
import "./styles/main.scss";


function App() {
const [showModal, setShowModal] = useState(false);


return (
<div className="app-container">
<h1 className="title">CustomerLabs React Task</h1>
<button className="save-segment-btn" onClick={() => setShowModal(true)}>
+ Save Segment
</button>


{showModal && <Modal closeModal={() => setShowModal(false)} />}
</div>
);
}


export default App;