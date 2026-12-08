
import { Box, Center, Stack, Text } from '@chakra-ui/react';
import { motion } from 'motion/react';

const MotionBox = motion.create(Box);

export default function DressCode() {
    const gold = '#D4AF62';
    const champagne = '#F4E2B0';

    return (
        <Stack
            bg="#941928"
            padding={{ base: 6, md: 12 }}
            gap={8}
            align="center"
            position="relative"
            overflow="hidden"
        >
            {/* Background ornaments */}
            <Text
                position="absolute"
                top="-30px"
                left="-20px"
                fontSize="160px"
                color={`${gold}25`}
                pointerEvents="none"
            >
                ❦
            </Text>

            <Text
                position="absolute"
                bottom="-40px"
                right="-20px"
                fontSize="160px"
                color={`${gold}25`}
                pointerEvents="none"
            >
                ❦
            </Text>

            {/* Heading */}
            <Stack align="center" gap={3}>
                <Text color={gold} fontSize="3xl">
                    ✧
                </Text>

                <Text
                    fontFamily="Cookie"
                    fontSize={{ base: '5xl', md: '6xl' }}
                    color={champagne}
                    textAlign="center"
                >
                    Código de Vestimenta
                </Text>

                <Stack direction="row" align="center" gap={3}>
                    <Box width="45px" height="1px" bg={gold} />
                    <Text color={gold}>❖</Text>
                    <Box width="45px" height="1px" bg={gold} />
                </Stack>
            </Stack>

            {/* Image */}
            <MotionBox
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                width="full"
                maxW="750px"
            >
                <Box
                    position="relative"
                    width="full"
                    height={{ base: '300px', sm: '400px', md: '480px' }}
                    border="1px solid"
                    borderColor={gold}
                    rounded="2xl"
                    padding={2}
                    overflow="hidden"
                    boxShadow={`0 0 25px ${gold}20`}
                >
                    <Box
                        width="full"
                        height="full"
                        rounded="xl"
                        overflow="hidden"
                        position="relative"
                    >
                        <motion.img
                            src="https://images.unsplash.com/photo-1719452420088-356ab71394dc?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                            alt="Inspiración de vestimenta formal"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                objectPosition: 'center',
                            }}
                            whileHover={{
                                scale: 1.06,
                                transition: {
                                    duration: 0.8,
                                    type: 'spring',
                                    stiffness: 150,
                                },
                            }}
                        />

                        {/* Image overlay */}
                        <Box
                            position="absolute"
                            inset={0}
                            bg="linear-gradient(180deg, transparent 40%, rgba(40, 5, 12, 0.7))"
                            pointerEvents="none"
                        />

                        {/* Image ornament */}
                        <Center
                            position="absolute"
                            bottom={5}
                            left={0}
                            right={0}
                        >
                            <Text
                                color={champagne}
                                fontSize="sm"
                                fontFamily="Lora"
                                letterSpacing="0.3em"
                            >
                                ELEGANCIA Y DISTINCIÓN
                            </Text>
                        </Center>
                    </Box>
                </Box>
            </MotionBox>

            {/* Dress code label */}
            <MotionBox
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <Stack align="center" gap={3}>
                    <Text
                        fontFamily="Lora"
                        color={gold}
                        fontSize="sm"
                        letterSpacing="0.3em"
                    >
                        EL ESTILO DE LA NOCHE
                    </Text>

                    <Text
                        fontFamily="Lora"
                        fontSize={{ base: '4xl', md: '6xl' }}
                        fontWeight="medium"
                        letterSpacing="0.2em"
                        color={champagne}
                        textAlign="center"
                    >
                        FORMAL
                    </Text>

                    <Stack direction="row" align="center" gap={3}>
                        <Box width="55px" height="1px" bg={gold} />
                        <Text color={gold}>✦</Text>
                        <Box width="55px" height="1px" bg={gold} />
                    </Stack>

                    <Text
                        fontFamily="Lora"
                        color={champagne}
                        fontSize={{ base: 'sm', md: 'md' }}
                        textAlign="center"
                        maxW="450px"
                        lineHeight="1.8"
                    >
                        Te invitamos a vestir tus mejores galas
                        y acompañarnos en esta noche tan especial.
                    </Text>
                </Stack>
            </MotionBox>

            {/* Bottom ornament */}
            <Text color={gold} fontSize="2xl">
                ༺ ✧ ༻
            </Text>
        </Stack>
    );
}
