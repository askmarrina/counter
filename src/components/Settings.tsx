import Button from "./Button.tsx";
import {Inputs} from "./Inputs.tsx";
import {type Dispatch, type SetStateAction, useState} from "react";

type SettingsPropsType = {
    setValues: (start: number, max: number) => void
    error: boolean
    focus: boolean
    setError: Dispatch<SetStateAction<boolean>>
    setFocused: Dispatch<SetStateAction<boolean>>
    tempStartValue: number
    tempMaxValue: number
    setTempStartValue: Dispatch<SetStateAction<number>>
    setTempMaxValue: Dispatch<SetStateAction<number>>
}

export const Settings = ({setValues, error, focus, setError, setFocused, tempStartValue, tempMaxValue, setTempStartValue, setTempMaxValue}: SettingsPropsType) => {
    const [disabled, setDisabled] = useState<boolean>(true);

    const setValuesHandler = () => {
        setValues(tempStartValue, tempMaxValue)
        setDisabled(true)
        setFocused(false)
    }


    return (
        <div className={'settings'}>
            <Inputs
                error={error}
                setError={setError}
                setFocused={setFocused}
                tempStartValue={tempStartValue}
                tempMaxValue={tempMaxValue}
                setTempMaxValue={setTempMaxValue}
                setTempStartValue={setTempStartValue}
                setDisabled={setDisabled}
            />
            <div className={'button-wrapper'}>
                <Button title={'set'} onClick={setValuesHandler} disabled={disabled || !focus}/>
            </div>
        </div>
    );
};