interface IsVowelComponentProps {
  character: string
}
const IsVowelComponent = ({ character }: IsVowelComponentProps) => {
  function isVowel(character: string): string {
    if ("aeiouAEIOU".includes(character) && character.length == 1)
      return "it is a vowel"
    else
      return "not a vowel"
  }
  return (
    <div>
      result: {isVowel(character)}
    </div>
  )
}

export default IsVowelComponent
