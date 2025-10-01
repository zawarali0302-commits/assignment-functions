
import './App.css'
import AverageComponent from './components/AverageComponent'
import GradeComponent from './components/GradeComponent'
import IsAlphabatComponent from './components/IsAlphabatComponent'
import IsCharComponent from './components/IsCharComponent'
import IsNegativeComponent from './components/IsNegativeComponent'
import IsUppercaseComponent from './components/IsUppercaseComponent'
import IsVowelComponent from './components/IsVowelComponent'
import MaxNumComponent from './components/MaxNumComponent'
import MultipleComponent from './components/MultipleComponent'
import SumComponent from './components/SumComponent'

function App() {

  return (
    <>
      <MaxNumComponent a={1} b={10} c={3} />
      <MultipleComponent n={63} />
      <GradeComponent marks={50} />
      <IsUppercaseComponent letter={"B"} />
      <AverageComponent a={1} b={2} c={3} />
      <IsNegativeComponent n={-4} />
      <SumComponent n={5} />
      <IsCharComponent character={"6"} />
      <IsVowelComponent character={"a"} />
      <IsAlphabatComponent character={"b"} />
    </>
  )
}

export default App
