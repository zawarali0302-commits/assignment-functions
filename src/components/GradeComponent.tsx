interface GradeComponentProps {
    marks: number;
}
const GradeComponent = ({ marks }: GradeComponentProps) => {
    function grade(marks: number): string {
        if (marks > 75)
            return "G"
        if (marks < 75 && marks >= 50)
            return "S"
        if (marks < 50)
            return "F"
        else
            return ""
    }
    return (
        <div>
            grade: {grade(marks)}
        </div>
    )
}

export default GradeComponent
