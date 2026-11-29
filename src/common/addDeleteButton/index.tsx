import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus } from "@fortawesome/free-solid-svg-icons";

import "./addDeleteButton.css"

interface AddDeleteProps {
    handleAdd: () => void
    handleDelete: () => void
    showDelete?: boolean
}

const AddDeleteButton: React.FC<AddDeleteProps> = ({
    handleAdd,
    handleDelete,
    showDelete = true,
}) => {
    return (
        <div className="edit-button">
            <button type="button" aria-label="Add item" className="add-education-btn" onClick={handleAdd}>
                <FontAwesomeIcon icon={faPlus} color="gray" title="Add" /> 
            </button>
            {showDelete && (
                <button type="button" aria-label="Remove item" className="delete-education-btn" onClick={handleDelete}>
                    <FontAwesomeIcon icon={faMinus} color="gray" title="Remove" />
                </button>
            )}
        </div>
    )
}

export default AddDeleteButton;
