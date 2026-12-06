'use client';

import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import Footer from '@/components/Footer';
import { BagProvider } from '@/lib/studio/bag';
import { paletteOf, paletteVars } from '@/lib/studio/color';
import { SCENE, SCENE_START } from '@/lib/studio/scene';
import { AUTOPLAY_SHADES, HAND_SHADES, byId } from '@/lib/studio/shades';
import BagBar from './BagBar';
import ColorRoom from './ColorRoom';
import Scene from './Scene';
import { Collections, Steps, Updates } from './Sections';
import ShadeSheet from './ShadeSheet';
import ShadeWall, { type WallFamily } from './ShadeWall';
import './studio.css';

const OPENING = SCENE.find((s) => s.code === SCENE_START);
const START = OPENING?.shade.id ?? (AUTOPLAY_SHADES[0] ?? HAND_SHADES[0]).id;

export default function Studio() {
  const [roomId, setRoomId] = useState(START);
  const [sheetId, setSheetId] = useState<string | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [wallFamily, setWallFamily] = useState<WallFamily>('all');
  // The scene's own top colour while it fills the screen; below it the page follows the chosen shade.
  const [tone, setTone] = useState<string | null>(OPENING?.edges.tall[0] ?? null);

  const room = byId(roomId) ?? byId(START)!;
  const palette = useMemo(() => paletteOf(room.hex), [room.hex]);

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', tone ?? palette.room);
  }, [tone, palette.room]);

  const closeSheet = useCallback(() => setSheetId(null), []);
  const openBag = useCallback(() => setBagOpen(true), []);

  const showInRoom = useCallback((id: string) => {
    setRoomId(id);
    setSheetId(null);
    document.getElementById('room')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const browse = useCallback((f: WallFamily) => {
    setWallFamily(f);
    document.getElementById('wall')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <BagProvider>
      <div className="studio" style={paletteVars(palette) as CSSProperties}>
        <main id="main">
          <Scene onShade={setRoomId} onTone={setTone} onBag={openBag} />
          <ColorRoom shade={room} palette={palette} onSelect={setRoomId} onOpen={setSheetId} />
          <Collections shade={room} onBrowse={browse} />
          <ShadeWall family={wallFamily} onFamily={setWallFamily} onOpen={setSheetId} />
          <Steps shade={room} onOpen={setSheetId} />
          <Updates shade={room} />
        </main>
        <Footer />
      </div>
      <ShadeSheet id={sheetId} onClose={closeSheet} onShowInRoom={showInRoom} />
      <BagBar open={bagOpen} onOpenChange={setBagOpen} />
    </BagProvider>
  );
}
