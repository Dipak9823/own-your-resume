import React from "react";
import ListAdder from "../../common/listAdder";
import "./language.css";
import { useAppDispatch, useAppSelector } from "../../store/root";
import { setLanguages } from "../../store/language/languageSlice";

const Languages = ({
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
  const languages = useAppSelector((state) => state.languages);

  const addLanguages = (newLanguages: string[]) => {
    dispatch(setLanguages(newLanguages));
  };

  return (
    <div className="languages">
      <ListAdder
        editable={editable}
        title="Languages"
        listOfElement={languages}
        handleOnChange={addLanguages}
        addLabel="Add language"
        startIndex={startIndex}
        endIndex={endIndex}
        showTitle={showTitle}
      />
    </div>
  );
};

export default Languages;
