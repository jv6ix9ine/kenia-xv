import { Box, Center, Stack, Text, Image } from '@chakra-ui/react';
import { motion } from 'motion/react';

const MotionBox = motion.create(Box);
const MotionImg = motion.create(Image)

export default function XV() {
    const gold = '#D4AF62';
    const champagne = '#F4E2B0';
    const redd = '#941928'

    return (
        <Stack
            direction={{ base: 'column-reverse', md: 'row' }}
            height='100dvh'
            width='full'
            padding={{base: 6, md: 8}}
            bg={redd}
            gap={4}
            overflow='hidden'
        >
            {/* Image */}
            <Box
                position='relative'
                height='full'
                width={{ base: 'full', md: '50%' }}
                overflow='hidden'
                rounded='2xl'
                border='1px solid'
                borderColor={gold}
                boxShadow={`0 0 18px ${gold}35`}
                shadow={'md'}
            >
                <MotionImg
                    src='https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660077/XV/Sesio%CC%81n_15_jpwvfw.jpg'
                    alt='XV Kenia'
                    style={{
                        objectFit: 'cover',
                        width: '100%',
                        height: '100%',
                        // borderRadius: '10px',
                    }}
                    whileHover={{
                        scale: 1.08,
                        transition: {
                            duration: 0.8,
                            type: 'spring',
                            stiffness: 150,
                        },
                    }}
                    rounded={'2xl'}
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
                    borderColor={`${gold}`}
                    rounded='xl'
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
                    borderColor={`${gold}`}
                    bg='rgba(80, 8, 18, 0.2)'
                    shadow={'md'}
                    rounded='2xl'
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
                        fontSize='4xl'
                        lineHeight='1'
                    >
                        ✦
                    </Text>

                    <Text
                        fontSize={{base: '3xl', md: '4xl'}}
                        fontFamily='Lora'
                        color={champagne}
                        letterSpacing='0.12em'
                    >
                       ¡MIS XV AÑOS!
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
                        fontSize={{base: '5xl', md: '7xl'}}
                        fontFamily='Cookie'
                        fontStyle='italic'
                        color={gold}
                        textShadow='0 2px 12px rgba(0,0,0,0.2)'
                    >
                        Kenia López
                    </Text>

                    <Text
                        fontSize={{base: 'md', md: 'xl'}}
                        fontFamily='Lora'
                        color={champagne}
                        letterSpacing='0.2em'
                    >
                        ¡TE INVITO A CELEBRAR!
                    </Text>

                    <Box
                        width='50px'
                        height='1px'
                        bg={`${gold}`}
                    />

                    <Text
                        fontSize={{base: 'md', md: '2xl'}}
                        fontFamily='Lora'
                        color={champagne}
                        letterSpacing='0.06em'
                    >
                       EL 26 DE DICIEMBRE
                    </Text>

                    <Text
                        fontSize='xl'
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
