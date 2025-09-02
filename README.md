# 🧱 CodingBat Logic-2 Practice Application

A modern, interactive web application for practicing CodingBat's Logic-2 boolean logic problems. This frontend-only project provides an engaging way to learn and practice programming logic without needing to set up a development environment.

## 🚀 Features

- **Interactive Problem Solving**: Two Logic-2 problems with real-time testing
- **Multi-Language Support**: Write solutions in JavaScript, Python, or Java
- **Live Testing**: Test your solutions with custom inputs and see expected results
- **Comprehensive Test Cases**: Multiple test cases to verify your solutions
- **Modern UI/UX**: Beautiful, responsive design with smooth animations
- **Educational Hints**: Helpful tips and strategies for each problem
- **No Backend Required**: Pure frontend application that runs in any browser

## 📋 Problems Included

### 1. makeBricks
**Problem**: We want to make a row of bricks that is `goal` inches long. We have a number of small bricks (1 inch each) and big bricks (5 inches each). Return true if it is possible to make the goal by choosing from the given bricks.

**Examples**:
- `makeBricks(3, 1, 8)` → `true`
- `makeBricks(3, 1, 9)` → `false`
- `makeBricks(3, 2, 10)` → `true`

**Key Concepts**: Boolean logic, mathematical reasoning, optimization

### 2. loneSum
**Problem**: Given 3 int values, a b c, return their sum. However, if one of the values is the same as another of the values, it does not count towards the sum.

**Examples**:
- `loneSum(1, 2, 3)` → `6`
- `loneSum(3, 2, 3)` → `2`
- `loneSum(3, 3, 3)` → `0`

**Key Concepts**: Conditional logic, comparison operators, boolean expressions

## 🛠️ How to Use

1. **Open the Application**: Simply open `index.html` in any modern web browser
2. **Choose a Problem**: Navigate between the two problems using the cards
3. **Select Language**: Choose your preferred programming language from the dropdown
4. **Write Your Solution**: Use the code editor to write your solution
5. **Test Your Code**: Use the interactive inputs to test with custom values
6. **View Results**: See expected outputs and comprehensive test cases
7. **Get Hints**: Check the tips section for helpful strategies

## 🎯 Learning Objectives

This application helps you practice:
- **Boolean Logic**: Understanding true/false conditions
- **Conditional Statements**: If-else logic and branching
- **Logical Operators**: AND (&&), OR (||), NOT (!)
- **Problem Solving**: Breaking down complex problems into logical steps
- **Algorithm Design**: Creating efficient solutions
- **Testing**: Verifying solutions with multiple test cases

## 🎨 Design Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Modern UI**: Clean, professional interface with smooth animations
- **Accessibility**: High contrast, readable fonts, and intuitive navigation
- **Interactive Elements**: Hover effects, focus states, and smooth transitions
- **Code Highlighting**: Syntax-friendly code editor with language-specific templates

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software or installations required

### Quick Start
1. Clone or download this repository
2. Open `index.html` in your browser
3. Start practicing immediately!

### File Structure
```
coding-questions/
├── index.html          # Main application file
├── styles.css          # Styling and responsive design
├── script.js           # Interactive functionality and logic
└── README.md           # This documentation file
```

## 💡 Tips for Success

### For makeBricks:
- Think about the maximum length you can achieve with big bricks first
- Use the modulo operator (%) to find the remainder
- Check if the remaining length can be covered by small bricks

### For loneSum:
- Compare each value with the other two values
- Use logical operators (&&, ||) to check for duplicates
- Only add values that appear exactly once

## 🔧 Customization

You can easily extend this application by:
- Adding more Logic-2 problems
- Implementing additional programming languages
- Creating more complex test cases
- Adding a scoring system
- Including solution explanations

## 🌟 Why This Approach?

This frontend-only design provides several advantages:
- **Instant Access**: No setup or installation required
- **Cross-Platform**: Works on any device with a web browser
- **Educational**: Visual feedback and immediate results
- **Portable**: Can be shared easily and run anywhere
- **Maintainable**: Simple file structure, easy to modify

## 📚 Additional Resources

- [CodingBat Logic-2 Problems](https://codingbat.com/java/Logic-2)
- [Boolean Logic Tutorial](https://codingbat.com/doc/java-if-boolean-logic.html)
- [Java Programming Examples](https://codingbat.com/doc/java-example-solution-code.html)

## 🤝 Contributing

Feel free to:
- Report bugs or issues
- Suggest new problems to add
- Improve the UI/UX design
- Add more language support
- Enhance the testing functionality

## 📄 License

This project is open source and available under the MIT License.

---

**Happy Coding!** 🎉 Practice these problems regularly to improve your boolean logic and problem-solving skills.
