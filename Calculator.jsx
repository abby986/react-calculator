import React, { useState } from 'react';

/**
 * A simple calculator component built with React hooks.
 * Supports basic arithmetic operations: add, subtract, multiply, divide.
 */
function Calculator() {
  // Current value shown on display
  const [display, setDisplay] = useState('0');
  // First operand stored for calculation
  const [previousValue, setPreviousValue] = useState(null);
  // Current operation pending (+, -, *, /)
  const [operation, setOperation] = useState(null);
  // Flag to know if we should replace display on next number input
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  // Handle number button clicks (0-9)
  const handleNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  // Handle decimal point
  const handleDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  // Handle operation buttons (+, -, *, /)
  const handleOperation = (op) => {
    const currentValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operation) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setOperation(op);
    setWaitingForOperand(true);
  };

  // Perform the calculation
  const calculate = (prev, current, op) => {
    switch (op) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '*':
        return prev * current;
      case '/':
        return current !== 0 ? prev / current : 'Error';
      default:
        return current;
    }
  };

  // Handle equals button
  const handleEquals = () => {
    if (operation === null || previousValue === null) return;

    const currentValue = parseFloat(display);
    const result = calculate(previousValue, currentValue, operation);

    setDisplay(String(result));
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(true);
  };

  // Clear all state
  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  // Toggle positive/negative
  const handleToggleSign = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  // Calculate percentage
  const handlePercent = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  // Retro 70s/80s Calculator Styles
  const styles = {
    calculator: {
      width: '340px',
      margin: '50px auto',
      background: 'linear-gradient(145deg, #d4a574 0%, #c4956a 50%, #a67c52 100%)',
      borderRadius: '12px',
      padding: '25px 20px 20px 20px',
      boxShadow: `
        0 20px 60px rgba(0,0,0,0.5),
        inset 0 2px 0 rgba(255,255,255,0.3),
        inset 0 -2px 0 rgba(0,0,0,0.2)
      `,
      border: '3px solid #8b6914',
      position: 'relative',
    },
    brandLabel: {
      position: 'absolute',
      top: '8px',
      left: '20px',
      color: '#5c4a2a',
      fontSize: '10px',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 'bold',
      letterSpacing: '2px',
      textTransform: 'uppercase',
    },
    solarPanel: {
      width: '80px',
      height: '20px',
      background: 'linear-gradient(90deg, #1a1a2e 0%, #16213e 50%, #1a1a2e 100%)',
      borderRadius: '3px',
      position: 'absolute',
      top: '8px',
      right: '20px',
      boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.5)',
      display: 'flex',
      overflow: 'hidden',
    },
    solarCell: {
      flex: 1,
      borderRight: '1px solid #0f0f1a',
      background: 'linear-gradient(180deg, #2d2d5a 0%, #1a1a3e 100%)',
    },
    displayContainer: {
      background: 'linear-gradient(180deg, #7a8b6e 0%, #8fa07e 20%, #9ab38a 80%, #8fa07e 100%)',
      borderRadius: '8px',
      padding: '15px',
      marginTop: '20px',
      marginBottom: '15px',
      boxShadow: `
        inset 0 3px 8px rgba(0,0,0,0.4),
        inset 0 -1px 0 rgba(255,255,255,0.2)
      `,
      border: '2px solid #5a6b4e',
    },
    display: {
      backgroundColor: '#c5d9a4',
      color: '#2a3a1a',
      fontSize: '42px',
      textAlign: 'right',
      padding: '12px 15px',
      borderRadius: '4px',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      fontFamily: '"Courier New", monospace',
      fontWeight: 'bold',
      letterSpacing: '3px',
      boxShadow: `
        inset 2px 2px 4px rgba(0,0,0,0.15),
        inset -1px -1px 2px rgba(255,255,255,0.5)
      `,
      textShadow: '1px 1px 0 rgba(255,255,255,0.3)',
    },
    buttonGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '8px',
      padding: '5px',
    },
    button: {
      padding: '0',
      fontSize: '20px',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      width: '68px',
      height: '50px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 'bold',
      transition: 'transform 0.1s, box-shadow 0.1s',
      textShadow: '0 1px 0 rgba(255,255,255,0.3)',
    },
    numberButton: {
      background: 'linear-gradient(180deg, #f5f5dc 0%, #e8e8c8 50%, #d4d4b0 100%)',
      color: '#3a3a2a',
      boxShadow: `
        0 4px 0 #a0a080,
        0 6px 8px rgba(0,0,0,0.3),
        inset 0 1px 0 rgba(255,255,255,0.8)
      `,
    },
    operationButton: {
      background: 'linear-gradient(180deg, #e07020 0%, #d06010 50%, #b85000 100%)',
      color: '#fff',
      boxShadow: `
        0 4px 0 #8b4000,
        0 6px 8px rgba(0,0,0,0.3),
        inset 0 1px 0 rgba(255,255,255,0.3)
      `,
      textShadow: '0 1px 2px rgba(0,0,0,0.3)',
    },
    functionButton: {
      background: 'linear-gradient(180deg, #c75050 0%, #b04040 50%, #963030 100%)',
      color: '#fff',
      boxShadow: `
        0 4px 0 #6b2020,
        0 6px 8px rgba(0,0,0,0.3),
        inset 0 1px 0 rgba(255,255,255,0.3)
      `,
      textShadow: '0 1px 2px rgba(0,0,0,0.3)',
    },
    zeroButton: {
      gridColumn: 'span 2',
      width: '100%',
      borderRadius: '8px',
      justifyContent: 'center',
    },
    equalsButton: {
      background: 'linear-gradient(180deg, #4a9050 0%, #3a8040 50%, #2a6030 100%)',
      color: '#fff',
      boxShadow: `
        0 4px 0 #1a4020,
        0 6px 8px rgba(0,0,0,0.3),
        inset 0 1px 0 rgba(255,255,255,0.3)
      `,
      textShadow: '0 1px 2px rgba(0,0,0,0.3)',
    },
  };

  const Button = ({ onClick, style, children }) => {
    const handleMouseDown = (e) => {
      e.target.style.transform = 'translateY(3px)';
      e.target.style.boxShadow = `
        0 1px 0 ${style.boxShadow?.includes('#8b4000') ? '#8b4000' :
                   style.boxShadow?.includes('#6b2020') ? '#6b2020' :
                   style.boxShadow?.includes('#1a4020') ? '#1a4020' : '#a0a080'},
        0 2px 4px rgba(0,0,0,0.2),
        inset 0 1px 0 rgba(255,255,255,0.3)
      `;
    };
    const handleMouseUp = (e) => {
      e.target.style.transform = 'translateY(0)';
      e.target.style.boxShadow = style.boxShadow;
    };
    return (
      <button
        onClick={onClick}
        style={{ ...styles.button, ...style }}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {children}
      </button>
    );
  };

  return (
    <div style={styles.calculator}>
      {/* Retro brand label */}
      <div style={styles.brandLabel}>Retro-Calc</div>

      {/* Decorative solar panel */}
      <div style={styles.solarPanel}>
        <div style={styles.solarCell}></div>
        <div style={styles.solarCell}></div>
        <div style={styles.solarCell}></div>
        <div style={styles.solarCell}></div>
        <div style={{ ...styles.solarCell, borderRight: 'none' }}></div>
      </div>

      {/* LCD Display with green tint */}
      <div style={styles.displayContainer}>
        <div style={styles.display}>
          {display.length > 9 ? parseFloat(display).toExponential(4) : display}
        </div>
      </div>

      <div style={styles.buttonGrid}>
        {/* Row 1 - Function buttons */}
        <Button onClick={handleClear} style={styles.functionButton}>
          AC
        </Button>
        <Button onClick={handleToggleSign} style={styles.functionButton}>
          ±
        </Button>
        <Button onClick={handlePercent} style={styles.functionButton}>
          %
        </Button>
        <Button onClick={() => handleOperation('/')} style={styles.operationButton}>
          ÷
        </Button>

        {/* Row 2 */}
        <Button onClick={() => handleNumber('7')} style={styles.numberButton}>
          7
        </Button>
        <Button onClick={() => handleNumber('8')} style={styles.numberButton}>
          8
        </Button>
        <Button onClick={() => handleNumber('9')} style={styles.numberButton}>
          9
        </Button>
        <Button onClick={() => handleOperation('*')} style={styles.operationButton}>
          ×
        </Button>

        {/* Row 3 */}
        <Button onClick={() => handleNumber('4')} style={styles.numberButton}>
          4
        </Button>
        <Button onClick={() => handleNumber('5')} style={styles.numberButton}>
          5
        </Button>
        <Button onClick={() => handleNumber('6')} style={styles.numberButton}>
          6
        </Button>
        <Button onClick={() => handleOperation('-')} style={styles.operationButton}>
          −
        </Button>

        {/* Row 4 */}
        <Button onClick={() => handleNumber('1')} style={styles.numberButton}>
          1
        </Button>
        <Button onClick={() => handleNumber('2')} style={styles.numberButton}>
          2
        </Button>
        <Button onClick={() => handleNumber('3')} style={styles.numberButton}>
          3
        </Button>
        <Button onClick={() => handleOperation('+')} style={styles.operationButton}>
          +
        </Button>

        {/* Row 5 */}
        <Button
          onClick={() => handleNumber('0')}
          style={{ ...styles.numberButton, ...styles.zeroButton }}
        >
          0
        </Button>
        <Button onClick={handleDecimal} style={styles.numberButton}>
          .
        </Button>
        <Button onClick={handleEquals} style={styles.equalsButton}>
          =
        </Button>
      </div>
    </div>
  );
}

export default Calculator;
