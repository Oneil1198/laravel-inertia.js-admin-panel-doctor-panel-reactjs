import { useEffect, useRef } from "react";

// ── Icon atoms ─────────────────────────────────────────────────────────────

function Btn({ onClick, title, active, danger, children, size = "h-14 w-14" }) {
    return (
        <button
            onClick={onClick}
            title={title}
            className={`
                flex ${size} items-center justify-center rounded-full transition-all duration-200
                ${danger
                    ? "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/40"
                    : active
                        ? "bg-white text-gray-900 shadow"
                        : "bg-white/10 text-white hover:bg-white/20"
                }
            `}
        >
            {children}
        </button>
    );
}

// SVG icons inline so CallOverlay has zero icon-library dependencies
const Icons = {
    MicOn: () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 1a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 10a7 7 0 0 1-14 0M12 19v4M8 23h8" />
        </svg>
    ),
    MicOff: () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <line x1="1" y1="1" x2="23" y2="23" strokeLinecap="round" />
            <path strokeLinecap="round" d="M9 9v2a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6" />
            <path strokeLinecap="round" d="M17 16.95A7 7 0 0 1 5 10v-1m14 0v1a7 7 0 0 1-.11 1.23M12 19v4M8 23h8" />
        </svg>
    ),
    CamOn: () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.277A1 1 0 0 1 21 8.618v6.764a1 1 0 0 1-1.447.894L15 14M3 8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z" />
        </svg>
    ),
    CamOff: () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <line x1="1" y1="1" x2="23" y2="23" strokeLinecap="round" />
            <path strokeLinecap="round" d="M21 21H5a2 2 0 0 1-2-2V8m4-2h8a2 2 0 0 1 2 2v2.17M15 14v2a2 2 0 0 1-2 2H9m6-8l4.553-2.277A1 1 0 0 1 21 8.618v6.764" />
        </svg>
    ),
    Speaker: () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <polygon strokeLinecap="round" strokeLinejoin="round" points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path strokeLinecap="round" d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
        </svg>
    ),
    Phone: () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 11.95 19.79 19.79 0 0 1 1.1 3.38 2 2 0 0 1 3.08 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 8 8l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
    ),
    PhoneEnd: () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
    ),
    Accept: () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12 19.79 19.79 0 0 1 1.1 3.38 2 2 0 0 1 3.08 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 8 8l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
    ),
};

// ── Pulse ring animation (CSS-in-JS via style tag) ─────────────────────────
const pulseStyle = `
@keyframes callPulse {
  0%   { transform: scale(1);   opacity: .6; }
  70%  { transform: scale(1.6); opacity: 0;  }
  100% { transform: scale(1.6); opacity: 0;  }
}
.call-pulse::before,
.call-pulse::after {
  content: "";
  position: absolute;
  inset: -12px;
  border-radius: 9999px;
  background: rgba(255,255,255,.25);
  animation: callPulse 2s ease-out infinite;
}
.call-pulse::after { animation-delay: .6s; }
`;

// ── Main overlay component ─────────────────────────────────────────────────

