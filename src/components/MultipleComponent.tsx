interface MultipleComponentProps {
    n: number;
}
const MultipleComponent = ({ n }: MultipleComponentProps) => {
    function IsMultiple(n: number): string {
        if (n % 7 == 0)
            return "multiple of 7"
        else
            return "not multiple of 7"
    }
    return (
        <div>
            {IsMultiple(n)}
        </div>
    )
}

export default MultipleComponent
