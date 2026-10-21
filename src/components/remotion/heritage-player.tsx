'use client';

import { Player, type PlayerRef } from '@remotion/player';
import { useEffect, useMemo, type RefObject } from 'react';
import { HeritageComposition } from './heritage-composition';
import { HISTORY_DURATION } from '@/lib/heritage-timeline';

interface HeritagePlayerProps {
  playerRef: RefObject<PlayerRef | null>;
  width: number;
  height: number;
  reducedMotion: boolean;
  onReady: () => void;
}

export function HeritagePlayer({ playerRef, width, height, reducedMotion, onReady }: HeritagePlayerProps) {
  const inputProps = useMemo(() => ({ reducedMotion }), [reducedMotion]);
  useEffect(onReady, [onReady]);
  return <Player ref={playerRef} component={HeritageComposition} inputProps={inputProps}
    durationInFrames={HISTORY_DURATION} compositionWidth={width} compositionHeight={height} fps={30}
    autoPlay={false} controls={false} clickToPlay={false} doubleClickToFullscreen={false}
    spaceKeyToPlayOrPause={false} allowFullscreen={false} numberOfSharedAudioTags={0}
    style={{ width: '100%', height: '100%' }} />;
}
