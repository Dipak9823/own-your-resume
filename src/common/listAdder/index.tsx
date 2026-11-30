import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMultiply } from "@fortawesome/free-solid-svg-icons";
import DivInput from "../../common/inputField/divInput";
import InputField from "../../common/inputField";
import "./listAdder.css";
import { Title } from "../title";
import { resumeFieldLimits } from "../../validation/resume";

interface ListAdderProps {
  title: string;
  listOfElement: string[];
  handleOnChange: (skills: string[]) => void;
  editable?: boolean;
  addLabel?: string;
  startIndex?: number;
  endIndex?: number;
  showTitle?: boolean;
}

const ListAdder: React.FC<ListAdderProps> = ({
  title,
  listOfElement,
  handleOnChange,
  editable = false,
  addLabel = "Add Skill",
  startIndex = 0,
  endIndex,
  showTitle = true,
}) => {
  const [element, setElement] = useState("");

  const displayElements = listOfElement.slice(startIndex, endIndex);

  const handleAddElement = () => {
    if (element.trim()) {
      handleOnChange([...listOfElement, element]);
      setElement("");
    }
  };

  const handleDeleteElement = (index: number) => {
    const updatedSkills = listOfElement.filter((_, i) => i !== index);
    handleOnChange(updatedSkills);
  };

  return (
    <div className="listAdder">
      {!editable && showTitle && <Title titleName={title} />}
      <div className="element-list">
        {!editable
          ? displayElements.map((element, index) => (
              <div key={startIndex + index} className="element-item">
                <span>{element}</span>
              </div>
            ))
          : listOfElement.map((element, index) => (
              <div key={index} className="element-item">
                <DivInput
                  placeholder=""
                  // label={`Enter ${title}`}
                  value={element}
                  hideBorder={true}
                  maxLength={resumeFieldLimits.listItem}
                  onChange={(value) => {
                    const updated = [...listOfElement];
                    updated[index] = value;
                    handleOnChange(updated);
                  }}
                />
                <button
                  className="delete-element"
                  onClick={() => handleDeleteElement(index)}
                >
                  <FontAwesomeIcon icon={faMultiply} />
                </button>
              </div>
            ))}
      </div>
      {editable && (
        <div className="element-add">
          <div className="element-add-controls">
            <div className="element-add-input">
              <InputField
                placeholder={`Enter your ${title}`}
                type={"text"}
                name={"element"}
                value={element}
                onChange={(e) => setElement(e.target.value)}
                maxLength={resumeFieldLimits.listItem}
              />
            </div>
            <button
              className="element-add-button"
              onClick={handleAddElement}
            >
              {addLabel}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListAdder;
