
import { Countdown } from '@/components/custom/Countdown';
import { Box, Center, Stack, Text } from '@chakra-ui/react';
import { motion } from 'motion/react';

const MotionBox = motion.create(Box);

export default function Hero() {
    const gold = '#D4AF62';
    const champagne = '#E6C88F';

    return (
        <Box
            bg={`
                linear-gradient(
                    rgba(35, 5, 10, 0.15),
                    rgba(35, 5, 10, 0.25)
                ),
                url("https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660264/XV/Sesio%CC%81n_24_cd0tgz.jpg")
            `}
            bgSize="cover"
            bgPos="center"
            bgRepeat="no-repeat"
            height="100dvh"
            width="100%"
            position="relative"
            overflow="hidden"
            padding={4}
        >
            {/* Golden outer frame */}
            {/* <Box
                position="absolute"
                inset={3}
                border="1px solid"
                borderColor={`${gold}90`}
                rounded="xl"
                pointerEvents="none"
                zIndex={2}
            /> */}

            {/* Inner decorative frame */}
            {/* <Box
                position="absolute"
                inset={5}
                border="1px solid"
                borderColor={`${champagne}45`}
                rounded="lg"
                pointerEvents="none"
                zIndex={2}
            /> */}

            {/* Warm golden lighting */}
            <Box
                position="absolute"
                inset={0}
                bgGradient="
                    linear(to-b,
                    rgba(148,25,40,0.12),
                    transparent 35%,
                    rgba(80,8,18,0.35))
                "
                pointerEvents="none"
            />

            <Center
                width="full"
                height="full"
                position="relative"
                zIndex={1}
            >
                <Stack
                    align="center"
                    gap={8}
                    width="full"
                    maxW="700px"
                    // padding={8}
                >
                    {/* Top ornament */}
                    <MotionBox
                        initial={{ opacity: 0, y: -15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <Text
                            color={gold}
                            fontSize="5xl"
                            textAlign="center"
                        >
                            ✦
                        </Text>
                    </MotionBox>

                    {/* Main heading */}
                    <MotionBox
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        <Text
                            fontSize={{ base: '4xl', md: '6xl' }}
                            textAlign="center"
                            color={champagne}
                            fontFamily="Cookie"
                            textShadow="0 4px 15px rgba(0,0,0,0.5)"
                        >
                            Sé parte de mí celebración
                        </Text>
                    </MotionBox>

                    {/* Golden divider */}
                    <MotionBox
                        width="100px"
                        height="1px"
                        bg={gold}
                        initial={{ width: 0 }}
                        animate={{ width: '100px' }}
                        transition={{ duration: 1.2, delay: 0.5 }}
                    />

                    {/* Countdown section */}
                    <Stack
                        fontFamily="Lora"
                        color="white"
                        align="center"
                        gap={5}
                        width="full"
                    >
                        <Text
                            textAlign="center"
                            fontSize={{ base: 'md', md: 'xl' }}
                            color={champagne}
                            letterSpacing="0.12em"
                            textTransform="uppercase"
                            textShadow={'xs'}
                        >
                            Un día especial se acerca...
                        </Text>

                        {/* Countdown container */}
                        <Box
                            // border="1px solid"
                            // borderColor={`${gold}90`}
                            bg="rgba(80, 8, 18, 0.35)"
                            backdropFilter="blur(8px)"
                            rounded="2xl"
                            padding={{ base: 4, md: 6 }}
                            // width="full"
                            // maxW="550px"
                            boxShadow={`0 0 25px ${gold}20`}
                        >
                            <Countdown
                                targetDate="2026-12-26T19:00:00"
                            />
                        </Box>
                    </Stack>

                    {/* Bottom ornament */}
                    <MotionBox
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.5, delay: 0.8 }}
                    >
                        <Text
                            color={gold}
                            fontSize="5xl"
                            textAlign="center"
                        >
                            ❧
                        </Text>
                    </MotionBox>
                </Stack>
            </Center>
        </Box>
    );
}
