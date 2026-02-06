import style from './Button.module.scss'

interface ButtonProps {
    text: string
    onClick: () => void
}

export const Button = ({ text, onClick }: ButtonProps) => {
    return (
        <button className={style.button} onClick={onClick}>{text}</button>
    )
}