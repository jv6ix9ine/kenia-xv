'use client';

import { useEffect, useState } from 'react';
import { Flex, Grid, GridItem, Text, VStack } from '@chakra-ui/react';

interface CountdownProps {
    targetDate: string | Date;
}

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

const calculateTimeLeft = (targetDate: Date): TimeLeft => {
    const difference = Math.max(0, targetDate.getTime() - Date.now());

    return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
    };
};

export function Countdown({ targetDate }: CountdownProps) {
    const target = new Date(targetDate);

    const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft(target));

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft(calculateTimeLeft(target));
        }, 1000);

        return () => clearInterval(interval);
    }, [target.getTime()]);

    const units = [
        { label: 'DAYS', value: timeLeft.days },
        { label: 'HOURS', value: timeLeft.hours },
        { label: 'MINUTES', value: timeLeft.minutes },
        { label: 'SECONDS', value: timeLeft.seconds },
    ];

    return (
        <Grid
            templateColumns='repeat(4, 1fr)'
            gap={{ base: 2, md: 4 }}
            width='100%'
            maxW='480px'
        >
            {units.map((unit) => (
                <GridItem key={unit.label}>
                    <VStack spaceX={1}>
                        <Flex
                            align='center'
                            justify='center'
                            bg='whiteAlpha.100'
                            border='1px solid'
                            borderColor='whiteAlpha.200'
                            borderRadius='lg'
                            width='100%'
                            py={{ base: 4, md: 5 }}
                        >
                            <Text
                                fontSize={{ base: '2xl', md: '4xl' }}
                                fontWeight='bold'
                                fontVariantNumeric='tabular-nums'
                                color='white'
                            >
                                {String(unit.value).padStart(2, '0')}
                            </Text>
                        </Flex>

                        <Text
                            fontSize='xs'
                            letterSpacing='2px'
                            color='whiteAlpha.700'
                            fontWeight='medium'
                        >
                            {unit.label}
                        </Text>
                    </VStack>
                </GridItem>
            ))}
        </Grid>
    );
}
