import Input from './components/Input';
import Button from './components/Button';
import {Container, Content, Row, Column} from "./styles";
import { useState } from 'react';

const App = () => {
  const[currentNumber, setCurrentNumber] = useState('0');
  const [firstNumber, setFirstNumber] = useState('0');
  const [operation, setOperation] = useState('');

  const handleAddNumber = (number) => {
    setCurrentNumber(prev => `${prev === '0' ? '' : prev}${number}`)
  }

  const handleSumNumbers = () => {
    if(firstNumber === '0') {
      setFirstNumber(currentNumber);
      setCurrentNumber('0');
      setOperation('+');
    } else {
      // REGRA DE OURO: Use a 'operation' que já estava guardada para calcular
      let result;
      if (operation === '+') {
          result = Number(firstNumber) + Number(currentNumber);
      } else if (operation === '-') {
          result = Number(firstNumber) - Number(currentNumber);
      } else {
          result = Number(currentNumber);
      }

      setFirstNumber(String(result));
      setCurrentNumber('0');
      setOperation('+'); // Agora sim, define que a PRÓXIMA será soma
    }
  }

  const handleMinusNumbers = () => {
    if(firstNumber === '0') {
      setFirstNumber(currentNumber);
      setCurrentNumber('0');
      setOperation('-');
    } else {
      // Resolve o que estava pendente antes
      let result;
      if (operation === '+') {
          result = Number(firstNumber) + Number(currentNumber);
      } else if (operation === '-') {
          result = Number(firstNumber) - Number(currentNumber);
      } else {
          result = Number(currentNumber);
      }

      setFirstNumber(String(result));
      setCurrentNumber('0');
      setOperation('-'); // Agora sim, define que a PRÓXIMA será subtração
    }
  }

  const handleEquals = () => {
    if(operation !== '' && firstNumber !== '0') {
      let result = 0;
      switch (operation) {
        case '+':
          result = Number(firstNumber) + Number(currentNumber);
          // handleSumNumbers();
          break;
        case '-':
          result = Number(firstNumber) - Number(currentNumber);
          // handleMinusNumbers();
          break;
        default:
          break;
      }
      setCurrentNumber(String(result));
      setFirstNumber('0');
      setOperation('');
    }
  }

  const handleOnClear = () => {
    setCurrentNumber('0');
    setFirstNumber('0');
    setOperation('');
  }

  return (
    <Container>
      <Content>
        <Input value={currentNumber} />
        <Row>
          <Button label="<-"/>
          <Button label="C" onClick={handleOnClear}/>
          <Button label="/"/>
          <Button label="x"/>
        </Row>
        <Row>
          <Button label="7" onClick={() => handleAddNumber('7')}/>
          <Button label="8" onClick={() => handleAddNumber('8')}/>
          <Button label="9" onClick={() => handleAddNumber('9')}/>
          <Button label="-" onClick={handleMinusNumbers}/>
        </Row>
        <Row>
          <Button label="4" onClick={() => handleAddNumber('4')}/>
          <Button label="5" onClick={() => handleAddNumber('5')}/>
          <Button label="6" onClick={() => handleAddNumber('6')}/>
          <Button label="+" onClick={handleSumNumbers}/>
        </Row>
        <Row>
          <Button label="1" onClick={() => handleAddNumber('1')}/>
          <Button label="2" onClick={() => handleAddNumber('2')}/>
          <Button label="3" onClick={() => handleAddNumber('3')}/>
          <Button label="=" onClick={handleEquals}/>
        </Row>
      </Content>
    </Container>
  );
}

export default App
