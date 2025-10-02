import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMultiply } from "@fortawesome/free-solid-svg-icons";
import DivInput from "../../common/inputField/divInput";
import InputField from "../../common/inputField";
import "./skills.css";
import ListAdder from "../../common/listAdder";

const Skills = () => {
  const [skills, setSkills] = useState<string[]>([]);

  const addSkills = (newSkill: string[]) => {
    setSkills(newSkill);
  };

  return (
    <div className="skills">
      <ListAdder
        title="Skills"
        handleOnChange={addSkills}
        listOfElement={skills}
      />
    </div>
  );
};

export default Skills;
