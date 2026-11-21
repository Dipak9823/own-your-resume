import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import "./addProjectButton.css";

interface AddProjectButtonProps {
  label: string;
  handleAdd: () => void;
}

const AddButton: React.FC<AddProjectButtonProps> = ({
  label,
  handleAdd,
}) => {
  return (
    <button className="add-project-btn" onClick={handleAdd} title={label}>
      <FontAwesomeIcon icon={faPlus} />
      <span>{label}</span>
    </button>
  );
};

export default AddButton;
