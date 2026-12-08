import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

type Props = {
    src: string;
};
export default function ScrollImage({ src }: Props) {
    const imageRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: imageRef,
        offset: ['start 90%', 'start 40%'],
    });

    const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

    const y = useTransform(scrollYProgress, [0, 1], [80, 0]);

    const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

    return (
        <motion.div
            ref={imageRef}
            style={{
                opacity,
                y,
                scale,
                overflow: 'hidden',
                // borderRadius: '12px',
                backgroundColor: '#941928',
            }}
        >
            <motion.img
                src={src}
                alt='Sesión fotográfica XV años'
                style={{
                    width: '100%',
                    height: '50dvh',
                    objectFit: 'cover',
                    objectPosition: 'center',
                }}
            />
        </motion.div>
    );
}
