// import ScrollImage from '@/components/custom/ScrollImage';
import { Box, Center, Grid, Stack, Text } from '@chakra-ui/react';
import { motion } from 'motion/react';

const MotionBox = motion.create(Box);

export default function Parents() {
    const gold = '#D4AF62';
    const champagne = '#F4E2B0';

    const families = [
        {
            title: 'Mis Padres',
            symbol: '❦',
            names: ['Luis Alberto Jiménez Arnava', 'Jessica Lopez Santaman'],
        },
        {
            title: 'Mis Padrinos',
            symbol: '❖',
            names: ['Martín Blasco Cadena', 'Alicia Jiménez Arnava'],
        },
    ];

    return (
        <div>
            <Grid
                templateColumns={{ base: '1fr', md: '1fr 1fr' }}
                gap={6}
                padding={{ base: 6, md: 8 }}
                bg='#941928'
                position='relative'
                overflow='hidden'
            >
                {/* Decorative background ornaments */}
                <Text
                    position='absolute'
                    top='-35px'
                    left='-15px'
                    fontSize='150px'
                    color={`${gold}25`}
                    pointerEvents='none'
                >
                    ❦
                </Text>

                <Text
                    position='absolute'
                    bottom='-50px'
                    right='-15px'
                    fontSize='180px'
                    color={`${gold}25`}
                    pointerEvents='none'
                >
                    ❦
                </Text>

                {families.map((family, index) => (
                    <MotionBox
                        key={family.title}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.8,
                            delay: index * 0.2,
                        }}
                    >
                        <Center
                            minH='260px'
                            padding={6}
                            border='1px solid'
                            borderColor={`${gold}75`}
                            rounded='2xl'
                            position='relative'
                            bg='rgba(80, 8, 18, 0.2)'
                            backdropBlur={'sm'}
                            shadow={'md'}
                        >
                            {/* Corner ornaments */}
                            <Text
                                position='absolute'
                                top={2}
                                left={3}
                                color={gold}
                                fontSize='3xl'
                            >
                                ❧
                            </Text>

                            <Text
                                position='absolute'
                                top={2}
                                right={3}
                                color={gold}
                                fontSize='3xl'
                                transform='scaleX(-1)'
                            >
                                ❧
                            </Text>

                            <Stack
                                textAlign='center'
                                align='center'
                                gap={4}
                            >
                                {/* Symbol */}
                                <Text
                                    fontSize='4xl'
                                    color={gold}
                                    lineHeight='1'
                                >
                                    {family.symbol}
                                </Text>

                                {/* Section title */}
                                <Text
                                    fontFamily='Lora'
                                    fontSize='2xl'
                                    color={champagne}
                                    letterSpacing='0.08em'
                                >
                                    {family.title}
                                </Text>

                                {/* Divider */}
                                <Stack
                                    direction='row'
                                    align='center'
                                    gap={3}
                                    width='150px'
                                >
                                    <Box
                                        flex={1}
                                        height='1px'
                                        bg={gold}
                                    />
                                    <Text
                                        color={gold}
                                        fontSize='xl'
                                    >
                                        ✧
                                    </Text>
                                    <Box
                                        flex={1}
                                        height='1px'
                                        bg={gold}
                                    />
                                </Stack>

                                {/* Names */}
                                <Stack gap={2}>
                                    {family.names.map((name) => (
                                        <Text
                                            key={name}
                                            fontFamily='Lora'
                                            fontSize={{
                                                base: 'md',
                                                md: 'lg',
                                            }}
                                            color={champagne}
                                        >
                                            {name}
                                        </Text>
                                    ))}
                                </Stack>

                                <Text
                                    color={gold}
                                    fontSize='2xl'
                                >
                                    ✦
                                </Text>
                            </Stack>
                        </Center>
                    </MotionBox>
                ))}
            </Grid>
            <motion.img
                src='https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660081/XV/Sesio%CC%81n_14_lazyvg.jpg'
                style={{
                    width: '100%',
                    height: '70dvh',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    position: 'relative'
                }}
           />
            {/* <ScrollImage src='https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660081/XV/Sesio%CC%81n_12_pav6r3.jpg'>

            </ScrollImage> */}
        </div>
    );
}
