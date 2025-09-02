// Language templates for each problem
const languageTemplates = {
    javascript: {
        loneSum: `function loneSum(a, b, c) {
    // Your solution here
    // Return the sum of values that appear only once
}`,
        makeBricks: `function makeBricks(small, big, goal) {
    // Your solution here
    // Return true if it's possible to make the goal length
    // Return false otherwise
}`
    }
};

// Test cases for each problem
const testCases = {
    loneSum: [
        { a: 1, b: 2, c: 3, expected: 6 },
        { a: 3, b: 2, c: 3, expected: 2 },
        { a: 3, b: 3, c: 3, expected: 0 },
        { a: 5, b: 5, c: 7, expected: 7 },
        { a: 9, b: 2, c: 2, expected: 9 }
    ],
    makeBricks: [
        { small: 3, big: 1, goal: 8, expected: true },
        { small: 3, big: 1, goal: 9, expected: false },
        { small: 3, big: 2, goal: 10, expected: true },
        { small: 1, big: 4, goal: 12, expected: false },
        { small: 7, big: 1, goal: 11, expected: true }
    ]
};

// Reference solutions for validation
const referenceSolutions = {
    loneSum: (a, b, c) => {
        if (a === b && b === c) return 0;
        if (a === b) return c;
        if (a === c) return b;
        if (b === c) return a;
        return a + b + c;
    },
    makeBricks: (small, big, goal) => {
        const maxBigBricks = Math.min(big, Math.floor(goal / 5));
        const remainingLength = goal - (maxBigBricks * 5);
        return remainingLength <= small;
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Add starter code
    document.getElementById('code1').value = languageTemplates.javascript.loneSum;
    document.getElementById('code2').value = languageTemplates.javascript.makeBricks;
    
    // Add tab functionality to textareas
    setupTabFunctionality();
});

// Setup tab functionality for textareas
function setupTabFunctionality() {
    const textareas = document.querySelectorAll('.code-editor textarea');
    
    textareas.forEach(textarea => {
        textarea.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                e.preventDefault();
                
                const start = this.selectionStart;
                const end = this.selectionEnd;
                
                // Insert tab character
                this.value = this.value.substring(0, start) + '    ' + this.value.substring(end);
                
                // Move cursor to position after tab
                this.selectionStart = this.selectionEnd = start + 4;
            }
        });
    });
}

// Test loneSum solution
function testLoneSum() {
    const resultDiv = document.getElementById('result1');
    const userCode = document.getElementById('code1').value;
    
    if (userCode.includes(userCode.trim() === '')) {
        showResult(resultDiv, 'Please write your solution first!', 'error');
        return;
    }
    
    try {
        let allTestsPassed = true;
        let testResults = '<div class="test-results">';
        testResults += '<h5>Test Results:</h5>';
        
        // Create a function from user code
        let userFunction;
        try {
            // Extract the function body and create a callable function
            const functionBody = userCode.replace(/function\s+\w+\s*\([^)]*\)\s*\{/, '').replace(/\}$/, '').trim();
            userFunction = new Function('a', 'b', 'c', functionBody);
        } catch (parseError) {
            showResult(resultDiv, 'Syntax Error: Your JavaScript code has invalid syntax.', 'error');
            return;
        }
        
        testCases.loneSum.forEach((testCase, index) => {
            const expected = referenceSolutions.loneSum(testCase.a, testCase.b, testCase.c);
            let actual, passed;
            
            try {
                actual = userFunction(testCase.a, testCase.b, testCase.c);
                passed = actual === expected;
            } catch (execError) {
                actual = 'ERROR';
                passed = false;
            }
            
            const status = passed ? '✅' : '❌';
            const resultClass = passed ? 'pass' : 'fail';
            
            testResults += `<div class="test-case ${resultClass}">
                ${status} loneSum(${testCase.a}, ${testCase.b}, ${testCase.c}) → Expected: ${expected}, Got: ${actual}
            </div>`;
            
            if (!passed) allTestsPassed = false;
        });
        
        testResults += '</div>';
        
        const resultMessage = allTestsPassed ? 
            '🎉 All tests passed! Your solution is correct!' : 
            '❌ Some tests failed. Check your logic!';
        showResult(resultDiv, resultMessage, allTestsPassed ? 'success' : 'error');
        
        resultDiv.innerHTML += testResults;
        
    } catch (error) {
        showResult(resultDiv, 'Error testing solution: ' + error.message, 'error');
    }
}

// Test makeBricks solution
function testMakeBricks() {
    const resultDiv = document.getElementById('result2');
    const userCode = document.getElementById('code2').value;
    
    if (userCode.trim() === '') {
        showResult(resultDiv, 'Please write your solution first!', 'error');
        return;
    }
    
    try {
        let allTestsPassed = true;
        let testResults = '<div class="test-results">';
        testResults += '<h5>Test Results:</h5>';
        
        // Create a function from user code
        let userFunction;
        try {
            // Extract the function body and create a callable function
            const functionBody = userCode.replace(/function\s+\w+\s*\([^)]*\)\s*\{/, '').replace(/\}$/, '').trim();
            userFunction = new Function('small', 'big', 'goal', functionBody);
        } catch (parseError) {
            showResult(resultDiv, 'Syntax Error: Your JavaScript code has invalid syntax.', 'error');
            return;
        }
        
        testCases.makeBricks.forEach((testCase, index) => {
            const expected = referenceSolutions.makeBricks(testCase.small, testCase.big, testCase.goal);
            let actual, passed;
            
            try {
                actual = userFunction(testCase.small, testCase.big, testCase.goal);
                passed = actual === expected;
            } catch (execError) {
                actual = 'ERROR';
                passed = false;
            }
            
            const status = passed ? '✅' : '❌';
            const resultClass = passed ? 'pass' : 'fail';
            
            testResults += `<div class="test-case ${resultClass}">
                ${status} makeBricks(${testCase.small}, ${testCase.big}, ${testCase.goal}) → Expected: ${expected}, Got: ${actual}
            </div>`;
            
            if (!passed) allTestsPassed = false;
        });
        
        testResults += '</div>';
        
        const resultMessage = allTestsPassed ? 
            '🎉 All tests passed! Your solution is correct!' : 
            '❌ Some tests failed. Check your logic!';
        showResult(resultDiv, resultMessage, allTestsPassed ? 'success' : 'error');
        
        resultDiv.innerHTML += testResults;
        
    } catch (error) {
        showResult(resultDiv, 'Error testing solution: ' + error.message, 'error');
    }
}

// Show result with appropriate styling
function showResult(resultDiv, message, type) {
    resultDiv.innerHTML = `<div class="result ${type}">${message}</div>`;
}

// Add some interactive features for better UX
document.addEventListener('DOMContentLoaded', function() {
    // Add helpful tooltips
    const codeTextareas = document.querySelectorAll('.code-editor textarea');
    codeTextareas.forEach(textarea => {
        textarea.addEventListener('focus', function() {
            this.style.borderColor = '#667eea';
        });
        
        textarea.addEventListener('blur', function() {
            this.style.borderColor = '#e2e8f0';
        });
    });
});

// Educational content
function showHint(problemName) {
    const hints = {
        loneSum: [
            "Compare each value with the other two values",
            "Use logical operators (&&, ||) to check for duplicates",
            "Only add values that appear exactly once"
        ],
        makeBricks: [
            "Think about the maximum length you can achieve with big bricks first",
            "Use the modulo operator (%) to find the remainder after using big bricks",
            "Check if the remaining length can be covered by small bricks"
        ]
    };
    
    return hints[problemName] || [];
}
