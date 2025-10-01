interface MaxNumComponentProps {
    a: number;
    b: number;
    c: number;
}
const MaxNumComponent = ({ a, b, c }: MaxNumComponentProps) => {
    function maxOf(a: number, b: number, c: number): number {
        // if(a>b && a> c)
        //     return a
        // if(b>a && b>c)
        //     return b
        // if(c>a && c>b)
        //     return c
        // else
        return Math.max(a, b, c)
    }
    return (
        <div> Maximum number is: {maxOf(a, b, c)} </div>
    )
}

export default MaxNumComponent
