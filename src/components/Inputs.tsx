import {type ChangeEvent, type Dispatch, type SetStateAction, useEffect} from "react";

export type InputsPropsType = {
    error: boolean
    setError: Dispatch<SetStateAction<boolean>>
    setFocused: Dispatch<SetStateAction<boolean>>
    tempStartValue: number
    tempMaxValue: number
    setTempStartValue: Dispatch<SetStateAction<number>>
    setTempMaxValue: Dispatch<SetStateAction<number>>
    setDisabled: Dispatch<SetStateAction<boolean>>
}

export const Inputs = ({error, setFocused, setError, tempStartValue, tempMaxValue, setTempStartValue, setTempMaxValue, setDisabled }: InputsPropsType) => {

    const displayMaxValue = Number(localStorage.getItem("maxValue"))
    const displayStartValue = Number(localStorage.getItem("startValue"))

    useEffect(() => {
        if (tempMaxValue < tempStartValue || tempStartValue < 0 || tempMaxValue === tempStartValue) {
            setError(true);
            setDisabled(true);
        } else {
            setError(false);
            setDisabled(false);
        }
    }, [tempMaxValue, tempStartValue])

    const setCountStartValueHandler = (e: ChangeEvent<HTMLInputElement>) => {
        setTempStartValue(JSON.parse(e.currentTarget.value))
    }

    const setCountMaxValueHandler = (e: ChangeEvent<HTMLInputElement>) => {
        setTempMaxValue(JSON.parse(e.currentTarget.value))
    }

    const setEnabledHandler = () => {
        if(!error) {
            setDisabled(false)
        }
        setFocused(true)
    }

    return (
        <div className={'input-wrapper'}>
            <div className={'input-line'}>
                <label htmlFor="1">Max Value:</label>
                <input
                    id={'1'}
                    className={(tempMaxValue === tempStartValue) || (tempMaxValue <= 0) && error ? "input-error" : "input"}
                    defaultValue = {displayMaxValue}
                    type="number"
                    onChange={setCountMaxValueHandler}
                    onFocus={setEnabledHandler}
                />

            </div>
            <div className={'input-line'}>
                <label htmlFor="2">Start Value:</label>
                <input
                    id={'2'}
                    className={error ? 'input-error' : 'input'}
                    defaultValue={displayStartValue}
                    type="number"
                    onChange={setCountStartValueHandler}
                    onFocus={setEnabledHandler}
                />
            </div>
        </div>
    );
};