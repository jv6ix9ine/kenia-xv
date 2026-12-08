import { Box } from '@chakra-ui/react'
import './App.css'
import Hero from './sections/Hero'
import AudioPlayer from './components/custom/AudioPlayer'
import XV from './sections/XV'
import Parents from './sections/Parents'
import Where from './sections/Where'
import DressCode from './sections/DressCode'
import CarouselXv from './sections/Carousel'

function App() {

    return (
        <Box position={'relative'} bgColor={'#941928'}>
            <AudioPlayer />
            <Hero />
            <XV />
            <Parents />
            <Where />
            <DressCode />
            <CarouselXv />
        </Box>
  )
}

export default App
