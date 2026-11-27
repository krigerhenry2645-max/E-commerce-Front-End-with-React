import {useState} from "react";

export function Bmi() {
    const [weight, setWeight] = useState(0) //react hook
    const [height, setHeight] = useState(0)
    const [result, setResult] = useState(0)
    const [category,setCategory] = useState('')
    const [isDanger, setIsDanger] = useState(false)


    function handleWeightChange(e) {
        setWeight(e.target.value)
    }
    function handleHeightChange(e) {
        setHeight(e.target.value)
    }

    function handleSubmit(e) {
        e.preventDefault()
        let bmi = weight / (height ** 2)
        setResult(bmi.toFixed(2))
        if (bmi<18.5){
            setCategory('Underweight')
            setIsDanger(true)

        }
        else if (bmi>18.5 && bmi<24.9) {
            setCategory('Normal')
            setIsDanger(false)
        }
        else if (bmi>25.5 && bmi<29.9){
            setCategory('Over Weight')
            setIsDanger(true)
        }
        else if (bmi>30.5 && bmi<34.9){
            setCategory('Obesity 1')
                setIsDanger(true)
        }
        else if (bmi>35.5 && bmi<39.9){
            setCategory('Obesity 2')
                setIsDanger(true)
        }
        else {
            setCategory('Obesity 3')
                setIsDanger(true)
        }
    }

    let color = isDanger ? 'text-danger' : 'text-success'

    let user = {name:"Henry Kriger",email:"krigerhenry@gmail.com"}
    let display = user ? <p>{user?.name}</p> : <p>Guest</p>


    return (<div>
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-sm-6 col-md-6 p-4 border">
                    <h2>BMI Calculator</h2>
                    {display}
                    <form onSubmit={handleSubmit}>
                        <input type="number" step="0.1" onChange={handleWeightChange} className="form-control mb-3" placeholder="Enter your Weight in Kg"/>
                        <input type="number" step="0.01" onChange={handleHeightChange} className="form-control mb-3" placeholder="Enter your height in Meters"/>
                        <button className="btn btn-danger w-100">Calculate</button>
                    </form>
                    <h3 className={`text-center ${color}`}>{result} {category}</h3>
                </div>
            </div>
        </div>
    </div>)
}