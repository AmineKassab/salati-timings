import './App.css';
import MainContent from './MainContent';
import Container from '@mui/material/Container';


function App() {
  

  return (
    <>
      <div style={{marginTop:"50px",dispaly:"flex",justifyContent:"center",width:"100vw"}}>
        <Container  maxWidth="lg">
          <MainContent />
        </Container>
        
      </div>
    </>
  )
}

export default App
