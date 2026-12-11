import { useForm } from 'react-hook-form';
import { Box, Button, Center, Input, Stack, Text, Textarea } from '@chakra-ui/react';
import { motion } from 'motion/react';

const MotionBox = motion.create(Box);

const WHATSAPP_NUMBER = '529382782585'; // Reemplazar por el número designado

type RsvpForm = {
    name: string;
    passType: 'individual' | 'family';
    guests: number;
    companions: string[];
    comment: string;
};

export default function RSVP() {
    const gold = '#D4AF62';
    const champagne = '#F4E2B0';
    const wine = '#941928';
    const darkWine = '#6F101D';

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<RsvpForm>({
        defaultValues: {
            name: '',
            passType: 'individual',
            guests: 2,
            companions: ['', '', ''],
            comment: '',
        },
    });

    const passType = watch('passType');
    const guests = watch('guests');
    const companionsCount = guests - 1;

    const onSubmit = (data: RsvpForm) => {
        // const guests = data.passType === 'individual' ? 1 : Number(data.guests);

        // const message = [
        //     '¡Hola! Quiero confirmar mi asistencia a los XV años de Kenia.',
        //     '',
        //     `Nombre: ${data.name}`,
        //     `Tipo de pase: ${data.passType === 'individual' ? 'Individual' : 'Familiar'}`,
        //     `Número de personas: ${guests}`,
        //     data.comment ? `Comentario: ${data.comment}` : '',
        //     '',
        //     '¡Muchas gracias por la invitación!',
        // ]
        //     .filter(Boolean)
        //     .join('\n');

        // const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

        // window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        const guests = data.passType === 'individual' ? 1 : Number(data.guests);

        const companionNames =
            data.passType === 'family'
                ? data.companions
                      .slice(0, guests - 1)
                      .map((name, index) => `${index + 1}. ${name}`)
                      .join('\n')
                : '';

        const message = [
            '¡Hola! Quiero confirmar mi asistencia a los XV años de Kenia.',
            '',
            `Invitado principal: ${data.name}`,
            `Tipo de pase: ${data.passType === 'individual' ? 'Individual' : 'Familiar'}`,
            `Número de personas: ${guests}`,
            data.passType === 'family' ? `\nAcompañantes:\n${companionNames}` : '',
            data.comment ? `\nComentario: ${data.comment}` : '',
            '',
            '¡Muchas gracias por la invitación!',
        ]
            .filter(Boolean)
            .join('\n');

        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <Stack
            bg={gold}
            padding={{ base: 5, md: 12 }}
            align='center'
            gap={8}
            position='relative'
            overflow='hidden'
        >
            {/* Background ornaments */}
            <Text
                position='absolute'
                top='-30px'
                left='-20px'
                fontSize='160px'
                color='rgba(148,25,40,0.08)'
                pointerEvents='none'
            >
                ❦
            </Text>

            <Text
                position='absolute'
                bottom='-40px'
                right='-20px'
                fontSize='160px'
                color='rgba(148,25,40,0.08)'
                pointerEvents='none'
            >
                ❦
            </Text>

            {/* Heading */}
            <Stack
                align='center'
                gap={3}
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
                    fontSize={{ base: '5xl', md: '6xl' }}
                    color={wine}
                    textAlign='center'
                >
                    Confirma tu asistencia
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

                <Text
                    fontFamily='Lora'
                    fontSize='sm'
                    color={darkWine}
                    textAlign='center'
                >
                    Nos encantará compartir este día contigo
                </Text>
            </Stack>

            {/* Form */}
            <MotionBox
                width='full'
                maxW='520px'
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                zIndex={1}
            >
                <Box
                    bg={wine}
                    border='1px solid'
                    borderColor={gold}
                    rounded='2xl'
                    padding={{ base: 5, md: 8 }}
                    boxShadow='0 10px 35px rgba(80,8,18,0.2)'
                >
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Stack gap={5}>
                            {/* Name */}
                            <Stack gap={2}>
                                <Text
                                    color={gold}
                                    fontFamily='Lora'
                                    fontSize='sm'
                                >
                                    Nombre completo
                                </Text>

                                <Input
                                    placeholder='Escribe tu nombre'
                                    color={champagne}
                                    borderColor={`${gold}80`}
                                    _placeholder={{ color: `${champagne}80` }}
                                    _hover={{ borderColor: gold }}
                                    _focus={{
                                        borderColor: gold,
                                        boxShadow: `0 0 0 1px ${gold}`,
                                    }}
                                    {...register('name', {
                                        required: 'Escribe tu nombre.',
                                        minLength: {
                                            value: 3,
                                            message: 'Ingresa un nombre válido.',
                                        },
                                    })}
                                />

                                {errors.name && (
                                    <Text
                                        color='yellow.200'
                                        fontSize='xs'
                                    >
                                        {errors.name.message}
                                    </Text>
                                )}
                            </Stack>

                            {/* Pass type */}
                            <Stack gap={3}>
                                <Text
                                    color={gold}
                                    fontFamily='Lora'
                                    fontSize='sm'
                                >
                                    Tipo de pase
                                </Text>

                                <Stack
                                    direction={{ base: 'column', sm: 'row' }}
                                    gap={3}
                                >
                                    <Box flex='1'>
                                        <Box
                                            as='label'
                                            display='flex'
                                            alignItems='center'
                                            gap={2}
                                            padding={3}
                                            border='1px solid'
                                            borderColor={passType === 'individual' ? gold : `${gold}60`}
                                            bg={passType === 'individual' ? darkWine : 'transparent'}
                                            rounded='lg'
                                            cursor='pointer'
                                        >
                                            <input
                                                type='radio'
                                                value='individual'
                                                {...register('passType')}
                                            />
                                            <Text
                                                color={champagne}
                                                fontFamily='Lora'
                                                fontSize='sm'
                                            >
                                                Individual
                                            </Text>
                                        </Box>
                                    </Box>

                                    <Box flex='1'>
                                        <Box
                                            as='label'
                                            display='flex'
                                            alignItems='center'
                                            gap={2}
                                            padding={3}
                                            border='1px solid'
                                            borderColor={passType === 'family' ? gold : `${gold}60`}
                                            bg={passType === 'family' ? darkWine : 'transparent'}
                                            rounded='lg'
                                            cursor='pointer'
                                        >
                                            <input
                                                type='radio'
                                                value='family'
                                                {...register('passType')}
                                            />
                                            <Text
                                                color={champagne}
                                                fontFamily='Lora'
                                                fontSize='sm'
                                            >
                                                Familiar
                                            </Text>
                                        </Box>
                                    </Box>
                                </Stack>
                            </Stack>

                            {/* Guests */}
                            {/* {passType === 'family' && (
                                <MotionBox
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                >
                                    <Stack gap={2}>
                                        <Text
                                            color={gold}
                                            fontFamily='Lora'
                                            fontSize='sm'
                                        >
                                            Número de personas
                                        </Text>

                                        <Box
                                            as='select'
                                            width='full'
                                            padding={3}
                                            bg={darkWine}
                                            color={champagne}
                                            border='1px solid'
                                            borderColor={`${gold}80`}
                                            rounded='md'
                                            {...register('guests', {
                                                valueAsNumber: true,
                                                required: true,
                                                min: 2,
                                                max: 4,
                                            })}
                                        >
                                            <option value={2}>2 personas</option>
                                            <option value={3}>3 personas</option>
                                            <option value={4}>4 personas</option>
                                        </Box>

                                        <Text
                                            color={champagne}
                                            fontSize='xs'
                                        >
                                            El pase familiar permite de 2 a 4 personas.
                                        </Text>
                                    </Stack>
                                </MotionBox>
                            )} */}

                            {/* Guests */}
                            {passType === 'family' && (
                                <MotionBox
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Stack gap={3}>
                                        <Text
                                            color={gold}
                                            fontFamily='Lora'
                                            fontSize='sm'
                                        >
                                            Número de personas
                                        </Text>

                                        <Box
                                            as='select'
                                            width='full'
                                            padding={3}
                                            bg={darkWine}
                                            color={champagne}
                                            border='1px solid'
                                            borderColor={`${gold}80`}
                                            rounded='md'
                                            {...register('guests', {
                                                valueAsNumber: true,
                                                required: true,
                                                min: 2,
                                                max: 4,
                                            })}
                                        >
                                            <option value={2}>2 personas</option>
                                            <option value={3}>3 personas</option>
                                            <option value={4}>4 personas</option>
                                        </Box>

                                        <Text
                                            color={champagne}
                                            fontSize='xs'
                                        >
                                            El pase familiar permite de 2 a 4 personas.
                                        </Text>

                                        {/* Companion names */}
                                        <Stack
                                            gap={3}
                                            pt={2}
                                        >
                                            <Box>
                                                <Text
                                                    color={gold}
                                                    fontFamily='Lora'
                                                    fontSize='sm'
                                                >
                                                    Nombres de los acompañantes
                                                </Text>

                                                <Text
                                                    color={champagne}
                                                    fontSize='xs'
                                                    opacity={0.8}
                                                >
                                                    Indica quiénes asistirán contigo.
                                                </Text>
                                            </Box>

                                            {Array.from({ length: companionsCount }, (_, index) => (
                                                <Stack
                                                    key={index}
                                                    gap={1}
                                                >
                                                    <Text
                                                        color={champagne}
                                                        fontSize='xs'
                                                    >
                                                        Acompañante {index + 1}
                                                    </Text>

                                                    <Input
                                                        placeholder={`Nombre del acompañante ${index + 1}`}
                                                        color={champagne}
                                                        borderColor={`${gold}80`}
                                                        _placeholder={{
                                                            color: `${champagne}80`,
                                                        }}
                                                        _hover={{
                                                            borderColor: gold,
                                                        }}
                                                        _focus={{
                                                            borderColor: gold,
                                                            boxShadow: `0 0 0 1px ${gold}`,
                                                        }}
                                                        {...register(`companions.${index}`, {
                                                            required: 'Este nombre es obligatorio.',
                                                            minLength: {
                                                                value: 3,
                                                                message: 'Ingresa un nombre válido.',
                                                            },
                                                        })}
                                                    />

                                                    {errors.companions?.[index] && (
                                                        <Text
                                                            color='yellow.200'
                                                            fontSize='xs'
                                                        >
                                                            {errors.companions[index]?.message}
                                                        </Text>
                                                    )}
                                                </Stack>
                                            ))}
                                        </Stack>
                                    </Stack>
                                </MotionBox>
                            )}

                            {/* Comment */}
                            <Stack gap={2}>
                                <Text
                                    color={gold}
                                    fontFamily='Lora'
                                    fontSize='sm'
                                >
                                    Comentario adicional (opcional)
                                </Text>

                                <Textarea
                                    placeholder='¿Deseas agregar algún comentario?'
                                    color={champagne}
                                    borderColor={`${gold}80`}
                                    _placeholder={{
                                        color: `${champagne}80`,
                                    }}
                                    _hover={{ borderColor: gold }}
                                    _focus={{
                                        borderColor: gold,
                                        boxShadow: `0 0 0 1px ${gold}`,
                                    }}
                                    resize='vertical'
                                    rows={3}
                                    {...register('comment', {
                                        maxLength: {
                                            value: 500,
                                            message: 'Máximo 500 caracteres.',
                                        },
                                    })}
                                />

                                {errors.comment && (
                                    <Text
                                        color='yellow.200'
                                        fontSize='xs'
                                    >
                                        {errors.comment.message}
                                    </Text>
                                )}
                            </Stack>

                            {/* Summary */}
                            <Center
                                border='1px solid'
                                borderColor={`${gold}70`}
                                rounded='lg'
                                padding={3}
                                bg={darkWine}
                            >
                                <Text
                                    fontFamily='Lora'
                                    color={champagne}
                                    fontSize='sm'
                                    textAlign='center'
                                >
                                    ◈ Tu pase:{' '}
                                    {passType === 'individual' ? '1 persona' : `${watch('guests')} personas`}
                                </Text>
                            </Center>

                            {/* Submit */}
                            <Button
                                type='submit'
                                bg={gold}
                                color={wine}
                                fontFamily='Lora'
                                fontWeight='bold'
                                rounded='full'
                                height='50px'
                                _hover={{
                                    bg: champagne,
                                    transform: 'translateY(-2px)',
                                }}
                                transition='all 0.2s ease'
                            >
                                Confirmar asistencia ✧
                            </Button>

                            <Text
                                color={champagne}
                                fontSize='xs'
                                textAlign='center'
                                opacity={0.8}
                            >
                                Al confirmar, serás redirigido a WhatsApp para enviar tu respuesta.
                            </Text>
                        </Stack>
                    </form>
                </Box>
            </MotionBox>

            <Text
                fontFamily='Cookie'
                fontSize='2xl'
                color={wine}
                zIndex={1}
            >
                ¡Esperamos verte!
            </Text>
        </Stack>
    );
}