export default function CallOverlay({ contact, call }) {
    const {
        callState, callType, callSecs, formatDuration,
        isMuted, isCamOff, isSpeaker,
        localVideoRef,
        acceptCall, endCall,
        toggleMute, toggleCamera, toggleSpeaker,
    } = call;

    if (callState === "idle") return null;

    const isVideo    = callType === "video";
    const isOutgoing = callState === "outgoing";
    const isIncoming = callState === "incoming";
    const isActive   = callState === "active";

    const statusLabel = isOutgoing ? "Calling…"
        : isIncoming ? `Incoming ${isVideo ? "video" : "audio"} call`
        : formatDuration(callSecs);

    return (
        <>
            <style>{pulseStyle}</style>

            {/* Backdrop */}
            <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 backdrop-blur-sm">

                {/* Card */}
                <div
                    className={`
                        relative flex flex-col items-center overflow-hidden rounded-3xl shadow-2xl
                        ${isVideo && isActive
                            ? "h-[520px] w-[360px] bg-gray-950"
                            : "w-80 bg-gradient-to-b from-gray-800 to-gray-900 pb-10 pt-14"}
                    `}
                >
                    {/* ── Video call: camera stream ── */}
                    {isVideo && isActive && (
                        <>
                            {/* Remote placeholder (blurred avatar) */}
                            <div className="absolute inset-0 overflow-hidden">
                                <img
                                    src={contact.avatar}
                                    alt=""
                                    className="h-full w-full object-cover blur-md scale-110 opacity-60"
                                />
                                <div className="absolute inset-0 bg-black/40" />
                            </div>

                            {/* Remote "video" — avatar centred */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <img
                                    src={contact.avatar}
                                    alt={contact.name}
                                    className="h-40 w-40 rounded-full object-cover ring-4 ring-white/20 shadow-xl"
                                />
                            </div>

                            {/* Self-view PiP */}
                            {!isCamOff && (
                                <div className="absolute bottom-24 right-4 h-24 w-16 overflow-hidden rounded-xl ring-2 ring-white/30 shadow-lg bg-gray-800">
                                    <video
                                        ref={localVideoRef}
                                        autoPlay
                                        muted
                                        playsInline
                                        className="h-full w-full object-cover scale-x-[-1]"
                                    />
                                </div>
                            )}
                        </>
                    )}

                    {/* ── Audio call / outgoing / incoming: avatar + info ── */}
                    {(!isVideo || !isActive) && (
                        <div className="relative flex flex-col items-center px-6">
                            <div className="call-pulse relative mb-6">
                                <img
                                    src={contact.avatar}
                                    alt={contact.name}
                                    className="relative z-10 h-24 w-24 rounded-full object-cover ring-4 ring-white/10"
                                />
                            </div>
                            <h2 className="text-xl font-semibold text-white">{contact.name}</h2>
                            <p className="mt-1 text-sm text-gray-400">{contact.role}</p>
                        </div>
                    )}

                    {/* ── Status label ── */}
                    <div className={`z-10 text-sm font-medium tabular-nums ${isVideo && isActive ? "absolute top-4 left-1/2 -translate-x-1/2 text-white/80" : "mt-4 text-gray-400"}`}>
                        {statusLabel}
                    </div>

                    {/* ── Controls ── */}
                    <div className={`z-10 flex items-center justify-center gap-4 ${isVideo && isActive ? "absolute bottom-5 left-0 right-0" : "mt-10"}`}>
                        {isIncoming ? (
                            /* Incoming: decline + accept */
                            <>
                                <Btn onClick={endCall} danger title="Decline">
                                    <Icons.PhoneEnd />
                                </Btn>
                                <Btn
                                    onClick={acceptCall}
                                    title="Accept"
                                    active={false}
                                    className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg shadow-green-500/40 hover:bg-green-600 transition-all"
                                >
                                    <Icons.Accept />
                                </Btn>
                            </>
                        ) : (
                            /* Outgoing / active */
                            <>
                                <Btn onClick={toggleMute}    title={isMuted    ? "Unmute"   : "Mute"}         active={isMuted}>
                                    {isMuted ? <Icons.MicOff /> : <Icons.MicOn />}
                                </Btn>

                                {isVideo && (
                                    <Btn onClick={toggleCamera} title={isCamOff ? "Camera on" : "Camera off"} active={isCamOff}>
                                        {isCamOff ? <Icons.CamOff /> : <Icons.CamOn />}
                                    </Btn>
                                )}

                                {!isVideo && (
                                    <Btn onClick={toggleSpeaker} title="Speaker" active={isSpeaker}>
                                        <Icons.Speaker />
                                    </Btn>
                                )}

                                <Btn onClick={endCall} danger title="End call">
                                    <Icons.PhoneEnd />
                                </Btn>
                            </>
                        )}
                    </div>
                </div>

            </div>
        </>
    );
}
