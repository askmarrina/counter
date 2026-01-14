
import './App.css'
import {Counter} from "./components/Counter.tsx";
import {Settings} from "./components/Settings.tsx";
import {useEffect, useState} from "react";

function App() {
    const [startValue, setStartValue] = useState<number>(0)
    const [maxValue, setMaxValue] = useState<number>(0)
    const [count, setCount] = useState<number>(0)
    const [error, setError] = useState<boolean>(false)
    const [focused, setFocused] = useState<boolean>(false)
    const [tempMaxValue, setTempMaxValue] = useState<number>(0);
    const [tempStartValue, setTempStartValue] = useState<number>(0);

    useEffect(() => {
        let countString = localStorage.getItem("countValue")
        let maxValueString = localStorage.getItem("maxValue")
        let startValueString = localStorage.getItem("startValue")
        if (countString) {
            setCount(JSON.parse(countString) as number)
        }
        if(maxValueString){
            setMaxValue(JSON.parse(maxValueString) as number)
            setTempMaxValue(JSON.parse(maxValueString) as number)
        }
        if (startValueString){
            setStartValue(JSON.parse(startValueString) as number)
            setTempStartValue(JSON.parse(startValueString) as number)
        }
    }, [])

    useEffect(() => {
        localStorage.setItem('countValue', JSON.stringify(count))
    }, [count])

    useEffect(() => {
        localStorage.setItem('maxValue', JSON.stringify(maxValue))
    }, [maxValue]);

    useEffect(() => {
        localStorage.setItem('startValue', JSON.stringify(startValue))
    }, [startValue]);

    const increment = () => {
        if(count < maxValue){
            setCount(count+1)
        }
    }

    const reset = () => {
        setCount(startValue)
    }

    const setValues = (start: number, max: number) => {
        setMaxValue(max)
        setStartValue(start)
        setCount(start)
    }

  return (
    <div className={'App'}>
        <Settings
            setValues={setValues}
            error={error}
            focus={focused}
            setError={setError}
            setFocused={setFocused}
            tempMaxValue={tempMaxValue}
            tempStartValue={tempStartValue}
            setTempMaxValue={setTempMaxValue}
            setTempStartValue={setTempStartValue}
        />
        <Counter
            count={count}
            startValue={startValue}
            maxValue={maxValue}
            increment={increment}
            reset={reset}
            error={error}
            focus={focused}
        />
    </div>
  )
}

export default App
