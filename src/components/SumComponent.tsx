interface SumComponentProps {
    n: number;
}
const SumComponent = ({ n }: SumComponentProps) => {
    function sum(n: number): string | number {
        if (!Number.isInteger(n) || n <= 0)
            return "Input must be a Whole number"
        else
            return (n * (n + 1)) / 2
    }
    return (
        <div>
            sum: {sum(n)}
        </div>
    )
}

export default SumComponent
