import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus } from "@fortawesome/free-solid-svg-icons";

import "./addDeleteButton.css"

interface AddDeleteProps {
    handleAdd: () => void
    handleDelete: () => void
}

const AddDeleteButton: React.FC<AddDeleteProps> = ({ handleAdd, handleDelete}) => {
    return (
        <div className="edit-button">
            <button className="add-education-btn" onClick={handleAdd}>
                <FontAwesomeIcon icon={faPlus} color="gray" title="Add" /> 
            </button>
    
            <button className="delete-education-btn" onClick={handleDelete}>
                <FontAwesomeIcon icon={faMinus} color="gray" title="Remove" />
            </button>
        </div>
    )
}

export default AddDeleteButton;
