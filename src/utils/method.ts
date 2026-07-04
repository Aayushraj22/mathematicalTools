
/**
 * 
 * @param op {string}
 * @returns precedence order {number}
 */
function operatorPrecedence(op: string): number {
    switch (op) {
        case '+':   
            return 1;
        case '-':
            return 1;
        case '*': 
            return 2;
        case '/':
            return 2;
        case '^': 
            return 3;
        default:
            return 0;
    }
}

/**
 * 
 * @param infixExp {string}
 * @returns token list
 */
function tokenizeInfixExp(infixExp: string): string[] {
    const len = infixExp.length;

    const tokens: string[] = [];

    const operators = ['+', '-', '*', '/'];
    let operand = '';

    for (let i = 0; i < len; i++) {
        const ch = infixExp[i];

        if (!operators.includes(ch)) {
            operand += ch;
            continue;
        } 

        if (operand) {
            tokens.push(operand);
            operand = '';
        }

        tokens.push(ch);
    }

    if (operand) {
        tokens.push(operand);
    }

    return tokens;
}


/**
 * 
 * @param infixExp {string}
 * @returns postfix exp tokens {string[]}
 */
function infixToPostfix(infixExp: string): string[] {
    const tokens: string[] = tokenizeInfixExp(infixExp);
    const len = tokens.length; 

    const operators = ['+', '-', '*', '/'];
    const result: string[] = [];
    const stack: string[] = [];

    for (let i = 0; i < len; i++) {
        const token = tokens[i];

        // IT IS AN OPERAND
        if (!operators.includes(token)) {
            result.push(token);
            continue;
        }

        // IT IS AN OPERATOR
        while (stack.length > 0 && operatorPrecedence(stack[stack.length - 1]) >= operatorPrecedence(token)) {
            result.push(stack.pop()!);
        }

        if (token == ')') {
            while (stack.length > 0 && stack[stack.length - 1] !== '(') {
                result.push(stack.pop()!);
            }

            stack.pop(); // pop the '(' from the stack
        }

        stack.push(token);
    }

    while (stack.length > 0) {
        result.push(stack.pop()!);
    }

    return result;
}

export {infixToPostfix, tokenizeInfixExp, operatorPrecedence};