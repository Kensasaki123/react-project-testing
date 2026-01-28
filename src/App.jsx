
import './App.css'
import { motion } from "motion/react"



function App() {

  return (

    <>
    <div className='modal'>
        <div className='modal-left'>
         
            <motion.div  style={box1}
            whileHover={{ scale: 3.1 }}
            > 
            <div>Hello</div>
            </motion.div >
          
        
        </div>
        <div className='modal-right'>
          right
        </div>
        
    </div>

    <div className='real_ui'>
      s
    </div>

    
    </>
  )
}

/* Style */
const box1 = {
    width: 100,
    height: 100,
    backgroundColor: "#9911ff",
    border: none,
    borderRadius: 5,
}

export default App
