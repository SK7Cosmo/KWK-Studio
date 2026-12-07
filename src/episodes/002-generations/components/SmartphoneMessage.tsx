import { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { mix, progressAtFrame } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";

export type SmartphoneMessageProps = {
  seconds: number;
  startDelay?: number;
};

/**
 * WhatsApp blue-tick joke. The message is sent, the two grey ticks land, and
 * the blue tick is what everybody actually waits for.
 */
export function SmartphoneMessage({ seconds, startDelay = 0 }: SmartphoneMessageProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const instance = useId();

  const startFrame = secondsToFrames(startDelay, fps);
  const elapsed = frame - startFrame;

  const phoneProgress = progressAtFrame(elapsed, {
    duration: secondsToFrames(0.7, fps),
    easing: "outCubic",
  });
  const messageProgress = progressAtFrame(elapsed - secondsToFrames(1, fps), {
    duration: secondsToFrames(0.5, fps),
    easing: "outCubic",
  });
  const replyProgress = progressAtFrame(elapsed - secondsToFrames(2.4, fps), {
    duration: secondsToFrames(0.5, fps),
    easing: "outCubic",
  });
  const singleTick = progressAtFrame(elapsed - secondsToFrames(1.7, fps), {
    duration: secondsToFrames(0.3, fps),
  });
  const doubleTick = progressAtFrame(elapsed - secondsToFrames(2.6, fps), {
    duration: secondsToFrames(0.3, fps),
  });
  const blueTick = progressAtFrame(elapsed - secondsToFrames(6.1, fps), {
    duration: secondsToFrames(0.45, fps),
    easing: "outCubic",
  });

  const waiting = 1 - blueTick;
  const pulse = 0.65 + Math.sin(elapsed * 0.16) * 0.35;
  const typingDot = (index: number) => 0.4 + Math.sin(elapsed * 0.22 - index * 0.7) * 0.35;

  return (
    <g transform={`translate(960 540) scale(${mix(0.9, 1, phoneProgress)})`} opacity={phoneProgress}>
      <defs>
        <linearGradient id={`${instance}-phone-body`} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#3B3B44" />
          <stop offset="100%" stopColor="#14141A" />
        </linearGradient>
        <linearGradient id={`${instance}-phone-screen`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0E1B22" />
          <stop offset="100%" stopColor="#0A1218" />
        </linearGradient>
        <linearGradient id={`${instance}-bubble-out`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0E7C6B" />
          <stop offset="100%" stopColor="#0A5F52" />
        </linearGradient>
        <filter id={`${instance}-phone-shadow`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="22" stdDeviation="26" floodColor="#000000" floodOpacity="0.65" />
        </filter>
        <filter id={`${instance}-tick-glow`} x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id={`${instance}-screen-clip`}>
          <rect x={-168} y={-322} width={336} height={644} rx={30} />
        </clipPath>
      </defs>

      <g filter={`url(#${instance}-phone-shadow)`}>
        <rect x={-190} y={-356} width={380} height={712} rx={44} fill={`url(#${instance}-phone-body)`} />
        <rect x={-190} y={-356} width={380} height={712} rx={44} fill="none" stroke="#5A5A66" strokeWidth={2} />
      </g>

      <rect x={-178} y={-332} width={356} height={664} rx={36} fill={`url(#${instance}-phone-screen)`} />

      <g clipPath={`url(#${instance}-screen-clip)`}>
        {/* App bar */}
        <rect x={-178} y={-332} width={356} height={92} fill="#13312C" />
        <circle cx={-136} cy={-286} r={22} fill="#1E4B42" />
        <text x={-136} y={-279} textAnchor="middle" fontSize={18} fill="#CFEDE4" fontFamily="Arial, sans-serif" fontWeight="bold">
          K
        </text>
        <text x={-102} y={-294} fontSize={17} fill="#EAF6F2" fontFamily="Arial, sans-serif" fontWeight="bold">
          Kamala
        </text>
        <text x={-102} y={-272} fontSize={12} fill="#8FC7B8" fontFamily="Arial, sans-serif">
          online
        </text>

        {/* Incoming bubble */}
        <g opacity={replyProgress} transform={`translate(${mix(-24, 0, replyProgress)} ${mix(16, 0, replyProgress)})`}>
          <rect x={-150} y={-196} width={252} height={62} rx={18} fill="#1C2A30" />
          <text x={-132} y={-158} fontSize={15} fill="#DDEBE9" fontFamily="Arial, sans-serif">
            Are you coming home?
          </text>
        </g>

        {/* Outgoing bubble with the ticks */}
        <g opacity={messageProgress} transform={`translate(${mix(28, 0, messageProgress)} ${mix(16, 0, messageProgress)})`}>
          <rect x={-102} y={-108} width={252} height={62} rx={18} fill={`url(#${instance}-bubble-out)`} />
          <text x={-84} y={-70} fontSize={15} fill="#EAF6F2" fontFamily="Arial, sans-serif">
            Yes, in 10 minutes
          </text>

          <g transform="translate(126 -56)" opacity={singleTick}>
            <text x={0} y={0} textAnchor="end" fontSize={13} fill="#9FB7B2" fontFamily="Arial, sans-serif">
              ✓
            </text>
          </g>
          <g transform="translate(126 -56)" opacity={doubleTick}>
            <text x={0} y={0} textAnchor="end" fontSize={13} fill="#9FB7B2" fontFamily="Arial, sans-serif">
              ✓✓
            </text>
          </g>
          <g transform="translate(126 -56)" opacity={blueTick} filter={`url(#${instance}-tick-glow)`}>
            <text x={0} y={0} textAnchor="end" fontSize={15} fill="#4FC3F7" fontFamily="Arial, sans-serif" fontWeight="bold">
              ✓✓
            </text>
          </g>
        </g>

        {/* Waiting indicator */}
        <g opacity={waiting} transform="translate(0 66)">
          <rect
            x={-132}
            y={-30}
            width={264}
            height={60}
            rx={30}
            fill="#0D2320"
            stroke="#4FC3F7"
            strokeWidth={1.6}
            opacity={0.55 + pulse * 0.3}
          />
          <text x={0} y={7} textAnchor="middle" fontSize={16} fill="#8FD9F5" fontFamily="Arial, sans-serif" opacity={pulse}>
            Waiting for blue tick…
          </text>
        </g>

        {/* Typing dots */}
        <g transform="translate(-118 150)" opacity={doubleTick * waiting}>
          <rect x={-26} y={-22} width={116} height={46} rx={20} fill="#1C2A30" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={10 + i * 26} cy={1} r={5} fill="#8FD9F5" opacity={typingDot(i)} />
          ))}
        </g>

        <text x={0} y={272} textAnchor="middle" fontSize={13} fill="#5D7A76" fontFamily="Arial, sans-serif">
          delivered
        </text>
      </g>
    </g>
  );
}
