interface AverageComponentProps {
    a: number;
    b: number;
    c: number;
}
const AverageComponent = ({ a, b, c }: AverageComponentProps) => {
    function average(a: number, b: number, c: number): number {
        return (a + b + c) / 3
    }
    return (
        <div>
            average: {average(a, b, c)}
        </div>
    )
}

export default AverageComponent
