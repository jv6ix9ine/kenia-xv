import { Box, Button,  Grid, Icon, Stack, Text } from '@chakra-ui/react';
import { motion } from 'motion/react';
import { HiMapPin } from 'react-icons/hi2';
// import { LuMapPin, LuTimer } from 'react-icons/lu';
// import { RiTimeFill } from 'react-icons/ri';
import { WiTime7 } from 'react-icons/wi';

const MotionBox = motion.create(Box);

export default function Where() {
    const gold = '#D4AF62';
    const champagne = '#F4E2B0';
    const wine = '#941928';
    const darkWine = '#6F101D';

    const locations = [
        {
            type: 'Ceremonia religiosa',
            title: 'Misa',
            name: 'Iglesia Juan Diego',
            time: '07:00 PM',
            symbol: '✧',
            map: 'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3780.4707498546454!2d-91.78709792480535!3d18.642859982474544!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTjCsDM4JzM0LjMiTiA5McKwNDcnMDQuMyJX!5e0!3m2!1ses-419!2smx!4v1796064416788!5m2!1ses-419!2smx',
        },
        {
            type: 'Celebración',
            title: 'Recepción',
            name: 'Sala de Fiesta La Misión',
            time: '08:00 PM',
            symbol: '❦',
            map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2392.552178081261!2d-91.80714791547817!3d18.644688913376516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85f107a4b5f90b7d%3A0xc54f534cc1eff74d!2sSala%20de%20Fiesta%20La%20Misi%C3%B3n!5e0!3m2!1ses-419!2smx!4v1796684776031!5m2!1ses-419!2smx',
        },
    ];

    return (
        <Stack
            bg={gold}
            padding={{ base: 6, md: 10 }}
            gap={10}
            position='relative'
            overflow='hidden'
            align='center'
        >
            {/* Background ornaments */}
            <Text
                position='absolute'
                top='-30px'
                right='-20px'
                fontSize='180px'
                color='rgba(148,25,40,0.08)'
                pointerEvents='none'
            >
                ❦
            </Text>

            <Text
                position='absolute'
                bottom='-50px'
                left='-20px'
                fontSize='180px'
                color='rgba(148,25,40,0.08)'
                pointerEvents='none'
            >
                ❦
            </Text>

            {/* Section heading */}
            <Stack
                align='center'
                gap={3}
                zIndex={1}
            >
                {/* <Text
                    color={wine}
                    fontSize='3xl'
                >
                    ⌖
                </Text> */}
                <Icon
                    color={wine}
                    size={'xl'}
                >
                    <HiMapPin />
                </Icon>

                <Text
                    fontFamily='Cookie'
                    fontSize={{ base: '5xl', md: '6xl' }}
                    color={wine}
                >
                    ¿Dónde?
                </Text>

                <Stack
                    direction='row'
                    align='center'
                    gap={3}
                >
                    <Box
                        width='50px'
                        height='1px'
                        bg={wine}
                    />
                    <Text color={wine}>✧</Text>
                    <Box
                        width='50px'
                        height='1px'
                        bg={wine}
                    />
                </Stack>

                <Text
                    fontFamily='Lora'
                    color={darkWine}
                    fontSize='sm'
                    letterSpacing='0.15em'
                    textAlign='center'
                >
                    ACOMPÁÑAME EN ESTE DÍA ESPECIAL
                </Text>
            </Stack>

            {/* Location cards */}
            <Grid
                templateColumns={{
                    base: '1fr',
                    md: '1fr 1fr',
                }}
                gap={6}
                width='full'
                maxW='1100px'
                zIndex={1}
            >
                {locations.map((location, index) => (
                    <MotionBox
                        key={location.title}
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.8,
                            delay: index * 0.2,
                        }}
                    >
                        <Stack
                            height='full'
                            border='1px solid'
                            borderColor={gold}
                            rounded='2xl'
                            padding={5}
                            gap={5}
                            bg={`${wine}`}
                            shadow={'md'}
                            // backdropBlur={'sm'}
                            position='relative'
                            align='center'
                            boxShadow='0 8px 25px rgba(80,8,18,0.15)'
                        >
                            {/* Card ornament */}
                            <Text
                                color={gold}
                                fontSize='2xl'
                            >
                                {location.symbol}
                            </Text>

                            {/* Location information */}
                            <Stack
                                align='center'
                                gap={2}
                            >
                                <Text
                                    fontFamily='Lora'
                                    color={gold}
                                    fontSize='xs'
                                    letterSpacing='0.2em'
                                    textTransform='uppercase'
                                >
                                    {location.type}
                                </Text>

                                <Text
                                    fontFamily='Lora'
                                    color={champagne}
                                    fontSize='2xl'
                                >
                                    {location.title}
                                </Text>

                                <Box
                                    width='40px'
                                    height='1px'
                                    bg={gold}
                                />

                                <Text
                                    fontFamily='Lora'
                                    color={champagne}
                                    fontSize='lg'
                                    textAlign='center'
                                >
                                    {location.name}
                                </Text>

                                {/* <Center
                                    border='1px solid'
                                    borderColor={`${gold}90`}
                                    bg={darkWine}
                                    rounded='full'
                                    paddingX={4}
                                    paddingY={2}
                                    mt={2}
                                >
                                    <Text
                                        fontFamily='Lora'
                                        color={gold}
                                        fontSize='sm'
                                        letterSpacing='0.08em'
                                    >
                                        ◷ {location.time}
                                    </Text>
                                </Center> */}

                                <Button
                                    variant={'outline'}
                                    color={gold}
                                    borderColor={`${gold}90`}
                                    rounded={'xl'}
                                    bgColor={darkWine}
                                >
                                    <WiTime7 /> {location.time}
                                </Button>
                            </Stack>

                            {/* Map */}
                            <Box
                                width='full'
                                height={{ base: '240px', md: '280px' }}
                                border='1px solid'
                                borderColor={gold}
                                rounded='xl'
                                padding={1}
                                overflow='hidden'
                                // bg={champagne}
                                // blur={'sm'}
                            >
                                <iframe
                                    src={location.map}
                                    width='100%'
                                    height='100%'
                                    style={{
                                        border: 0,
                                        borderRadius: '8px',
                                    }}
                                    loading='lazy'
                                    title={`Ubicación: ${location.name}`}
                                />
                            </Box>

                            {/* Bottom ornament */}
                            <Text
                                color={gold}
                                fontSize='xl'
                            >
                                ✦
                            </Text>
                        </Stack>
                    </MotionBox>
                ))}
            </Grid>

            {/* Footer */}
            <Stack
                align='center'
                gap={1}
                zIndex={1}
            >
                <Text
                    fontFamily='Cookie'
                    fontSize='2xl'
                    color={wine}
                    textAlign='center'
                >
                    Será un placer compartir este momento contigo
                </Text>

                <Text
                    color={wine}
                    fontSize='xl'
                >
                    ༺ ✧ ༻
                </Text>
            </Stack>

            <motion.img
                src='https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660078/XV/Sesio%CC%81n_20_tnxz8r.jpg'
                style={{
                    width: '100%',
                    maxWidth: '500px',
                    height: '50dvh',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    position: 'relative',
                    borderRadius: '16px',
                    border: '1px solid',
                    borderColor:wine
                }}
            />
        </Stack>
    );
}
