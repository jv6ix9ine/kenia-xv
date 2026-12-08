import {
    AspectRatio,
    Box,
    Carousel,
    Center,
    IconButton,
    Image,
    Stack,
    Text,
    type IconButtonProps,
} from '@chakra-ui/react';
import { forwardRef } from 'react';
import { LuArrowLeft, LuArrowRight } from 'react-icons/lu';

const gold = '#D4AF62';
const champagne = '#F4E2B0';
const wine = '#941928';

const CarouselXv = () => {
    return (
        <Stack
            bg={gold}
            padding={{ base: 4, md: 8 }}
            gap={5}
            align='center'
            position='relative'
            overflow='hidden'
        >
            {/* Background ornaments */}
            <Text
                position='absolute'
                top='-35px'
                left='-20px'
                fontSize='150px'
                color='rgba(148,25,40,0.08)'
                pointerEvents='none'
            >
                ❦
            </Text>

            <Text
                position='absolute'
                bottom='-45px'
                right='-20px'
                fontSize='150px'
                color='rgba(148,25,40,0.08)'
                pointerEvents='none'
            >
                ❦
            </Text>

            {/* Heading */}
            <Stack
                align='center'
                gap={2}
                zIndex={1}
            >
                <Text
                    color={wine}
                    fontSize='2xl'
                >
                    ✧
                </Text>

                <Text
                    fontFamily='Cookie'
                    fontSize={{ base: '4xl', md: '6xl' }}
                    color={wine}
                    textAlign='center'
                >
                    Momentos especiales
                </Text>

                <Stack
                    direction='row'
                    align='center'
                    gap={3}
                >
                    <Box
                        width='45px'
                        height='1px'
                        bg={wine}
                    />
                    <Text color={wine}>❖</Text>
                    <Box
                        width='45px'
                        height='1px'
                        bg={wine}
                    />
                </Stack>
            </Stack>

            {/* Carousel */}
            <Box
                width='full'
                maxW='1100px'
                position='relative'
                zIndex={1}
                // border="1px solid"
                // borderColor={wine}
                rounded='2xl'
                padding={{ base: 2, md: 4 }}
                bg={champagne}
                boxShadow='0 8px 30px rgba(80,8,18,0.18)'
            >
                <Carousel.Root
                    slideCount={images.length}
                    width='full'
                    gap={3}
                    position='relative'
                    colorPalette='red'
                >
                    <Carousel.Control
                        width='full'
                        position='relative'
                    >
                        <Carousel.PrevTrigger asChild>
                            <ActionButton insetStart={{ base: 2, md: 4 }}>
                                <LuArrowLeft />
                            </ActionButton>
                        </Carousel.PrevTrigger>

                        <Carousel.ItemGroup width='full'>
                            {images.map((src, index) => (
                                <Carousel.Item
                                    key={index}
                                    index={index}
                                    width='full'
                                >
                                    <Center
                                        width='full'
                                        height={{
                                            base: '55dvh',
                                            md: '65dvh',
                                        }}
                                        minH='300px'
                                        maxH='680px'
                                        bg={gold}
                                        rounded='xl'
                                        overflow='hidden'
                                        padding={{ base: 2, md: 4 }}
                                    >
                                        <Image
                                            src={src}
                                            alt={`Fotografía de Kenia ${index + 1}`}
                                            width='full'
                                            height='full'
                                            objectFit='contain'
                                            objectPosition='center'
                                            rounded='md'
                                            draggable={false}
                                        />
                                    </Center>
                                </Carousel.Item>
                            ))}
                        </Carousel.ItemGroup>

                        <Carousel.NextTrigger asChild>
                            <ActionButton insetEnd={{ base: 2, md: 4 }}>
                                <LuArrowRight />
                            </ActionButton>
                        </Carousel.NextTrigger>

                        {/* Indicators */}
                        <Center
                            position='absolute'
                            bottom={3}
                            left={0}
                            right={0}
                            pointerEvents='none'
                        >
                            <Box
                                bg='rgba(148,25,40,0.8)'
                                paddingX={3}
                                paddingY={2}
                                rounded='full'
                                pointerEvents='auto'
                                display={{ base: 'none', lg: 'block' }}
                            >
                                <Carousel.Indicators
                                    gap={2}
                                    boxSize='2'
                                    opacity={0.5}
                                    _current={{
                                        width: '6',
                                        bg: champagne,
                                        opacity: 1,
                                        rounded: 'full',
                                    }}
                                />
                            </Box>
                        </Center>
                    </Carousel.Control>
                </Carousel.Root>
            </Box>

            {/* Footer ornament */}
            <Stack
                align='center'
                gap={1}
                zIndex={1}
            >
                <Text
                    color={wine}
                    fontSize='xl'
                >
                    ༺ ✧ ༻
                </Text>

                <Text
                    fontFamily='Lora'
                    color={wine}
                    fontSize='xs'
                    letterSpacing='0.2em'
                >
                    KENIA · XV AÑOS
                </Text>
            </Stack>
        </Stack>
    );
};

const ActionButton = forwardRef<HTMLButtonElement, IconButtonProps>(function ActionButton(props, ref) {
    return (
        <IconButton
            {...props}
            ref={ref}
            size={{ base: 'sm', md: 'md' }}
            variant='solid'
            rounded='full'
            position='absolute'
            top='50%'
            transform='translateY(-50%)'
            zIndex={2}
            bg={wine}
            color={champagne}
            border='1px solid'
            borderColor={gold}
            boxShadow='0 2px 10px rgba(0,0,0,0.2)'
            _hover={{
                bg: '#6F101D',
                color: gold,
                transform: 'translateY(-50%) scale(1.08)',
            }}
            transition='all 0.2s ease'
        />
    );
});

const images = [
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660264/XV/Sesio%CC%81n_25_ywtr5q.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660264/XV/Sesio%CC%81n_24_cd0tgz.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660264/XV/Sesio%CC%81n_23_xdy4pp.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660263/XV/Sesio%CC%81n_10_egz5sq.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660082/XV/Sesio%CC%81n_22_mt1h5k.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660082/XV/Sesio%CC%81n_11_lmes1g.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660081/XV/Sesio%CC%81n_12_pav6r3.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660081/XV/Sesio%CC%81n_13_uohnjh.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660081/XV/Sesio%CC%81n_8_dlcihv.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660081/XV/Sesio%CC%81n_14_lazyvg.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660080/XV/Sesio%CC%81n_16_wbj3pz.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660080/XV/Sesio%CC%81n_9_z4jt5i.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660080/XV/Sesio%CC%81n_4_rdpoly.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660079/XV/Sesio%CC%81n_6_oqnfbn.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660079/XV/Sesio%CC%81n_7_y184j7.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660079/XV/Sesio%CC%81n_5_ulwgag.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660079/XV/Sesio%CC%81n_3_fswzsq.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660079/XV/Sesio%CC%81n_1_wrqx0c.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660078/XV/Sesio%CC%81n_18_slydxf.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660078/XV/Sesio%CC%81n_2_ywnm5j.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660078/XV/Sesio%CC%81n_19_yp2tvq.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660078/XV/Sesio%CC%81n_20_tnxz8r.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660078/XV/Sesio%CC%81n_17_bf0iyl.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660077/XV/Sesio%CC%81n_15_jpwvfw.jpg',
    'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660077/XV/Sesio%CC%81n_21_rmjuuo.jpg',
];

export default CarouselXv;
