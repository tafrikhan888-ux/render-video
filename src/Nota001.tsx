import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

// Nota #001 "Seblak rase gajian" — 15 detik, 9:16, 30fps.
// Adegan: 0-2, 2-6, 6-9, 9-12, 12-15 detik (sesuai naskah Paket 90 Hari).
const SCENES: { panel: string; from: number; dur: number; shake?: boolean }[] = [
  { panel: "nota001/panel1.jpg", from: 0, dur: 60 },
  { panel: "nota001/panel2.jpg", from: 60, dur: 120, shake: true },
  { panel: "nota001/panel3.jpg", from: 180, dur: 90 },
  { panel: "nota001/panel4.jpg", from: 270, dur: 90 },
  { panel: "nota001/panel5.jpg", from: 360, dur: 90 },
];

const Scene: React.FC<{ panel: string; dur: number; shake?: boolean }> = ({
  panel,
  dur,
  shake,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, dur], [1.02, 1.14], {
    extrapolateRight: "clamp",
  });
  const shakeX = shake ? Math.sin(frame * 1.7) * 6 : 0;
  const shakeY = shake ? Math.cos(frame * 2.3) * 4 : 0;
  const src = staticFile(panel);
  return (
    <AbsoluteFill style={{ backgroundColor: "#1a120b", overflow: "hidden" }}>
      <Img
        src={src}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "blur(48px) brightness(0.75)",
          transform: "scale(1.3)",
        }}
      />
      <Img
        src={src}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "contain",
          transform: `scale(${scale}) translate(${shakeX}px, ${shakeY}px)`,
        }}
      />
    </AbsoluteFill>
  );
};

export const Nota001: React.FC = () => {
  return (
    <AbsoluteFill>
      {SCENES.map((s) => (
        <Sequence key={s.panel} from={s.from} durationInFrames={s.dur}>
          <Scene panel={s.panel} dur={s.dur} shake={s.shake} />
        </Sequence>
      ))}
      <Audio src={staticFile("nota001/vo.mp3")} />
    </AbsoluteFill>
  );
};
