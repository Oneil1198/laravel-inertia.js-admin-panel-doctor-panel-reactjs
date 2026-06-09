import PageMeta from "@/Components/common/PageMeta";
import AppLayout from "@/layout/AppLayout";
import PageBreadcrumb from "@/Components/common/PageBreadCrumb";
import { router, usePage, Link } from "@inertiajs/react";
import { useState, useRef, useEffect } from "react";
import { route } from "ziggy-js";
import { successAlert, errorAlert, confirmAlert } from "@/utils/alert";
import {
    DotsIcon,
    SearchIcon,
    PhoneIcon,
    EmojiIcon,
    AttachIcon,
    MicIcon,
    SendIcon,
    HamburgerIcon,
    CloseIcon,
    VideoIcon2
} from "@/icons";

import data from "@emoji-mart/data";
import Picker from "@emoji-mart/react";
import { useCall } from "@/hooks/useCall";
import CallOverlay from "@/Components/chat/CallOverlay";

const contacts = [
    { id: 1, name: "Kaiya George", role: "Project Manager", time: "15 mins", status: "online", avatar: "https://i.pravatar.cc/150?img=11" },
    { id: 2, name: "Lindsey Curtis", role: "Designer", time: "30 mins", status: "online", avatar: "https://i.pravatar.cc/150?img=12" },
    { id: 3, name: "Zain Geidt", role: "Content Writer", time: "45 mins", status: "online", avatar: "https://i.pravatar.cc/150?img=15" },
    { id: 4, name: "Carla George", role: "Front-end Developer", time: "2 days", status: "warning", avatar: "https://i.pravatar.cc/150?img=5" },
    { id: 5, name: "Abram Schleifer", role: "Digital Marketer", time: "1 hour", status: "online", avatar: "https://i.pravatar.cc/150?img=20" },
    { id: 6, name: "Lincoln Donin", role: "Product Designer", time: "3 days", status: "online", avatar: "https://i.pravatar.cc/150?img=34" },
    { id: 7, name: "Erin Geidthem", role: "Copywriter", time: "5 days", status: "online", avatar: "https://i.pravatar.cc/150?img=35" },
    { id: 8, name: "Alena Baptista", role: "SEO Expert", time: "2 hours", status: "error", avatar: "https://i.pravatar.cc/150?img=36" },
    { id: 9, name: "Wilium Vamos", role: "Content Writer", time: "5 days", status: "online", avatar: "https://i.pravatar.cc/150?img=37" },
];

const initialMessages = {
    2: [
        { id: 1, from: "them", text: "I want to make an appointment tomorrow from 2:00 to 5:00pm?", time: "2 hours ago" },
        { id: 2, from: "me", text: "If don't like something, I'll stay away from it.", time: "2 hours ago" },
        { id: 3, from: "them", text: "I want more detailed information.", time: "2 hours ago" },
        { id: 4, from: "me", text: "If don't like something, I'll stay away from it.", time: "2 hours ago" },
        { id: 5, from: "me", text: "They got there early, and got really good seats.", time: "2 hours ago", grouped: true },
        { id: 6, from: "them", text: "Please preview the image", time: "2 hours ago" },
        { id: 9, from: "them", text: "Please preview the image", time: "2 hours ago" },
    ],
};

const statusColors = {
    online: "bg-green-500",
    warning: "bg-yellow-500",
    error: "bg-red-500",
};

