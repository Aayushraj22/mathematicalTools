import { useState } from "react";
import PressButton from "./PressButton"
import Screen from "./Screen";
import { infixToPostfix } from "../utils/method";



function evaluateArithmeticOperation(
    firstOperand: number, 
    secondOperand: number, 
    operator: string
): number {
    switch (operator) {
        case '+':
            return firstOperand + secondOperand;
        case '-':
            return firstOperand - secondOperand;    
        case '*':
            return firstOperand * secondOperand;
        case '/':   
            return firstOperand / secondOperand;
        default:
            throw new Error(`Invalid operator: ${operator}`);
    }

}

function calculateExp(exp: string): string {
    const postfixExp = infixToPostfix(exp);

    // Evaluate the postfix expression
    const len = postfixExp.length;
    const stack: number[] = [];

    const operators = ['+', '-', '*', '/'];

    for (let i = 0; i < len; i++) {
        const token = postfixExp[i];
        
        if (!operators.includes(token)) {
            stack.push(parseFloat(token));
            continue;
        }

        const secondOperand = stack.pop()!;
        const firstOperand = stack.pop()!;

        const result = evaluateArithmeticOperation(firstOperand, secondOperand, token);
        stack.push(result);
    }

    return stack.pop()!.toString();
}

export default function Calculator() {
    const [data, setData] = useState<{
        expression: string,
        result: string
    }>({
        expression: '',
        result: ''
    })

    const buttonTextList = [
        '7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+', '+/-', '0', '.', '='
    ]

    const handleOnPressButton = (e: React.MouseEvent<HTMLDivElement>) => {
        const pressedVal = (e.target as HTMLElement).innerText;
        // console.log('pressedVal: ', pressedVal);

        const operators = ['+', '-', '*', '/'];

        if (['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.'].includes(pressedVal)) {
            const newResult = data.result + pressedVal;
            setData({
                ...data,
                result: newResult
            })
        }

        if (operators.includes(pressedVal)) {
            const newExpression = data.expression + data.result + pressedVal;
            setData({
                expression: newExpression,
                result: ''
            })
        }

        if (pressedVal == '=') {
            const newExpression = data.expression + data.result + pressedVal;
            const expVal = calculateExp(data.expression + data.result)

            setData({
                expression: newExpression,
                result: expVal
            })
        }
    }

    return (

        <div
            className='min-w-90 max-w-130 bg-gray-100 rounded-lg shadow-lg p-5 space-y-5'
        >

            <Screen
                data={data}
            />

            <div
                className={`grid grid-cols-4 auto-rows-20 gap-2 `}
                onClick={handleOnPressButton}
            >
                {
                    buttonTextList.map(
                        buttonText =>
                            <PressButton
                                key={buttonText}
                                text={buttonText}
                            />
                    )
                }
            </div>
        </div>
    )
}