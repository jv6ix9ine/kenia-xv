import { Box, HStack, IconButton } from '@chakra-ui/react';
import { LuPlay } from 'react-icons/lu';
import { useAudioPlayer } from './AudioContext';

export default function AudioPlayer() {
    const {toggle} = useAudioPlayer()
    return (
        <Box
            position={'absolute'}
            top={0}
            left={0}
            padding={4}
            zIndex={10}
        >
            <HStack
                width={'full'}
                // bgColor={'whiteAlpha.300'}
                // blur={'sm'}
            >
                <IconButton   rounded={'full'} onClick={toggle} >
                    <LuPlay />
                </IconButton>
            </HStack>
        </Box>
    );
}
