import { Box, Center, Stack, Text, Image } from '@chakra-ui/react';
import { motion } from 'motion/react';

const MotionBox = motion.create(Box);
const MotionImg = motion.create(Image)

export default function XV() {
    const gold = '#D4AF62';
    const champagne = '#F4E2B0';

    return (
        <Stack
            // templateColumns={{ base: '1fr', md: '1fr 1fr' }}
            // templateColumns={'1fr 1fr'}
            direction={{ base: 'column-reverse', md: 'row' }}
            height='100dvh'
            width='full'
            padding={8}
            bg='#941928'
            gap={4}
            overflow='hidden'
        >
            {/* Image */}
            <Box
                position='relative'
                height='full'
                width={{ base: 'full', md: '50%' }}
                overflow='hidden'
                rounded='xl'
                border='1px solid'
                borderColor={gold}
                boxShadow={`0 0 18px ${gold}35`}
            >
                <MotionImg
                    src='https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660077/XV/Sesio%CC%81n_15_jpwvfw.jpg'
                    alt='XV Kenia'
                    style={{
                        objectFit: 'cover',
                        width: '100%',
                        height: '100%',
                        borderRadius: '10px',
                    }}
                    whileHover={{
                        scale: 1.08,
                        transition: {
                            duration: 0.8,
                            type: 'spring',
                            stiffness: 150,
                        },
                    }}
                    
                />

                {/* Golden overlay */}
                <Box
                    position='absolute'
                    inset={0}
                    pointerEvents='none'
                    background='linear-gradient(135deg, transparent 60%, rgba(212,175,98,0.15))'
                />

                {/* Decorative frame */}
                <Box
                    position='absolute'
                    inset={3}
                    border='1px solid'
                    borderColor={`${champagne}90`}
                    rounded='lg'
                    pointerEvents='none'
                />
            </Box>

            {/* Invitation */}
            <Center
                textAlign='center'
                position='relative'
                height={{ base: '60%', md: 'full' }}
                width={{base: 'full', md: '50%'}}
            >
                {/* Decorative frame */}
                <Box
                    position='absolute'
                    inset={0}
                    border='1px solid'
                    borderColor={`${gold}80`}
                    rounded='xl'
                    pointerEvents='none'
                />

                <Stack
                    align='center'
                    gap={{ base: 1, md: 5 }}
                    position='relative'
                    zIndex={1}
                    padding={6}
                >
                    {/* Top ornament */}
                    <Text
                        color={gold}
                        fontSize='3xl'
                        lineHeight='1'
                    >
                        ✦
                    </Text>

                    <Text
                        fontSize='5xl'
                        fontFamily='Lora'
                        color={champagne}
                        letterSpacing='0.12em'
                    >
                        XV AÑOS
                    </Text>

                    {/* Golden divider */}
                    <MotionBox
                        width='100px'
                        height='1px'
                        bg={gold}
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: '100px', opacity: 1 }}
                        transition={{ duration: 1.2 }}
                    />

                    <Text
                        fontSize='7xl'
                        fontFamily='Cookie'
                        fontStyle='italic'
                        color={gold}
                        textShadow='0 2px 12px rgba(0,0,0,0.2)'
                    >
                        Kenia
                    </Text>

                    <Text
                        fontSize='lg'
                        fontFamily='Lora'
                        color={champagne}
                        letterSpacing='0.2em'
                    >
                        TE INVITA A CELEBRAR
                    </Text>

                    <Box
                        width='50px'
                        height='1px'
                        bg={`${gold}90`}
                    />

                    <Text
                        fontSize='2xl'
                        fontFamily='Lora'
                        color={champagne}
                        letterSpacing='0.06em'
                    >
                        26 DE DICIEMBRE
                    </Text>

                    <Text
                        fontSize='md'
                        fontFamily='Lora'
                        color={gold}
                        letterSpacing='0.3em'
                    >
                        2026
                    </Text>

                    {/* Bottom ornament */}
                    <Text
                        color={gold}
                        fontSize='5xl'
                        lineHeight='1'
                        marginTop={3}
                    >
                        ❧
                    </Text>
                </Stack>
            </Center>
        </Stack>
    );
}
