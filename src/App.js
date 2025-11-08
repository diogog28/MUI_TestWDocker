import logo from './logo.svg';
import './App.css';
import { Button, Container, Typography } from '@mui/material';


function App() {
  return (
    <Container style={{ marginTop: '50px', textAlign: 'center' }}>
      <Typography variant="h4" gutterBottom>
        React + MUI no Docker!
      </Typography>
      <Button variant="contained" color="primary">
        Botão MUI Funcionou!
      </Button>
    </Container>
  );
}

export default App;
