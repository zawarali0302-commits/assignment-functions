interface IsUppercaseComponentProps {
    letter: string;
}
const IsUppercaseComponent = ({ letter }: IsUppercaseComponentProps) => {
    function isUppercase(letter: string): string {
        if (letter.length !== 1)
            return "input must be a single character"
        if (letter == letter.toUpperCase())
            return "letter is uppercase"
        else
            return "letter is not uppercase"

    }
    return (
        <div>
            {isUppercase(letter)}
        </div>
    )
}

export default IsUppercaseComponent
