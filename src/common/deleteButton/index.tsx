import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import "./deleteProjectButton.css";

interface DeleteProjectButtonProps {
  handleDelete: () => void;
}

const DeleteButton: React.FC<DeleteProjectButtonProps> = ({
  handleDelete,
}) => {
  return (
    <button
      className="delete-project-btn"
      onClick={handleDelete}
      title="Delete Project"
    >
      <FontAwesomeIcon icon={faTrash} />
    </button>
  );
};

export default DeleteButton;
