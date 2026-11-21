import React from "react";
import "./skills.css";
import ListAdder from "../../common/listAdder";
import { useAppDispatch, useAppSelector } from "../../store/root";
import { setSkills } from "../../store/skills/skillsSlice";

const Skills = ({
  editable = false,
  startIndex = 0,
  endIndex,
  showTitle = true,
}: {
  editable?: boolean;
  startIndex?: number;
  endIndex?: number;
  showTitle?: boolean;
}) => {
  const dispatch = useAppDispatch();
  const skills = useAppSelector((state) => state.skills);

  const addSkills = (newSkill: string[]) => {
    dispatch(setSkills(newSkill));
  };

  return (
    <div className="skills">
      <ListAdder
        title="Skills"
        handleOnChange={addSkills}
        listOfElement={skills}
        editable={editable}
        addLabel="Add skill"
        startIndex={startIndex}
        endIndex={endIndex}
        showTitle={showTitle}
      />
    </div>
  );
};

export default Skills;
