export type ButtonPropsType = {
    title: string
    onClick: () => void
    disabled?: boolean
}

const Button = ({title, onClick, disabled}: ButtonPropsType) => {
    return (
        <div>
            <button className={'button'} onClick={onClick} disabled={disabled}>{title}</button>
        </div>
    );
};

export default Button;