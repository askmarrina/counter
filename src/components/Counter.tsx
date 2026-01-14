import Button from "./Button.tsx";

type CounterPropsType = {
    count: number
    startValue: number
    maxValue: number
    increment: () => void
    reset: () => void
    error: boolean
    focus: boolean
}

export const Counter = ({count, startValue, maxValue, increment, reset, error, focus}: CounterPropsType) => {
    return (
        <div className={'whole-counter'}>
            <div className={'numbers'}>
                {error && <p style={{color: 'red'}}>Incorrect value</p>}
                {focus && !error && <p style={{color: 'white'}}>Enter values and press 'Set'</p>}
                {!error && !focus && <h1 style={count === maxValue ? {color: 'red'} : {color: 'white'}}>{count}</h1>}
            </div>
            <div className={'button-wrapper'}>
                <Button title={'inc'} onClick={increment} disabled={count === maxValue || focus}/>
                <Button title={'reset'} onClick={reset} disabled={count === startValue || focus}/>
            </div>
        </div>

    );
};

