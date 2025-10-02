import React, { useState } from "react"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMultiply } from '@fortawesome/free-solid-svg-icons';
import InputField from "../../common/inputField";
import ListAdder from "../../common/listAdder";
import './language.css'

const Languages = () => {
    const [languages, setLanguages] = useState<string[]>([])

    const addLanguages = (newLanguages: string[]) => {
        setLanguages(newLanguages)
    }

    return (
        <div className="languages">
            <ListAdder title="Languages" listOfElement={languages} handleOnChange={addLanguages}/>
        </div>
    )
}

export default Languages;