// DropdownMenu
function DropdownMenu() {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);


    useEffect(() => {
        const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    return (
        <div ref={ref} className="relative">
            <button
                onClick={() => setOpen(!open)}
                className={`transition-colors ${open ? "text-gray-700 dark:text-white" : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white"}`}
            >
                <DotsIcon />
            </button>
            {open && (
                <div className="absolute top-full right-0 z-40 mt-1 w-40 space-y-1 rounded-2xl border border-gray-200 bg-white p-2 shadow-lg dark:border-gray-800 dark:bg-gray-900">
                    <button onClick={() => setOpen(false)} className="flex w-full rounded-lg px-3 py-2 text-left text-xs font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300">
                        View More
                    </button>
                    <button onClick={() => setOpen(false)} className="flex w-full rounded-lg px-3 py-2 text-left text-xs font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300">
                        Delete
                    </button>
                </div>
            )}
        </div>
    );
}

//  Avatar
function Avatar({ src, alt, status, size = "h-12 w-12" }) {
    return (
        <div className={`relative ${size} max-w-[48px] flex-shrink-0 rounded-full`}>
            <img src={src} alt={alt} className="h-full w-full overflow-hidden rounded-full object-cover object-center" />
            {status && (
                <span className={`absolute bottom-0 right-0 block h-3 w-3 rounded-full border-[1.5px] border-white dark:border-gray-900 ${statusColors[status] ?? "bg-gray-400"}`} />
            )}
        </div>
    );
}

function AudioBubble({ src, isMe }) {
    return (
        <div className={`flex items-center gap-2 rounded-lg px-3 py-2 ${isMe ? "bg-blue-500" : "bg-gray-100 dark:bg-white/5"}`}>
            <MicIcon className={`h-4 w-4 flex-shrink-0 ${isMe ? "text-white" : "text-gray-500 dark:text-gray-400"}`} />
            <audio
                src={src}
                controls
                className="h-8 w-44 sm:w-56"
                style={{ accentColor: isMe ? "#fff" : "#3b82f6" }}
            />
        </div>
    );
}

// Main Page
export default function Index({ title, blogs, filters }) {
    const [activeContact, setActiveContact] = useState(contacts[1]);
    const [messages, setMessages] = useState(initialMessages);
    const [input, setInput] = useState("");
    const [search, setSearch] = useState("");
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    // Emoji picker state
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const emojiPickerRef = useRef(null);
    const emojiBtnRef = useRef(null);

    const messagesEndRef = useRef(null);

    const filtered = contacts.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));
    const currentMsgs = messages[activeContact.id] ?? [];

      const call = useCall();

    // Close emoji picker when clicking outside
    useEffect(() => {
        const handler = (e) => {
            if (
                emojiPickerRef.current && !emojiPickerRef.current.contains(e.target) &&
                emojiBtnRef.current && !emojiBtnRef.current.contains(e.target)
            ) {
                setShowEmojiPicker(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    // Auto-scroll to bottom on new message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [currentMsgs]);

    // ── Audio recording state ──────────────────────────────────────────────
    const [isRecording, setIsRecording] = useState(false);
    const [recordingSecs, setRecordingSecs] = useState(0);
    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);
    const timerRef = useRef(null);

    const sendMessage = () => {
        if (!input.trim()) return;
        const msg = { id: Date.now(), from: "me", text: input.trim(), time: "Just now" };
        setMessages((prev) => ({
            ...prev,
            [activeContact.id]: [...(prev[activeContact.id] ?? []), msg],
        }));
        setInput("");
        setShowEmojiPicker(false);
    };

    // Insert selected emoji into input
    const handleEmojiSelect = (emoji) => {
        setInput((prev) => prev + emoji.native);
    };

    const handleContactClick = (contact) => {
        setActiveContact(contact);
        setIsMobileOpen(false);
    };

    // ── Audio recording ────────────────────────────────────────────────────

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const recorder = new MediaRecorder(stream);
            audioChunksRef.current = [];

            recorder.ondataavailable = (e) => {
                if (e.data.size > 0) audioChunksRef.current.push(e.data);
            };

            recorder.onstop = () => {
                const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
                const url = URL.createObjectURL(blob);
                pushMessage({ id: Date.now(), from: "me", audio: url, time: "Just now" });

                // Release microphone tracks
                stream.getTracks().forEach((t) => t.stop());

                clearInterval(timerRef.current);
                setRecordingSecs(0);
                setIsRecording(false);
            };

            recorder.start();
            mediaRecorderRef.current = recorder;

            setIsRecording(true);
            setRecordingSecs(0);
            timerRef.current = setInterval(() => setRecordingSecs((s) => s + 1), 1000);
        } catch (err) {
            console.error("Microphone access denied:", err);
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current?.state === "recording") {
            mediaRecorderRef.current.stop();
        }
    };

    const cancelRecording = () => {
        // Stop recorder but discard the onstop handler's result
        if (mediaRecorderRef.current?.state === "recording") {
            mediaRecorderRef.current.ondataavailable = null;
            mediaRecorderRef.current.onstop = () => {
                mediaRecorderRef.current.stream?.getTracks().forEach((t) => t.stop());
            };
            mediaRecorderRef.current.stop();
        }
        clearInterval(timerRef.current);
        setRecordingSecs(0);
        setIsRecording(false);
    };


    const ContactList = () => (
        <div className="custom-scrollbar flex max-h-full flex-col overflow-auto px-4 sm:px-5">
            <div className="space-y-1">
                {filtered.map((c) => (
                    <div
                        key={c.id}
                        onClick={() => handleContactClick(c)}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg p-3 transition-colors hover:bg-gray-100 dark:hover:bg-white/[0.03] ${activeContact.id === c.id ? "bg-gray-100 dark:bg-white/[0.03]" : ""
                            }`}
                    >
                        <Avatar src={c.avatar} alt={c.name} status={c.status} />
                        <div className="w-full">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h5 className="text-sm font-medium text-gray-800 dark:text-white/90">{c.name}</h5>
                                    <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{c.role}</p>
                                </div>
                                <span className="text-xs text-gray-400">{c.time}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <>
            <div className="mx-auto max-w-screen-2xl p-4 pb-20 md:p-6 md:pb-6">
                <PageMeta
                    title={title}
                    description="This is React.js Ecommerce Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
                />
                <PageBreadcrumb pageTitle={title} homeUrl="/admin/dashboard" />

                {/* Chat Layout */}
                <div className="h-[calc(100vh-186px)] overflow-hidden sm:h-[calc(100vh-174px)]">
                    <div className="flex h-full flex-col gap-6 xl:flex-row xl:gap-5">

                        {/* SIDEBAR  */}
                        <div className="flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white xl:flex xl:w-1/3 dark:border-gray-800 dark:bg-white/[0.03]">
                            <div className="sticky px-4 pt-4 pb-4 sm:px-5 sm:pt-5 xl:pb-0">
                                <div className="flex items-start justify-between">
                                    <h3 className="text-xl font-semibold text-gray-800 sm:text-2xl dark:text-white/90">Chats</h3>
                                </div>
                                <div className="mt-4 flex items-center gap-3 pb-14 xl:pb-0">
                                    <button
                                        onClick={() => setIsMobileOpen(true)}
                                        className="flex h-11 w-full max-w-11 items-center justify-center rounded-lg border border-gray-300 text-gray-700 xl:hidden dark:border-gray-700 dark:text-gray-400"
                                    >
                                        <HamburgerIcon />
                                    </button>
                                    <div className="relative my-2 w-full">
                                        <button className="absolute top-1/2 left-4 -translate-y-1/2">
                                            <SearchIcon />
                                        </button>
                                        <input
                                            type="text"
                                            placeholder="Search..."
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                            className="h-11 w-full rounded-lg border border-gray-300 bg-transparent py-2.5 pr-3.5 pl-[42px] text-sm text-gray-800 placeholder:text-gray-400 outline-none focus:ring-0 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Desktop list */}
                            <div className="no-scrollbar hidden flex-col overflow-auto xl:flex">
                                <ContactList />
                            </div>

                            {/* Mobile drawer */}
                            {isMobileOpen && (
                                <div className="fixed inset-0 z-[999999] flex h-screen flex-col bg-white xl:hidden dark:bg-gray-900">
                                    <div className="flex items-center justify-between border-b border-gray-200 p-5 dark:border-gray-800">
                                        <h3 className="text-xl font-semibold text-gray-800 sm:text-2xl dark:text-white/90">Chat</h3>
                                        <div className="flex items-center gap-1">
                                            <DropdownMenu />
                                            <button
                                                onClick={() => setIsMobileOpen(false)}
                                                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-gray-700 dark:border-gray-700 dark:text-gray-400"
                                            >
                                                <CloseIcon />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex-1 overflow-auto">
                                        <ContactList />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/*  CHAT BOX */}
                        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] xl:w-3/4">

                            {/* Header */}
                            <div className="sticky flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-800 xl:px-6">
                                <div className="flex items-center gap-3">
                                    <Avatar src={activeContact.avatar} alt={activeContact.name} status={activeContact.status} />
                                    <h5 className="text-sm font-medium text-gray-500 dark:text-gray-400">{activeContact.name}</h5>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button onClick={() => call.startCall("audio")}  className="text-gray-700 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white/90 transition-colors">
                                        <PhoneIcon />
                                    </button>
                                    <button onClick={() => call.startCall("video")} className="text-gray-700 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white/90 transition-colors">
                                        <VideoIcon2 />
                                    </button>
                                    <DropdownMenu />
                                </div>
                            </div>

                            {/* Messages */}
                            <div className="custom-scrollbar max-h-full flex-1 space-y-6 overflow-auto p-5 xl:space-y-8 xl:p-6">
                                {currentMsgs.map((msg, idx) => {
                                    const isMe = msg.from === "me";
                                    const prevMsg = currentMsgs[idx - 1];
                                    const isGrouped = isMe && prevMsg?.from === "me" && !prevMsg?.grouped;

                                    return isMe ? (
                                        <div key={msg.id} className={`ml-auto max-w-[350px] text-right ${isGrouped ? "-mt-4" : ""}`}>
                                            {msg.audio
                                                ? <AudioBubble src={msg.audio} isMe />
                                                : (
                                                    <div className="ml-auto max-w-max rounded-lg rounded-tr-sm bg-blue-500 px-3 py-2">
                                                        <p className="text-sm text-white">{msg.text}</p>
                                                    </div>
                                                )
                                            }
                                            {(!currentMsgs[idx + 1] || currentMsgs[idx + 1]?.from !== "me") && (
                                                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{msg.time}</p>
                                            )}
                                        </div>
                                    ) : (
                                        <div key={msg.id} className="max-w-[350px]">
                                            <div className="flex items-start gap-4">
                                                <div className="h-10 w-10 max-w-10 flex-shrink-0 rounded-full overflow-hidden">
                                                    <img src={activeContact.avatar} alt={activeContact.name} className="h-full w-full object-cover object-center" />
                                                </div>
                                                <div>
                                                    {msg.audio
                                                        ? <AudioBubble src={msg.audio} isMe={false} />
                                                        : (
                                                            <div className="rounded-lg rounded-tl-sm bg-gray-100 px-3 py-2 dark:bg-white/5">
                                                                <p className="text-sm text-gray-800 dark:text-white/90">{msg.text}</p>
                                                            </div>
                                                        )
                                                    }
                                                    <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                                                        {activeContact.name.split(" ")[0]}, {msg.time}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input Bar */}
                            <div className="sticky bottom-0 border-t border-gray-200 p-3 dark:border-gray-800">
                                <div className="flex items-center justify-between">
                                    {isRecording ? (
                                        /* ── Recording indicator ── */
                                        <div className="flex flex-1 items-center gap-3 px-2">
                                            {/* Pulsing red dot */}
                                            <span className="relative flex h-3 w-3 flex-shrink-0">
                                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                                                <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500" />
                                            </span>
                                            <span className="text-sm font-medium text-red-500 tabular-nums">
                                                {formatDuration(recordingSecs)}
                                            </span>
                                            <span className="flex-1 text-sm text-gray-400">Recording…</span>
                                            {/* Cancel */}
                                            <button
                                                onClick={cancelRecording}
                                                className="text-gray-500 hover:text-red-500 transition-colors"
                                                title="Cancel recording"
                                            >
                                                <CloseIcon />
                                            </button>
                                        </div>
                                    ) : (
                                        /* ── Normal text input ── */
                                        <div className="relative w-full">
                                            <button
                                                ref={emojiBtnRef}
                                                onClick={() => setShowEmojiPicker((prev) => !prev)}
                                                className={`absolute left-1 top-1/2 -translate-y-1/2 sm:left-3 transition-colors ${showEmojiPicker
                                                    ? "text-blue-500"
                                                    : "text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white/90"
                                                    }`}
                                            >
                                                <EmojiIcon />
                                            </button>

                                            {showEmojiPicker && (
                                                <div ref={emojiPickerRef} className="absolute bottom-12 left-0 z-50">
                                                    <Picker
                                                        data={data}
                                                        onEmojiSelect={handleEmojiSelect}
                                                        theme="light"
                                                        previewPosition="none"
                                                        skinTonePosition="none"
                                                    />
                                                </div>
                                            )}

                                            <input
                                                type="text"
                                                placeholder="Type a message"
                                                value={input}
                                                onChange={(e) => setInput(e.target.value)}
                                                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                                                className="h-9 w-full border-none bg-transparent pl-12 pr-5 text-sm text-gray-800 outline-none placeholder:text-gray-400 dark:text-white/90"
                                            />
                                        </div>
                                    )}

                                    <div className="flex items-center">
                                        {!isRecording && (
                                            <button className="mr-2 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white/90 transition-colors">
                                                <AttachIcon />
                                            </button>
                                        )}
                                        <button
                                            onClick={isRecording ? stopRecording : startRecording}
                                            title={isRecording ? "Send voice message" : "Record voice message"}
                                            className={`transition-colors ${isRecording
                                                ? "text-red-500 hover:text-red-600"
                                                : "text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white/90"
                                                }`}
                                        >
                                            <MicIcon />
                                        </button>
                                        {!isRecording && (
                                            <button
                                                onClick={sendMessage}
                                                className="ml-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors xl:ml-5"
                                            >
                                                <SendIcon />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>

                        </div>
                        {/*  CHAT BOX END */}

                    </div>
                </div>
            </div>
        </>
    );
}

Index.layout = (page) => <AppLayout>{page}</AppLayout>;
