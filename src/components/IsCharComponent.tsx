interface IsCharComponentProps {
  character: string;
}
const IsCharComponent = ({ character }: IsCharComponentProps) => {
  function isCharacter(character: string): string {
    //spread operator
    if ([...character].length == 1)
      return "It is a character"
    else
      return "Not a character"
  }
  return (
    <div>
      result: {isCharacter(character)}
    </div>
  )
}

export default IsCharComponent
