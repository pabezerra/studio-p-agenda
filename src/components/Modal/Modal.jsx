import { FiX } from "react-icons/fi";
import "./Modal.css";

export default function Modal({ title, children, isOpen, onClose }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal__header">
          <h2>{title}</h2>

          <button type="button" onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className="modal__content">
          {children}
        </div>
      </div>
    </div>
  );
}