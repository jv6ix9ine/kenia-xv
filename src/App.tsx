import { Box } from '@chakra-ui/react';
import './App.css';
import Hero from './sections/Hero';
import AudioPlayer from './components/custom/AudioPlayer';
import XV from './sections/XV';
import Parents from './sections/Parents';
import Where from './sections/Where';
import DressCode from './sections/DressCode';
import GridImages from './sections/GridImages';
import RSVP from './sections/AssistanceForm';

function App() {
    return (
        <Box
            position={'relative'}
            bgColor={'#941928'}
        >
            <AudioPlayer />
            <Hero />
            <XV />
            <Parents />
            <Where />
            <DressCode />
            <GridImages />
            {/* <Box width={'full'}
            height={'200dvh'}>
                            <iframe src="http://localhost:5174/e/Z4bjcBqNCS00NctPojVqng"
                width={'100%'}
                height={'100%'}
            >
            </iframe>
            </Box> */}
            <RSVP></RSVP>
        </Box>
    );
}

export default App;
