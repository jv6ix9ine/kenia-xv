import {createContext, useCallback, useContext, useEffect, useMemo, useRef, useState} from 'react';
import type {PropsWithChildren} from 'react';

type AudioPlayerContextValue = {
    isReady: boolean;
    isPlaying: boolean;
    play: () => Promise<void>;
    pause: () => void;
    toggle: () => Promise<void>;
    getAudioElement: () => HTMLAudioElement | null;
};

const AudioPlayerContext = createContext<AudioPlayerContextValue | undefined>(undefined);

export const AudioProvider = ({children}: PropsWithChildren) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isReady, setIsReady] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        const audio = new Audio('/Flower In A Hurricane.mp3');
        audio.loop = true;
        audioRef.current = audio;

        const handleCanPlay = () => setIsReady(true);
        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);

        audio.addEventListener('canplay', handleCanPlay);
        audio.addEventListener('play', handlePlay);
        audio.addEventListener('pause', handlePause);
        audio.addEventListener('ended', handlePause);

        return () => {
            audio.removeEventListener('canplay', handleCanPlay);
            audio.removeEventListener('play', handlePlay);
            audio.removeEventListener('pause', handlePause);
            audio.removeEventListener('ended', handlePause);

            audio.pause();
            audioRef.current = null;
            setIsReady(false);
            setIsPlaying(false);
        };
    }, []);

    const play = useCallback(async () => {
        if (!audioRef.current) return;

        try {
            await audioRef.current.play();
        } catch (error) {
            // Some browsers require explicit user interaction before playing audio.
            console.error('Failed to start audio playback', error);
        }
    }, []);

    const pause = useCallback(() => {
        audioRef.current?.pause();
    }, []);

    const toggle = useCallback(async () => {
        if (isPlaying) {
            pause();
            return;
        }

        await play();
    }, [isPlaying, pause, play]);

    const getAudioElement = useCallback(() => audioRef.current, []);

    const value = useMemo<AudioPlayerContextValue>(
        () => ({
            isReady,
            isPlaying,
            play,
            pause,
            toggle,
            getAudioElement,
        }),
        [getAudioElement, isReady, isPlaying, play, pause, toggle],
    );

    return <AudioPlayerContext.Provider value={value}>{children}</AudioPlayerContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAudioPlayer = () => {
    const context = useContext(AudioPlayerContext);

    if (context === undefined) {
        throw new Error('useAudioPlayer must be used within an AudioProvider');
    }

    return context;
};