interface IsNegativeComponentProps {
  n: number;
}
const IsNegativeComponent = ({ n }: IsNegativeComponentProps) => {
  function isNegative(n: number): string {
    if (n < 0)
      return "Number is negative"
    else
      return "Number is not negative"
  }
  return (
    <div>
      result : {isNegative(n)}
    </div>
  )
}

export default IsNegativeComponent
