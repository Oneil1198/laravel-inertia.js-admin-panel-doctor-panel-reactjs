import { useState, useEffect, useRef, useCallback } from "react";

export function useCall() {
    // "idle" | "outgoing" | "incoming" | "active"
    const [callState, setCallState]   = useState("idle");
    const [callType,  setCallType]    = useState(null);   // "audio" | "video"
    const [callSecs,  setCallSecs]    = useState(0);
    const [isMuted,   setIsMuted]     = useState(false);
    const [isCamOff,  setIsCamOff]    = useState(false);
    const [isSpeaker, setIsSpeaker]   = useState(true);

    const timerRef       = useRef(null);
    const localStreamRef = useRef(null);
    const localVideoRef  = useRef(null);   // <video> element ref for self-view

    // ── helpers ───────────────────────────────────────────────────────────

    const startTimer = () => {
        setCallSecs(0);
        timerRef.current = setInterval(() => setCallSecs((s) => s + 1), 1000);
    };

    const stopTimer = () => {
        clearInterval(timerRef.current);
        setCallSecs(0);
    };

    const releaseStream = () => {
        localStreamRef.current?.getTracks().forEach((t) => t.stop());
        localStreamRef.current = null;
    };

    const formatDuration = (s) => {
        const m = String(Math.floor(s / 60)).padStart(2, "0");
        return `${m}:${String(s % 60).padStart(2, "0")}`;
    };

    // ── actions ───────────────────────────────────────────────────────────

    /** Initiate outgoing call */
    const startCall = useCallback(async (type) => {
        setCallType(type);
        setIsMuted(false);
        setIsCamOff(false);
        setCallState("outgoing");

        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                audio: true,
                video: type === "video",
            });
            localStreamRef.current = stream;
            if (localVideoRef.current) localVideoRef.current.srcObject = stream;
        } catch (err) {
            console.warn("Media access denied:", err);
        }

        // Simulate the other side picking up after 3 s
        setTimeout(() => {
            setCallState("active");
            startTimer();
        }, 3000);
    }, []);

    /** Simulate an incoming call */
    const simulateIncoming = useCallback((type = "audio") => {
        setCallType(type);
        setCallState("incoming");
    }, []);

    /** Accept an incoming call */
    const acceptCall = useCallback(async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                audio: true,
                video: callType === "video",
            });
            localStreamRef.current = stream;
            if (localVideoRef.current) localVideoRef.current.srcObject = stream;
        } catch (err) {
            console.warn("Media access denied:", err);
        }
        setIsMuted(false);
        setIsCamOff(false);
        setCallState("active");
        startTimer();
    }, [callType]);

    /** End or decline */
    const endCall = useCallback(() => {
        releaseStream();
        stopTimer();
        setCallState("idle");
        setCallType(null);
    }, []);

    /** Toggle microphone */
    const toggleMute = useCallback(() => {
        localStreamRef.current?.getAudioTracks().forEach((t) => (t.enabled = isMuted));
        setIsMuted((m) => !m);
    }, [isMuted]);

    /** Toggle camera (video calls only) */
    const toggleCamera = useCallback(() => {
        localStreamRef.current?.getVideoTracks().forEach((t) => (t.enabled = isCamOff));
        setIsCamOff((c) => !c);
    }, [isCamOff]);

    /** Toggle speaker (UI-only; Web API has no direct speaker toggle) */
    const toggleSpeaker = useCallback(() => setIsSpeaker((s) => !s), []);

    // cleanup on unmount
    useEffect(() => () => { releaseStream(); stopTimer(); }, []);

    return {
        callState, callType, callSecs, formatDuration,
        isMuted, isCamOff, isSpeaker,
        localVideoRef,
        startCall, simulateIncoming, acceptCall, endCall,
        toggleMute, toggleCamera, toggleSpeaker,
    };
}
