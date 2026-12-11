import { Box, Grid, GridItem, Image, Stack, Text } from '@chakra-ui/react';
import { motion } from 'motion/react';

const MotionImage = motion.create(Image);
// const gold = '#D4AF62';
const champagne = '#F4E2B0';
const wine = '#941928';

export default function GridImages() {
    return (
        <Stack
            bgColor={champagne}
            padding={{ base: 4, md: 8 }}
        >
            <Stack
                align='center'
                gap={2}
                zIndex={1}
            >
                <Text
                    color={wine}
                    fontSize='3xl'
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
            <Grid
                gridTemplateColumns={'repeat(3, 1fr)'}
                gridTemplateRows={'repeat(3, 1fr)'}
                gap={3}
            >
                {gridImages.map((item, index) => (
                    <GridItem
                        key={index}
                        rowSpan={item.rowSpan}
                        colSpan={item.colSpan}
                        rounded={'2xl'}
                        overflow={'hidden'}
                    >
                        <MotionImage
                            src={item.url}
                            height={'full'}
                            width={'full'}
                            objectFit={'cover'}
                            whileHover={{
                                scale: 1.08,
                                transition: {
                                    duration: 0.8,
                                    type: 'spring',
                                    stiffness: 150,
                                },
                            }}
                        />
                    </GridItem>
                ))}
            </Grid>

            {/* Footer ornament */}
            <Stack
                align='center'
                gap={1}
                zIndex={1}
            >
                <Text
                    color={wine}
                    fontSize='3xl'
                >
                    ༺ ✧ ༻
                </Text>

                <Text
                    fontFamily='Lora'
                    color={wine}
                    fontSize='sm'
                    letterSpacing='0.2em'
                >
                    KENIA · MIS XV AÑOS
                </Text>
            </Stack>
        </Stack>
    );
}

const gridImages = [
    {
        url: 'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660264/XV/Sesio%CC%81n_25_ywtr5q.jpg',
    },
    {
        url: 'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660077/XV/Sesio%CC%81n_15_jpwvfw.jpg',
        rowSpan: 2,
    },
    { url: 'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660080/XV/Sesio%CC%81n_4_rdpoly.jpg' },
    { url: 'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660078/XV/Sesio%CC%81n_17_bf0iyl.jpg' },
    {
        url: 'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660077/XV/Sesio%CC%81n_21_rmjuuo.jpg',
        rowSpan: 2,
    },
    {
        url: 'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660082/XV/Sesio%CC%81n_11_lmes1g.jpg',
        colSpan: 2,
    },

    {
        url: 'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660078/XV/Sesio%CC%81n_20_tnxz8r.jpg',
    },
    {
        url: 'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660079/XV/Sesio%CC%81n_3_fswzsq.jpg',
        rowSpan: 2,
    },
    { url: 'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660264/XV/Sesio%CC%81n_23_xdy4pp.jpg' },
    { url: 'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660263/XV/Sesio%CC%81n_10_egz5sq.jpg', rowSpan: 2 },
    {
        url: 'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660079/XV/Sesio%CC%81n_5_ulwgag.jpg'
    },
    {
        url: 'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660081/XV/Sesio%CC%81n_13_uohnjh.jpg',
        colSpan: 2,
    },
];

// const images = [
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660264/XV/Sesio%CC%81n_25_ywtr5q.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660264/XV/Sesio%CC%81n_24_cd0tgz.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660264/XV/Sesio%CC%81n_23_xdy4pp.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660263/XV/Sesio%CC%81n_10_egz5sq.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660082/XV/Sesio%CC%81n_22_mt1h5k.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660082/XV/Sesio%CC%81n_11_lmes1g.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660081/XV/Sesio%CC%81n_12_pav6r3.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660081/XV/Sesio%CC%81n_13_uohnjh.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660081/XV/Sesio%CC%81n_8_dlcihv.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660081/XV/Sesio%CC%81n_14_lazyvg.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660080/XV/Sesio%CC%81n_16_wbj3pz.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660080/XV/Sesio%CC%81n_9_z4jt5i.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660080/XV/Sesio%CC%81n_4_rdpoly.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660079/XV/Sesio%CC%81n_6_oqnfbn.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660079/XV/Sesio%CC%81n_7_y184j7.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660079/XV/Sesio%CC%81n_5_ulwgag.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660079/XV/Sesio%CC%81n_3_fswzsq.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660079/XV/Sesio%CC%81n_1_wrqx0c.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660078/XV/Sesio%CC%81n_18_slydxf.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660078/XV/Sesio%CC%81n_2_ywnm5j.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660078/XV/Sesio%CC%81n_19_yp2tvq.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660078/XV/Sesio%CC%81n_20_tnxz8r.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660078/XV/Sesio%CC%81n_17_bf0iyl.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660077/XV/Sesio%CC%81n_15_jpwvfw.jpg',
//     'https://res.cloudinary.com/dzlkrqtzo/image/upload/v1796660077/XV/Sesio%CC%81n_21_rmjuuo.jpg',
// ];
