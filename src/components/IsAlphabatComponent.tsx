interface IsAlphabatComponentProps {
    character: string;
}
const IsAlphabatComponent = ({ character }: IsAlphabatComponentProps) => {
    function isAlphabat(character: string): string {
        if (/^[a-zA-Z]$/.test(character) && character.length === 1)
            return "it is an alphabat"
        else
            return "not an alphabat"
    }
    return (
        <div>
            result: {isAlphabat(character)}
        </div>
    )
}

export default IsAlphabatComponent
