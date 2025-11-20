import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMultiply } from "@fortawesome/free-solid-svg-icons";
import DivInput from "../../common/inputField/divInput";
import InputField from "../../common/inputField";
import "./listAdder.css";
import { Title } from "../title";

interface ListAdderProps {
  title: string;
  listOfElement: string[];
  handleOnChange: (skills: string[]) => void;
}

const ListAdder: React.FC<ListAdderProps> = ({
  title,
  listOfElement,
  handleOnChange,
}) => {
  const [element, setElement] = useState("");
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
      <Title titleName={title} />
      <div className="element-list">
        {listOfElement.map((element, index) => (
          <div key={index} className="element-item">
            {element}
            <button
              className="delete-element"
              onClick={() => handleDeleteElement(index)}
            >
              <FontAwesomeIcon icon={["fab", "multiply"]} />
            </button>
          </div>
        ))}
      </div>
      <div className="element-add">
        <InputField
          placeholder={`Enter you ${title}`}
          type={"text"}
          name={"element"}
          value={element}
          onChange={(e) => setElement(e.target.value)}
        />
        <button onClick={handleAddElement}>Add Skill</button>
      </div>
    </div>
  );
};

export default ListAdder;
