import { Box, HStack, IconButton } from '@chakra-ui/react';
import { LuPlay, LuPause } from 'react-icons/lu';
import { useAudioPlayer } from './AudioContext';
import { motion } from 'motion/react';

const MotionButton = motion.create(IconButton);

export default function AudioPlayer() {
    const gold = '#D4AF62';
    // const champagne = '#E6C88F';
    const { toggle, isPlaying } = useAudioPlayer();

    return (
        <Box
            position={'fixed'}
            top={0}
            left={0}
            padding={4}
            zIndex={10}
        >
            <HStack width={'full'}>
                <MotionButton
                    rounded={'full'}
                    onClick={toggle}
                    color={gold}
                    size={'xl'}
                    bg='rgba(80, 8, 18, 0.35)'
                    backdropFilter='blur(3px)'
                    whileHover={{
                        scale: 1.08,
                        transition: {
                            duration: 0.5,
                            type: 'spring',
                            stiffness: 150,
                        },
                    }}
                    whileTap={{
                        scale: 0.9,
                        transition: {
                            duration: 0.2,
                            type: 'spring',
                            stiffness: 150,
                        },
                    }}
                >
                    {!isPlaying ? <LuPlay /> : <LuPause />}
                </MotionButton>
            </HStack>
        </Box>
    );
}
